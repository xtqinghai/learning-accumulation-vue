<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="原始文件名" prop="fileName">
          <el-input
            v-model="queryParams.fileName"
            placeholder="原始文件名"
            clearable
            @keyup.enter="handleQuery()"
          />
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>

          <!-- 批量上传按钮 -->
          <el-button
            type="success"
            icon="Upload"
            @click="uploadDialogVisible = true"
            style="margin-left: 15px;"
          >
            批量上传
          </el-button>

          <el-button
            v-hasPerm="['system:file:delete']"
            type="danger"
            :disabled="removeIds.length === 0"
            icon="delete"
            @click="handleDelete()"
          >
            删除
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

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
        <el-table-column
          key="fileName"
          label="原始文件名"
          prop="fileName"
          min-width="300"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="fileExt"
          label="扩展名"
          prop="fileExt"
          min-width="80"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="contentType"
          label="MIME类型"
          prop="contentType"
          min-width="150"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="fileSize"
          label="文件大小"
          prop="fileSize"
          min-width="150"
          align="center"
          show-overflow-tooltip
        >
          <template #default="scope">
            {{ formatFileSize(scope.row.fileSize) }}
          </template>
        </el-table-column>
        <el-table-column
          key="fileHash"
          label="文件hash"
          prop="fileHash"
          min-width="150"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="storageType"
          label="存储类型"
          prop="storageType"
          min-width="80"
          align="center"
        />
        <el-table-column
          key="storagePath"
          label="存储路径或对象key"
          prop="storagePath"
          min-width="150"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="url"
          label="访问URL"
          prop="url"
          min-width="150"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="status"
          label="状态"
          prop="status"
          min-width="150"
          align="center">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 1" type="success">正常</el-tag>
            <el-tag v-else type="danger">禁用</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          key="createTime"
          label="创建时间"
          prop="createTime"
          min-width="120"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column
          key="updateTime"
          label="更新时间"
          prop="updateTime"
          min-width="120"
          align="center"
          show-overflow-tooltip
        />
        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button type="primary" size="small" link icon="View" @click="handlePreview(scope.row)">
              预览
            </el-button>
            <el-button type="success" size="small" link icon="Download" @click="handleDownload(scope.row)">
              下载
            </el-button>
            <el-button
              v-hasPerm="['system:file:delete']"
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

      <el-pagination
        v-model:total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :size="queryParams.pageSize"
        :disabled="disabled"
        :background="background"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="(val)=>{queryParams.pageSize=val;handleQuery();}"
        @current-change="(val)=>{queryParams.pageNum=val;handleQuery();}"
      />
    </el-card>

    <!-- 批量上传对话框 -->
    <el-dialog
      v-model="uploadDialogVisible"
      title="批量上传文件"
      width="900px"
      :close-on-click-modal="false"
      @close="handleCloseUploadDialog"
    >
      <FileUploadBatch ref="uploadBatchRef" @success="handleUploadSuccess" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'

defineOptions({
  name: "SysFile",
  inheritAttrs: false,
});

import FileAPI, { FilePageVO, FileForm, FilePageQuery } from "@/api/system/file-api";
import FileUploadBatch from './FileUploadBatch.vue'

const queryFormRef = ref();
const dataFormRef = ref();
const uploadBatchRef = ref() // ✅ 添加上传组件的引用

const loading = ref(false);
const removeIds = ref<number[]>([]);
const total = ref(0);
const uploadDialogVisible = ref(false);

const queryParams = reactive<FilePageQuery>({
  pageNum: 1,
  pageSize: 10,
});

// 文件管理表格数据
const pageData = ref<FilePageVO[]>([]);

/** 查询文件管理 */
function handleQuery() {
  loading.value = true;
  FileAPI.getPage(queryParams)
    .then((data) => {
      pageData.value = data.records;
      total.value = data.total;
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 重置文件管理查询 */
function handleResetQuery() {
  queryFormRef.value!.resetFields();
  queryParams.pageNum = 1;
  handleQuery();
}

/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection: any) {
  removeIds.value = selection.map((item: any) => item.id);
}

/** 删除文件管理 */
function handleDelete(id?: number) {
  const ids = [id || removeIds.value].join(",");
  if (!ids) {
    ElMessage.warning("请勾选删除项");
    return;
  }

  ElMessageBox.confirm("确认删除已选中的数据项?", "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(
    () => {
      loading.value = true;
      FileAPI.deleteByIds(ids)
        .then(() => {
          ElMessage.success("删除成功");
          handleResetQuery();
        })
        .finally(() => (loading.value = false));
    },
    () => {
      ElMessage.info("已取消删除");
    }
  );
}

// 预览 - 在新窗口打开 blob
const handlePreview = async (row: any) => {
  try {
    const response = await FileAPI.previewFile(row.id)
    const contentType = response.headers?.['content-type'] || row.contentType || 'application/octet-stream'
    const blob = new Blob([response.data], { type: contentType })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank')
    setTimeout(() => URL.revokeObjectURL(url), 10000)
  } catch (error) {
    console.error('预览失败:', error)
    ElMessage.error('预览失败')
  }
}

// 下载
const handleDownload = async (row: any) => {
  try {
    const response = await FileAPI.downloadFile(row.id)
    const blob = new Blob([response.data])
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = row.fileName
    link.click()
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('下载失败:', error)
    ElMessage.error('下载失败')
  }
}

// 格式化文件大小
const formatFileSize = (bytes: number): string => {
  if (!bytes || bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const k = 1024
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + units[i]
}

// ✅ 上传成功回调
const handleUploadSuccess = () => {
  handleQuery()
  // 可选：上传成功后关闭弹窗
  // uploadDialogVisible.value = false
}

// ✅ 关闭上传对话框 - 重置组件状态
const handleCloseUploadDialog = () => {
  uploadDialogVisible.value = false

  // 延迟重置，确保弹窗关闭动画完成
  setTimeout(() => {
    if (uploadBatchRef.value && uploadBatchRef.value.resetComponent) {
      uploadBatchRef.value.resetComponent()
    }
  }, 300)
}

onMounted(() => {
  handleQuery();
});
</script>
