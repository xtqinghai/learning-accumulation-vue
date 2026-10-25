<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px">
      <el-form ref="queryFormRef" :model="query" inline>
        <el-form-item label="备份名称" prop="backupName"><el-input v-model="query.backupName" clearable placeholder="备份名称" @keyup.enter="search" /></el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="query.status" clearable placeholder="全部" style="width: 120px"><el-option label="成功" :value="1" /><el-option label="执行中" :value="0" /><el-option label="失败" :value="2" /></el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="search">查询</el-button>
          <el-button icon="Refresh" @click="resetQuery">重置</el-button>
          <el-button v-hasPerm="['system:backup:create']" type="success" icon="FolderAdd" :loading="creating" @click="createBackup">创建备份</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table v-loading="loading" :data="records" border>
        <el-table-column prop="backupName" label="备份名称" min-width="260" show-overflow-tooltip />
        <el-table-column prop="backupType" label="类型" width="120" align="center" />
        <el-table-column label="状态" width="90" align="center"><template #default="{ row }"><el-tag :type="statusType(row.status)">{{ statusText(row.status) }}</el-tag></template></el-table-column>
        <el-table-column label="校验" width="90" align="center"><template #default="{ row }"><el-tag :type="row.verifyStatus === 1 ? 'success' : 'info'">{{ row.verifyStatus === 1 ? '通过' : '未通过' }}</el-tag></template></el-table-column>
        <el-table-column label="大小" width="120" align="right"><template #default="{ row }">{{ formatSize(row.fileSize) }}</template></el-table-column>
        <el-table-column prop="fileCount" label="文件清单" width="100" align="right" />
        <el-table-column prop="creator" label="创建人" width="110" />
        <el-table-column prop="createTime" label="创建时间" width="180"><template #default="{ row }">{{ formatDate(row.createTime) }}</template></el-table-column>
        <el-table-column prop="message" label="结果" min-width="220" show-overflow-tooltip />
        <el-table-column fixed="right" label="操作" width="220" align="center">
          <template #default="{ row }">
            <el-button v-hasPerm="['system:backup:verify']" type="primary" link icon="CircleCheck" @click="verify(row)">校验</el-button>
            <el-button v-hasPerm="['system:backup:download']" type="success" link icon="Download" :disabled="row.status !== 1" @click="download(row)">下载</el-button>
            <el-button v-hasPerm="['system:backup:restore']" type="danger" link icon="RefreshLeft" :disabled="row.status !== 1 || row.verifyStatus !== 1" @click="restore(row)">恢复</el-button>
          </template>
        </el-table-column>
      </el-table>
      <Pagination v-model:page="query.pageNum" v-model:limit="query.pageSize" :total="total" @pagination="load" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance } from 'element-plus';
import Pagination from '@/components/Pagination.vue';
import BackupAPI, { type BackupQuery, type BackupRecord } from '@/api/system/backup-api';

defineOptions({ name: 'SystemBackup' });

const queryFormRef = ref<FormInstance>();
const query = reactive<BackupQuery>({ pageNum: 1, pageSize: 10 });
const records = ref<BackupRecord[]>([]);
const total = ref(0);
const loading = ref(false);
const creating = ref(false);

async function load() {
  loading.value = true;
  try { const data = await BackupAPI.getPage(query); records.value = data.records || []; total.value = data.total || 0; }
  finally { loading.value = false; }
}
async function search() { query.pageNum = 1; await load(); }
async function resetQuery() { queryFormRef.value?.resetFields(); await search(); }
async function createBackup() {
  await ElMessageBox.confirm('确认创建 PostgreSQL 数据库备份吗？', '提示', { type: 'warning' });
  creating.value = true;
  try { await BackupAPI.createDatabaseBackup(); ElMessage.success('备份创建成功'); await load(); }
  finally { creating.value = false; }
}
async function verify(row: BackupRecord) { await BackupAPI.verify(row.id); ElMessage.success('校验通过'); await load(); }
async function download(row: BackupRecord) {
  const blob = await BackupAPI.download(row.id);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = row.fileName;
  link.click();
  URL.revokeObjectURL(url);
}
async function restore(row: BackupRecord) {
  const { value } = await ElMessageBox.prompt(`输入 RESTORE-${row.id} 确认恢复`, '恢复数据库', { confirmButtonText: '恢复', inputPattern: new RegExp(`^RESTORE-${row.id}$`), inputErrorMessage: '确认码不正确', type: 'warning' });
  await BackupAPI.restore(row.id, value);
  ElMessage.success('恢复已完成');
  await load();
}
function statusText(status: number) { return status === 1 ? '成功' : status === 2 ? '失败' : '执行中'; }
function statusType(status: number) { return status === 1 ? 'success' : status === 2 ? 'danger' : 'warning'; }
function formatSize(size?: number) { if (size == null) return '-'; const units = ['B', 'KB', 'MB', 'GB']; let value = size; let index = 0; while (value >= 1024 && index < units.length - 1) { value /= 1024; index++; } return `${value.toFixed(index === 0 ? 0 : 1)} ${units[index]}`; }
function formatDate(value?: string) { return value ? new Date(value).toLocaleString('zh-CN', { hour12: false }) : '-'; }
onMounted(load);
</script>
