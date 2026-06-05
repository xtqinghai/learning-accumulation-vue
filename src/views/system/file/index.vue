<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="原始文件名" prop="fileName">
          <el-input
            v-model="queryParams.fileName"
            placeholder="请输入原始文件名"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
          <el-button icon="Refresh" @click="handleResetQuery">重置</el-button>
          <el-button type="success" icon="Upload" @click="uploadDialogVisible = true">批量上传</el-button>
          <el-button
            v-hasPerm="['system:file:delete']"
            type="danger"
            :disabled="removeIds.length === 0"
            icon="Delete"
            @click="handleDelete()"
          >
            删除
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table
        v-loading="loading"
        :data="pageData"
        border
        max-height="calc(100vh - 235px)"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="fileName" label="原始文件名" min-width="260" align="center" show-overflow-tooltip />
        <el-table-column prop="fileExt" label="扩展名" min-width="90" align="center" />
        <el-table-column prop="contentType" label="MIME 类型" min-width="160" align="center" show-overflow-tooltip />
        <el-table-column prop="fileSize" label="文件大小" min-width="120" align="center">
          <template #default="{ row }">
            {{ formatFileSize(row.fileSize) }}
          </template>
        </el-table-column>
        <el-table-column prop="fileHash" label="文件 Hash" min-width="180" align="center" show-overflow-tooltip />
        <el-table-column prop="storageType" label="存储类型" min-width="100" align="center" />
        <el-table-column prop="storagePath" label="存储路径" min-width="220" align="center" show-overflow-tooltip />
        <el-table-column prop="url" label="访问 URL" min-width="180" align="center" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" min-width="180" align="center" />
        <el-table-column prop="updateTime" label="更新时间" min-width="180" align="center" />
        <el-table-column fixed="right" label="操作" width="220" align="center">
          <template #default="{ row }">
            <el-button type="primary" link icon="View" @click="handlePreview(row)">预览</el-button>
            <el-button type="success" link icon="Download" @click="handleDownload(row)">下载</el-button>
            <el-button
              v-hasPerm="['system:file:delete']"
              type="danger"
              link
              icon="Delete"
              @click="handleDelete(row.id)"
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
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handlePageSizeChange"
        @current-change="handlePageChange"
      />
    </el-card>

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
import { reactive, ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance } from 'element-plus';
import FileAPI, { type FilePageQuery, type FilePageVO } from '@/api/system/file-api';
import FileUploadBatch from './FileUploadBatch.vue';

defineOptions({
  name: 'SysFile',
  inheritAttrs: false
});

type UploadBatchExpose = {
  resetComponent?: () => void;
};

const queryFormRef = ref<FormInstance>();
const uploadBatchRef = ref<UploadBatchExpose>();
const loading = ref(false);
const total = ref(0);
const removeIds = ref<number[]>([]);
const uploadDialogVisible = ref(false);

const queryParams = reactive<FilePageQuery>({
  pageNum: 1,
  pageSize: 10,
  fileName: ''
});

const pageData = ref<FilePageVO[]>([]);

async function loadData() {
  loading.value = true;
  try {
    const data = await FileAPI.getPage(queryParams);
    pageData.value = data.records || [];
    total.value = data.total || 0;
  } finally {
    loading.value = false;
  }
}

async function handleQuery() {
  queryParams.pageNum = 1;
  await loadData();
}

async function handleResetQuery() {
  queryFormRef.value?.resetFields();
  queryParams.pageNum = 1;
  queryParams.pageSize = 10;
  await loadData();
}

function handleSelectionChange(selection: FilePageVO[]) {
  removeIds.value = selection.map((item) => Number(item.id)).filter((id) => !Number.isNaN(id));
}

async function handleDelete(id?: number) {
  const ids = id ? String(id) : removeIds.value.join(',');
  if (!ids) {
    ElMessage.warning('请选择需要删除的数据');
    return;
  }

  await ElMessageBox.confirm('确认删除已选中的数据项吗？', '提示', {
    type: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  });

  loading.value = true;
  try {
    await FileAPI.deleteByIds(ids);
    ElMessage.success('删除成功');
    await loadData();
  } finally {
    loading.value = false;
  }
}

async function handlePreview(row: FilePageVO) {
  if (!row.id) {
    ElMessage.warning('文件 ID 缺失，无法预览');
    return;
  }
  try {
    const response = await FileAPI.previewFile(Number(row.id));
    const contentType = response.headers?.['content-type'] || row.contentType || 'application/octet-stream';
    const blob = new Blob([response.data], { type: contentType });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } catch (error) {
    console.error('预览失败:', error);
    ElMessage.error('预览失败');
  }
}

async function handleDownload(row: FilePageVO) {
  if (!row.id) {
    ElMessage.warning('文件 ID 缺失，无法下载');
    return;
  }
  try {
    const response = await FileAPI.downloadFile(Number(row.id));
    const blob = new Blob([response.data]);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = row.fileName || `file-${row.id}`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('下载失败:', error);
    ElMessage.error('下载失败');
  }
}

function formatFileSize(bytes?: number) {
  if (!bytes) {
    return '0 B';
  }
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(2).replace(/\.00$/, '')} ${units[index]}`;
}

async function handlePageSizeChange(pageSize: number) {
  queryParams.pageSize = pageSize;
  queryParams.pageNum = 1;
  await loadData();
}

async function handlePageChange(pageNum: number) {
  queryParams.pageNum = pageNum;
  await loadData();
}

async function handleUploadSuccess() {
  await loadData();
}

function handleCloseUploadDialog() {
  uploadDialogVisible.value = false;
  setTimeout(() => {
    uploadBatchRef.value?.resetComponent?.();
  }, 300);
}

onMounted(loadData);
</script>
