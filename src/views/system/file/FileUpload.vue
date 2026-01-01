<script setup lang="ts">
import SparkMD5 from 'spark-md5'
import { upload as directUpload, uploadChunk } from '@/utils/request/upload.ts'
import FileAPI from '@/api/sys/file-api.ts'
import { ElMessage } from 'element-plus'
import { ElLoading } from 'element-plus'

const emit = defineEmits(['success'])
const CHUNK_SIZE = 5 * 1024 * 1024 // 5MB
const DIRECT_UPLOAD_LIMIT = 50 * 1024 * 1024 // 50MB

const upload = async (fileInput: any) => {
  // 确保获取到的是真正的 File 对象
  let file: File

  if (fileInput instanceof File) {
    file = fileInput
  } else if (fileInput.raw instanceof File) {
    file = fileInput.raw
  } else if (fileInput.file && fileInput.file instanceof File) {
    file = fileInput.file
  } else if (fileInput.target && fileInput.target.files && fileInput.target.files[0]) {
    file = fileInput.target.files[0]
  } else {
    console.error('Invalid file input:', fileInput)
    throw new Error('Invalid file input')
  }
  ElLoading.service({
    fullscreen: true,
    text: '上传中...',
  })
  try {
    // 判断文件大小
    if (file.size < DIRECT_UPLOAD_LIMIT) {
      // 小于50MB:计算hash并检查秒传
      const hash = await calcHash(file)

      // 秒传判断
      const exists = await FileAPI.checkFile(hash)
      if (exists) {
        ElMessage.success('秒传成功')
        emit('success')
        ElLoading.service().close()
        return
      }

      // 直接上传
      const form = new FormData()
      form.append('file', file)
      form.append('fileHash', hash)
      form.append('fileName', file.name)

      await directUpload('/v1/file/upload', form)
      ElMessage.success('上传成功')
      emit('success')
      ElLoading.service().close()

    } else {
      // 大于等于50MB:分片上传
      await uploadLargeFile(file)
      ElLoading.service().close()
    }
  } catch (error) {
    console.error('Upload error:', error)
    ElMessage.error('上传失败')
    ElLoading.service().close()
  }
}

// 大文件分片上传
const uploadLargeFile = async (file: File) => {
  // 1. 计算 hash
  const hash = await calcHash(file)

  // 2. 秒传判断
  const exists = await FileAPI.checkFile(hash)
  if (exists) {
    ElMessage.success('秒传成功')
    emit('success')
    return
  }

  // 3. 分片上传
  const chunks = Math.ceil(file.size / CHUNK_SIZE)
  for (let i = 0; i < chunks; i++) {
    const chunk = file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
    const form = new FormData()
    form.append('file', chunk)
    form.append('fileHash', hash)
    form.append('chunkIndex', String(i))
    form.append('totalChunks', String(chunks))
    form.append('fileName', file.name)

    await uploadChunk('/v1/file/upload/chunk', form)
  }

  // 4. 合并
  await FileAPI.mergeChunk({
    fileHash: hash,
    fileName: file.name,
    totalChunks: chunks
  })

  ElMessage.success('上传成功')
  emit('success')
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
</script>

<template>
  <el-upload
    :show-file-list="false"
    :auto-upload="false"
    :on-change="(file) => upload(file)"
  >
    <el-button type="primary">上传文件</el-button>
  </el-upload>
</template>
