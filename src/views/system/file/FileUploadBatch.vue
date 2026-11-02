<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import SparkMD5 from 'spark-md5'
import { upload as directUpload, uploadChunk } from '@/utils/request/upload'
import FileAPI from '@/api/system/file-api'
import { ElMessage } from 'element-plus'

const emit = defineEmits(['success'])

// 配置常量
const CHUNK_SIZE = 5 * 1024 * 1024 // 5MB
const DIRECT_UPLOAD_LIMIT = 50 * 1024 * 1024 // 50MB
const MAX_CONCURRENT_UPLOADS = 3 // 最大并发上传数

// 文件状态枚举
enum FileStatus {
  WAITING = 'waiting',
  UPLOADING = 'uploading',
  SUCCESS = 'success',
  ERROR = 'error',
  PAUSED = 'paused'
}

// 文件上传项接口
interface UploadFileItem {
  uid: string
  file: File
  name: string
  size: number
  status: FileStatus
  progress: number
  error?: string
  hash?: string
}

// 状态数据
const fileList = ref<UploadFileItem[]>([])
const isUploading = ref(false)
const uploadQueue = ref<UploadFileItem[]>([])
const activeUploads = ref(0)
const uploadRef = ref() // 添加 upload 组件引用

// 计算统计数据
const stats = computed(() => {
  const total = fileList.value.length
  const success = fileList.value.filter(f => f.status === FileStatus.SUCCESS).length
  const error = fileList.value.filter(f => f.status === FileStatus.ERROR).length
  const uploading = fileList.value.filter(f => f.status === FileStatus.UPLOADING).length
  const waiting = fileList.value.filter(f => f.status === FileStatus.WAITING).length

  return { total, success, error, uploading, waiting }
})

// 总体进度
const totalProgress = computed(() => {
  if (fileList.value.length === 0) return 0
  const sum = fileList.value.reduce((acc, file) => acc + file.progress, 0)
  return Math.round(sum / fileList.value.length)
})

// ✅ 修复：文件选择处理 - 只处理新增的文件
const handleFileChange = (uploadFile: any) => {
  // 从上传组件的文件列表中找出新增的文件（还不在 fileList 中的）
  const newFile = uploadFile.raw

  // 检查是否已存在（基于文件名、大小和最后修改时间）
  const exists = fileList.value.some(existing =>
    existing.name === newFile.name &&
    existing.size === newFile.size &&
    existing.file.lastModified === newFile.lastModified
  )

  if (exists) {
    console.log('文件已存在，跳过:', newFile.name)
    return
  }

  // 添加新文件
  const newItem: UploadFileItem = {
    uid: `${Date.now()}-${Math.random()}`,
    file: newFile,
    name: newFile.name,
    size: newFile.size,
    status: FileStatus.WAITING,
    progress: 0
  }

  fileList.value.push(newItem)
}

// 移除文件
const handleRemove = (uid: string) => {
  const index = fileList.value.findIndex(f => f.uid === uid)
  if (index > -1) {
    fileList.value.splice(index, 1)
  }
}

// ✅ 新增：重置组件状态
const resetComponent = () => {
  if (isUploading.value) {
    ElMessage.warning('正在上传中，无法重置')
    return
  }

  fileList.value = []
  uploadQueue.value = []
  activeUploads.value = 0
  isUploading.value = false

  // 清空 el-upload 组件的内部状态
  if (uploadRef.value) {
    uploadRef.value.clearFiles()
  }
}

// ✅ 修改：清空列表时同时清理 el-upload
const handleClearList = () => {
  if (isUploading.value) {
    ElMessage.warning('正在上传中，请等待完成后再清空')
    return
  }
  resetComponent()
}

// 重试失败的文件
const handleRetry = (uid: string) => {
  const file = fileList.value.find(f => f.uid === uid)
  if (file && file.status === FileStatus.ERROR) {
    file.status = FileStatus.WAITING
    file.progress = 0
    file.error = undefined
    uploadQueue.value.push(file)
    processQueue()
  }
}

// 开始批量上传
const handleStartUpload = async () => {
  const waitingFiles = fileList.value.filter(f =>
    f.status === FileStatus.WAITING || f.status === FileStatus.ERROR
  )

  if (waitingFiles.length === 0) {
    ElMessage.warning('没有待上传的文件')
    return
  }

  isUploading.value = true
  uploadQueue.value = [...waitingFiles]

  // 启动并发上传
  for (let i = 0; i < Math.min(MAX_CONCURRENT_UPLOADS, uploadQueue.value.length); i++) {
    processQueue()
  }
}

// 处理上传队列
const processQueue = async () => {
  if (uploadQueue.value.length === 0) {
    if (activeUploads.value === 0) {
      isUploading.value = false
      const errorCount = fileList.value.filter(f => f.status === FileStatus.ERROR).length
      if (errorCount === 0) {
        ElMessage.success('全部上传完成！')
        emit('success')
      } else {
        ElMessage.warning(`上传完成，${errorCount} 个文件失败`)
      }
    }
    return
  }

  const fileItem = uploadQueue.value.shift()
  if (!fileItem) return

  activeUploads.value++

  try {
    await uploadSingleFile(fileItem)
  } catch (error) {
    console.error('上传失败:', error)
  } finally {
    activeUploads.value--
    processQueue()
  }
}

// 上传单个文件
const uploadSingleFile = async (fileItem: UploadFileItem) => {
  fileItem.status = FileStatus.UPLOADING
  fileItem.progress = 0

  try {
    const file = fileItem.file

    // 判断文件大小
    if (file.size < DIRECT_UPLOAD_LIMIT) {
      // 小文件直接上传
      await uploadSmallFile(fileItem)
    } else {
      // 大文件分片上传
      await uploadLargeFile(fileItem)
    }

    fileItem.status = FileStatus.SUCCESS
    fileItem.progress = 100
  } catch (error: any) {
    fileItem.status = FileStatus.ERROR
    fileItem.error = error?.response?.data?.message || error?.message || '上传失败'
    fileItem.progress = 0
    console.error('文件上传失败:', fileItem.name, error)
  }
}

// 上传小文件
const uploadSmallFile = async (fileItem: UploadFileItem) => {
  const file = fileItem.file

  // 计算hash
  fileItem.progress = 10
  const hash = await calcHash(file)
  fileItem.hash = hash

  // 秒传判断
  fileItem.progress = 20
  const exists = await FileAPI.checkFile(hash)
  if (exists) {
    fileItem.progress = 100
    return
  }

  // 直接上传
  fileItem.progress = 30
  const form = new FormData()
  form.append('file', file)
  form.append('fileHash', hash)
  form.append('fileName', file.name)

  await directUpload('/v1/file/upload', form)
  fileItem.progress = 100
}

// 上传大文件（分片）
const uploadLargeFile = async (fileItem: UploadFileItem) => {
  const file = fileItem.file

  // 1. 计算 hash
  fileItem.progress = 5
  const hash = await calcHash(file)
  fileItem.hash = hash

  // 2. 秒传判断
  fileItem.progress = 10
  const exists = await FileAPI.checkFile(hash)
  if (exists) {
    fileItem.progress = 100
    return
  }

  // 3. 分片上传
  const chunks = Math.ceil(file.size / CHUNK_SIZE)
  const progressPerChunk = 80 / chunks // 10-90% 用于分片上传

  for (let i = 0; i < chunks; i++) {
    const chunk = file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
    const form = new FormData()
    form.append('file', chunk)
    form.append('fileHash', hash)
    form.append('chunkIndex', String(i))
    form.append('totalChunks', String(chunks))
    form.append('fileName', file.name)
    form.append('fileSize', String(file.size))

    await uploadChunk('/v1/file/upload/chunk', form)
    fileItem.progress = 10 + Math.round((i + 1) * progressPerChunk)
  }

  // 4. 合并
  fileItem.progress = 90
  await FileAPI.mergeChunk({
    fileHash: hash,
    fileName: file.name,
    totalChunks: chunks,
    fileSize: file.size
  })

  fileItem.progress = 100
}

// 计算文件hash
const calcHash = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const spark = new SparkMD5.ArrayBuffer()
    const reader = new FileReader()

    reader.onload = e => {
      try {
        spark.append(e.target!.result as ArrayBuffer)
        resolve(spark.end())
      } catch (error) {
        reject(error)
      }
    }

    reader.onerror = () => {
      reject(new Error('FileReader error'))
    }

    if (!(file instanceof Blob)) {
      reject(new Error('Invalid file type'))
      return
    }

    reader.readAsArrayBuffer(file)
  })

// 格式化文件大小
const formatFileSize = (bytes: number): string => {
  if (!bytes || bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const k = 1024
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + units[i]
}

// 获取状态标签类型
const getStatusType = (status: FileStatus) => {
  switch (status) {
    case FileStatus.SUCCESS:
      return 'success'
    case FileStatus.ERROR:
      return 'danger'
    case FileStatus.UPLOADING:
      return 'primary'
    case FileStatus.WAITING:
      return 'info'
    default:
      return 'info'
  }
}

// 获取状态文本
const getStatusText = (status: FileStatus) => {
  switch (status) {
    case FileStatus.SUCCESS:
      return '成功'
    case FileStatus.ERROR:
      return '失败'
    case FileStatus.UPLOADING:
      return '上传中'
    case FileStatus.WAITING:
      return '等待中'
    default:
      return '未知'
  }
}

// ✅ 暴露重置方法供父组件调用
defineExpose({
  resetComponent
})

// ✅ 组件卸载时清理
onUnmounted(() => {
  // 如果正在上传，给出警告
  if (isUploading.value) {
    console.warn('组件卸载时仍有文件正在上传')
  }
})
</script>

<template>
  <div class="file-upload-batch">
    <!-- 上传按钮和操作区 -->
    <div class="upload-actions">
      <el-upload
        ref="uploadRef"
        multiple
        :show-file-list="false"
        :auto-upload="false"
        :on-change="handleFileChange"
      >
        <el-button type="primary" icon="Upload">选择文件</el-button>
      </el-upload>

      <el-button
        type="success"
        icon="VideoPlay"
        :disabled="fileList.length === 0 || isUploading"
        @click="handleStartUpload"
      >
        开始上传
      </el-button>

      <el-button
        icon="Delete"
        :disabled="fileList.length === 0 || isUploading"
        @click="handleClearList"
      >
        清空列表
      </el-button>

      <!-- 统计信息 -->
      <div class="upload-stats" v-if="fileList.length > 0">
        <el-tag type="info">总数: {{ stats.total }}</el-tag>
        <el-tag type="success" v-if="stats.success > 0">成功: {{ stats.success }}</el-tag>
        <el-tag type="danger" v-if="stats.error > 0">失败: {{ stats.error }}</el-tag>
        <el-tag type="primary" v-if="stats.uploading > 0">上传中: {{ stats.uploading }}</el-tag>
        <el-tag v-if="stats.waiting > 0">等待: {{ stats.waiting }}</el-tag>
      </div>
    </div>

    <!-- 总体进度 -->
    <div v-if="isUploading && fileList.length > 0" class="total-progress">
      <div class="progress-label">总体进度: {{ totalProgress }}%</div>
      <el-progress :percentage="totalProgress" :stroke-width="6" />
    </div>

    <!-- 文件列表 -->
    <div v-if="fileList.length > 0" class="file-list">
      <el-card
        v-for="fileItem in fileList"
        :key="fileItem.uid"
        class="file-item"
        :class="`status-${fileItem.status}`"
      >
        <div class="file-info">
          <div class="file-main">
            <el-icon class="file-icon" :size="24">
              <Document />
            </el-icon>
            <div class="file-details">
              <div class="file-name" :title="fileItem.name">{{ fileItem.name }}</div>
              <div class="file-meta">
                <span class="file-size">{{ formatFileSize(fileItem.size) }}</span>
                <el-tag :type="getStatusType(fileItem.status)" size="small">
                  {{ getStatusText(fileItem.status) }}
                </el-tag>
              </div>
            </div>
          </div>

          <div class="file-actions">
            <el-button
              v-if="fileItem.status === FileStatus.ERROR"
              type="warning"
              size="small"
              icon="Refresh"
              @click="handleRetry(fileItem.uid)"
            >
              重试
            </el-button>
            <el-button
              v-if="fileItem.status !== FileStatus.UPLOADING"
              type="danger"
              size="small"
              icon="Delete"
              @click="handleRemove(fileItem.uid)"
            >
              删除
            </el-button>
          </div>
        </div>

        <!-- 进度条 -->
        <div v-if="fileItem.status === FileStatus.UPLOADING || fileItem.progress > 0" class="file-progress">
          <el-progress
            :percentage="fileItem.progress"
            :stroke-width="6"
            :status="fileItem.status === FileStatus.SUCCESS ? 'success' : undefined"
          />
        </div>

        <!-- 错误信息 -->
        <div v-if="fileItem.error" class="file-error">
          <el-alert type="error" :closable="false" show-icon>
            {{ fileItem.error }}
          </el-alert>
        </div>
      </el-card>
    </div>

    <!-- 空状态 -->
    <el-empty
      v-else
      description="请选择要上传的文件"
      :image-size="100"
    />
  </div>
</template>

<style scoped>
.file-upload-batch {
  width: 100%;

  .upload-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
    flex-wrap: wrap;

    .upload-stats {
      display: flex;
      gap: 8px;
      margin-left: auto;
    }
  }

  .total-progress {
    margin-bottom: 20px;
    padding: 16px;
    background: #f5f7fa;
    border-radius: 8px;

    .progress-label {
      margin-bottom: 8px;
      font-weight: 500;
      color: #606266;
    }
  }

  .file-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 500px;
    overflow-y: auto;
    padding-right: 4px;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background: #dcdfe6;
      border-radius: 3px;

      &:hover {
        background: #c0c4cc;
      }
    }
  }

  .file-item {
    transition: all 0.3s;

    &.status-uploading {
      border-color: #409eff;
    }

    &.status-success {
      border-color: #67c23a;
    }

    &.status-error {
      border-color: #f56c6c;
    }

    :deep(.el-card__body) {
      padding: 16px;
    }
  }

  .file-info {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }

  .file-main {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
  }

  .file-icon {
    color: #909399;
    flex-shrink: 0;
  }

  .file-details {
    flex: 1;
    min-width: 0;
  }

  .file-name {
    font-weight: 500;
    color: #303133;
    margin-bottom: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .file-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    color: #909399;
  }

  .file-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  .file-progress {
    margin-top: 12px;
  }

  .file-error {
    margin-top: 12px;
  }
}
</style>
