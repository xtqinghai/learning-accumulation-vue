<template>
  <div class="app-container">
    <!-- 查询表单区域 -->
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="内容类型" prop="type">
          <Dict v-model="queryParams.type" code="CMS_TYPE" style="width: 180px;"/>
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input
            v-model="queryParams.title"
            placeholder="标题"
            clearable
            @keyup.enter="handleQuery()"
          />
        </el-form-item>
        <el-form-item label="摘要" prop="summary">
          <el-input
            v-model="queryParams.summary"
            placeholder="摘要"
            clearable
            @keyup.enter="handleQuery()"
          />
        </el-form-item>
        <el-form-item label="是否置顶" prop="top">
          <Dict v-model="queryParams.top" code="YES_NO" style="width: 180px;"/>
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>
          <el-button v-hasPerm="['system:cms-content:add']" type="success" icon="plus" @click="handleOpenDialog()">新增</el-button>
          <el-button v-hasPerm="['system:cms-content:delete']" type="danger" :disabled="removeIds.length === 0" icon="delete" @click="handleDelete()">删除</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 数据表格区域 -->
    <el-card shadow="never">
      <el-table
        ref="dataTableRef"
        v-loading="loading"
        :data="pageData"
        highlight-current-row
        border
        max-height="calc(100vh - 235px)"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="内容类型" width="150" align="center">
          <template #default="scope">
            <DictLabel v-model="scope.row.type" code="CMS_TYPE" />
          </template>
        </el-table-column>
        <!-- ✅ 标题列可点击查看详情 -->
        <el-table-column
          key="title"
          label="标题"
          prop="title"
          min-width="150"
          align="center"
        >
          <template #default="scope">
            <el-button
              type="primary"
              link
              @click="handleViewDetail(scope.row.id)"
            >
              {{ scope.row.title }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column
          key="summary"
          label="摘要"
          prop="summary"
          min-width="220"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
        key="top"
        label="置顶"
        prop="top"
        min-width="150"
        align="center"
      >
        <template #default="scope">
          <DictLabel v-model="scope.row.top" code="YES_NO" />
        </template>
      </el-table-column>
        <el-table-column
          key="status"
          label="发布状态"
          prop="status"
          min-width="150"
          align="center"
        >
          <template #default="scope">
            <DictLabel v-model="scope.row.status" code="YES_NO" />
          </template>
        </el-table-column>
        <el-table-column
          key="sort"
          label="排序"
          prop="sort"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="publishTime"
          label="发布时间"
          prop="publishTime"
          min-width="220"
          align="center"
        />
        <el-table-column
          key="creator"
          label="创建人"
          prop="creator"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="createTime"
          label="创建时间"
          prop="createTime"
          min-width="220"
          align="center"
        />
        <el-table-column
          key="updateTime"
          label="更新时间"
          prop="updateTime"
          min-width="220"
          align="center"
        />
        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button
              v-hasPerm="['system:cms-content:edit']"
              type="primary"
              size="small"
              link
              icon="edit"
              @click="handleOpenDialog(scope.row.id)"
            >
              编辑
            </el-button>
            <el-button
              v-hasPerm="['system:cms-content:delete']"
              type="danger"
              size="small"
              link
              icon="delete"
              @click="handleDelete(scope.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页组件 -->
      <el-pagination
        v-model:total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :size="queryParams.pageSize"
        :disabled="disabled"
        :background="background"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
      />
    </el-card>

    <!-- ✅ 文章详情查看弹窗 -->
    <el-dialog
      v-model="detailDialog.visible"
      :title="detailDialog.title"
      width="1200px"
      @close="handleCloseDetailDialog"
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="内容类型">
          <DictLabel v-model="detailData.type" code="CMS_TYPE" />
        </el-descriptions-item>
        <el-descriptions-item label="发布状态">
          <DictLabel v-model="detailData.status" code="YES_NO" />
        </el-descriptions-item>
        <el-descriptions-item label="标题" :span="2">
          {{ detailData.title }}
        </el-descriptions-item>
        <el-descriptions-item label="摘要" :span="2">
          {{ detailData.summary }}
        </el-descriptions-item>
        <el-descriptions-item label="排序">
          {{ detailData.sort }}
        </el-descriptions-item>
        <el-descriptions-item label="发布时间">
          {{ detailData.publishTime }}
        </el-descriptions-item>
        <el-descriptions-item label="创建人">
          {{ detailData.creator }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ detailData.createTime }}
        </el-descriptions-item>
      </el-descriptions>

      <!-- 文章正文内容展示区域 -->
      <el-divider content-position="left">正文内容</el-divider>
      <div class="content-viewer" v-html="detailData.content"></div>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="handleCloseDetailDialog">关闭</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 编辑/新增表单弹窗 -->
    <el-dialog
      v-model="dialog.visible"
      :title="dialog.title"
      width="1600px"
      @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="内容类型" prop="type">
              <Dict v-model="formData.type" code="CMS_TYPE" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="标题" prop="title">
              <el-input
                v-model="formData.title"
                placeholder="标题"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发布状态" prop="status">
              <Dict v-model="formData.status" code="YES_NO" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="排序" prop="sort">
              <el-input
                v-model="formData.sort"
                placeholder="排序"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="摘要" prop="summary">
              <el-input
                v-model="formData.summary"
                style="width: 1600px"
                :autosize="{ minRows: 3, maxRows: 5 }"
                type="textarea"
                placeholder="摘要"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否指定" prop="top">
              <el-switch
                v-model="formData.top"
                inline-prompt
                active-text="是"
                inactive-text="否"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="正文" prop="content">
              <!-- 使用 v-if 和 key 来控制编辑器的完全重新创建，避免状态冲突 -->
              <div v-if="editorVisible" :key="editorKey" style="border: 1px solid #ccc; width: 100%;">
                <Toolbar
                  :editor="editorRef"
                  :defaultConfig="toolbarConfig"
                  style="border-bottom: 1px solid #ccc"
                />
                <Editor
                  v-model="formData.content"
                  :defaultConfig="editorConfig"
                  style="height: 400px; overflow-y: auto;"
                  @onCreated="handleCreated"
                />
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleSubmit()">确定</el-button>
          <el-button @click="handleCloseDialog()">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, reactive, onMounted, onBeforeUnmount, shallowRef, nextTick } from 'vue'
import Dict from '@/components/dict/DictSelect.vue'
import DictLabel from '@/components/dict/DictLabel.vue'

import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import '@wangeditor/editor/dist/css/style.css'
import type { IDomEditor } from '@wangeditor/editor'

import SparkMD5 from 'spark-md5'
import { upload as directUpload } from '@/utils/request/upload'

import CmsContentAPI, {
  CmsContentPageVO,
  CmsContentForm,
  CmsContentPageQuery
} from "@/api/system/cms-content-api"

defineOptions({
  name: "CmsContent",
  inheritAttrs: false,
})

// ==================== 响应式数据定义 ====================

// 查询表单引用
const queryFormRef = ref()
// 数据表单引用
const dataFormRef = ref()

// 加载状态
const loading = ref(false)
// 选中待删除的ID集合
const removeIds = ref<number[]>([])
// 数据总数
const total = ref(0)

// 查询参数
const queryParams = reactive<CmsContentPageQuery>({
  pageNum: 1,
  pageSize: 10,
})

// 表格数据
const pageData = ref<CmsContentPageVO[]>([])

// ✅ 详情查看弹窗状态
const detailDialog = reactive({
  title: "文章详情",
  visible: false,
})

// ✅ 详情数据
const detailData = reactive<CmsContentForm>({})

// 编辑/新增弹窗状态
const dialog = reactive({
  title: "",
  visible: false,
})

// 表单数据
const formData = reactive<CmsContentForm>({})

// 表单验证规则
const rules = reactive({
  type: [{ required: true, message: "请输入内容类型", trigger: "blur" }],
  title: [{ required: true, message: "请输入标题", trigger: "blur" }],
  summary: [{ required: true, message: "请输入摘要", trigger: "blur" }],
  status: [{ required: true, message: "请输入是否发布", trigger: "blur" }],
  sort: [{ required: true, message: "请输入排序", trigger: "blur" }],
})

// ==================== 富文本编辑器相关 ====================

// 控制编辑器显示/隐藏，用于完全重建编辑器实例
const editorVisible = ref(false)
// 编辑器的key，用于强制重新渲染
const editorKey = ref(0)
// 编辑器实例，必须使用 shallowRef 避免深度响应式转换
const editorRef = shallowRef<IDomEditor | null>(null)

// 工具栏配置
const toolbarConfig = {}

// 编辑器配置
const editorConfig = {
  placeholder: '请输入内容...',
  MENU_CONF: {
    // 图片上传配置
    uploadImage: {
      server: '/api/v1/file/upload',
      fieldName: 'file',
      maxFileSize: 10 * 1024 * 1024, // 10MB
      maxNumberOfFiles: 10,
      allowedFileTypes: ['image/*'],
      // 自定义上传逻辑
      async customUpload(file: File, insertFn: Function) {
        try {
          // 计算文件hash用于去重
          const hash = await calcHash(file)
          const form = new FormData()
          form.append('file', file)
          form.append('fileHash', hash)
          form.append('fileName', file.name)

          // 调用上传接口
          const res = await directUpload('/v1/file/upload', form)

          // 插入图片到编辑器：url, alt, href
          insertFn(res.url + '/' + res.id, file.name, res.url + '/' + res.id)
        } catch (error) {
          console.error('上传失败:', error)
          ElMessage.error(`${file.name} 上传失败`)
        }
      },
      // 上传错误回调
      onError(file: File, err: any, res: any) {
        console.error('上传错误:', err, res)
        ElMessage.error(`${file.name} 上传失败`)
      },
    },
    // 视频上传配置
    uploadVideo: {
      server: '/api/v1/file/upload',
      fieldName: 'file',
      maxFileSize: 100 * 1024 * 1024, // 100MB
    }
  }
}

/**
 * 编辑器创建完成回调
 * @param editor 编辑器实例
 */
const handleCreated = (editor: IDomEditor) => {
  editorRef.value = editor
  console.log('编辑器创建成功', editor)
}

/**
 * 计算文件MD5哈希值
 * @param file 文件对象
 * @returns Promise<string> 文件的MD5值
 */
const calcHash = (file: File): Promise<string> =>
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

/**
 * 销毁编辑器实例
 * 在弹窗关闭或组件卸载时调用
 */
const destroyEditor = () => {
  if (editorRef.value) {
    try {
      editorRef.value.destroy()
      console.log('编辑器已销毁')
    } catch (error) {
      console.error('销毁编辑器失败:', error)
    }
    editorRef.value = null
  }
}

// 组件卸载前销毁编辑器
onBeforeUnmount(() => {
  destroyEditor()
})

// ==================== 数据查询相关 ====================

/**
 * 查询列表数据
 */
function handleQuery() {
  loading.value = true
  CmsContentAPI.getPage(queryParams)
    .then((data) => {
      pageData.value = data.records
      total.value = data.total
    })
    .finally(() => {
      loading.value = false
    })
}

/**
 * 重置查询条件
 */
function handleResetQuery() {
  queryFormRef.value!.resetFields()
  queryParams.pageNum = 1
  handleQuery()
}

/**
 * 分页大小改变
 */
function handleSizeChange(val: number) {
  queryParams.pageSize = val
  handleQuery()
}

/**
 * 页码改变
 */
function handlePageChange(val: number) {
  queryParams.pageNum = val
  handleQuery()
}

/**
 * 表格行选中事件
 */
function handleSelectionChange(selection: any[]) {
  removeIds.value = selection.map((item) => item.id)
}

// ==================== ✅ 详情查看相关 ====================

/**
 * 查看文章详情
 * @param id 文章ID
 */
async function handleViewDetail(id: number) {
  detailDialog.visible = true
  loading.value = true

  try {
    const data = await CmsContentAPI.getFormData(id)
    Object.assign(detailData, data)
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('获取详情失败')
  } finally {
    loading.value = false
  }
}

/**
 * 关闭详情弹窗
 */
function handleCloseDetailDialog() {
  detailDialog.visible = false
  // 清空详情数据
  Object.assign(detailData, {
    id: undefined,
    type: undefined,
    title: '',
    summary: '',
    content: '',
    status: undefined,
    sort: undefined,
    publishTime: undefined,
    creator: undefined,
    createTime: undefined,
    updateTime: undefined
  })
}

// ==================== 编辑/新增相关 ====================

/**
 * 打开编辑/新增弹窗
 * @param id 文章ID，不传则为新增
 */
async function handleOpenDialog(id?: number) {
  // 先隐藏编辑器，销毁旧实例，确保每次打开都是全新的编辑器
  editorVisible.value = false
  destroyEditor()

  dialog.visible = true

  if (id) {
    // 编辑模式
    dialog.title = "修改系统内容管理"
    try {
      const data = await CmsContentAPI.getFormData(id)
      Object.assign(formData, data)

      // 等待 DOM 更新
      await nextTick()

      // 递增 key 并显示编辑器，强制重新创建
      editorKey.value++
      editorVisible.value = true
    } catch (error) {
      console.error('获取数据失败:', error)
      ElMessage.error('获取数据失败')
    }
  } else {
    // 新增模式
    dialog.title = "新增系统内容管理"
    Object.assign(formData, {
      id: undefined,
      type: 'Update_Log',
      title: '',
      summary: '',
      content: '',
      status: 1,
      sort: 0,
      top: false
    })

    await nextTick()

    // 递增 key 并显示编辑器
    editorKey.value++
    editorVisible.value = true
  }
}

/**
 * 提交表单
 */
function handleSubmit() {
  dataFormRef.value.validate((valid: boolean) => {
    if (valid) {
      loading.value = true
      const id = formData.id

      if (id) {
        // 更新
        CmsContentAPI.update(id, formData)
          .then(() => {
            ElMessage.success("修改成功")
            handleCloseDialog()
            handleResetQuery()
          })
          .finally(() => (loading.value = false))
      } else {
        // 新增
        CmsContentAPI.create(formData)
          .then(() => {
            ElMessage.success("新增成功")
            handleCloseDialog()
            handleResetQuery()
          })
          .finally(() => (loading.value = false))
      }
    }
  })
}

/**
 * 关闭编辑/新增弹窗
 */
function handleCloseDialog() {
  // 先隐藏编辑器，防止状态冲突
  editorVisible.value = false

  // 销毁编辑器
  destroyEditor()

  dialog.visible = false

  // 重置表单
  if (dataFormRef.value) {
    dataFormRef.value.resetFields()
    dataFormRef.value.clearValidate()
  }

  // 清空表单数据
  Object.assign(formData, {
    id: undefined,
    type: undefined,
    title: '',
    summary: '',
    content: '',
    status: undefined,
    sort: undefined
  })
}

// ==================== 删除相关 ====================

/**
 * 删除数据
 * @param id 文章ID，不传则删除选中的多条数据
 */
function handleDelete(id?: number) {
  const ids = [id || removeIds.value].join(",")

  if (!ids) {
    ElMessage.warning("请勾选删除项")
    return
  }

  ElMessageBox.confirm("确认删除已选中的数据项?", "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(
    () => {
      loading.value = true
      CmsContentAPI.deleteByIds(ids)
        .then(() => {
          ElMessage.success("删除成功")
          handleResetQuery()
        })
        .finally(() => (loading.value = false))
    },
    () => {
      ElMessage.info("已取消删除")
    }
  )
}

// ==================== 生命周期 ====================

onMounted(() => {
  handleQuery()
})
</script>

<style scoped>
/* 文章内容查看器样式 */
.content-viewer {
  padding: 20px;
  min-height: 200px;
  max-height: 500px;
  overflow-y: auto;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #f5f7fa;
}

/* 文章内容内部样式 */
.content-viewer :deep(img) {
  max-width: 100%;
  height: auto;
}

.content-viewer :deep(p) {
  margin: 10px 0;
  line-height: 1.8;
}

.content-viewer :deep(h1),
.content-viewer :deep(h2),
.content-viewer :deep(h3) {
  margin: 15px 0 10px;
}
</style>
