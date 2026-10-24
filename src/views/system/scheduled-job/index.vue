<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="任务名称" prop="jobName">
          <el-input v-model="queryParams.jobName" clearable placeholder="任务名称" @keyup.enter="handleQuery" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="queryParams.status" clearable placeholder="全部" style="width: 120px">
            <el-option label="运行中" :value="1" />
            <el-option label="已停止" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
          <el-button icon="Refresh" @click="handleResetQuery">重置</el-button>
          <el-button v-hasPerm="['system:job:add']" type="success" icon="Plus" @click="openCreateDialog">新增</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table v-loading="loading" :data="pageData" border>
        <el-table-column prop="jobName" label="任务名称" min-width="180" />
        <el-table-column prop="handlerKey" label="任务处理器" min-width="200">
          <template #default="{ row }">{{ handlerName(row.handlerKey) }}</template>
        </el-table-column>
        <el-table-column prop="cronExpression" label="Cron 表达式" min-width="180" />
        <el-table-column label="状态" width="120" align="center">
          <template #default="{ row }">
            <el-switch
              :model-value="row.status"
              :active-value="1"
              :inactive-value="0"
              active-text="运行"
              inactive-text="停止"
              @change="(status: number) => handleStatusChange(row, status)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="180" show-overflow-tooltip />
        <el-table-column prop="creator" label="创建人" width="120" align="center" />
        <el-table-column prop="updateTime" label="更新时间" width="180" align="center">
          <template #default="{ row }">{{ formatDate(row.updateTime) }}</template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" width="260" align="center">
          <template #default="{ row }">
            <el-button v-hasPerm="['system:job:run']" type="success" link icon="VideoPlay" @click="handleRun(row)">
              立即执行
            </el-button>
            <el-button type="primary" link icon="Document" @click="openLogDialog(row)">日志</el-button>
            <el-button v-hasPerm="['system:job:edit']" type="primary" link icon="Edit" @click="openEditDialog(row.id)">
              编辑
            </el-button>
            <el-button v-hasPerm="['system:job:delete']" type="danger" link icon="Delete" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <Pagination
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :total="total"
        @pagination="loadData"
      />
    </el-card>

    <el-dialog v-model="formDialogVisible" :title="formTitle" width="620px" @closed="resetForm">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="110px">
        <el-form-item label="任务名称" prop="jobName">
          <el-input v-model="formData.jobName" maxlength="100" show-word-limit />
        </el-form-item>
        <el-form-item label="任务处理器" prop="handlerKey">
          <el-select v-model="formData.handlerKey" style="width: 100%" placeholder="请选择已注册处理器">
            <el-option v-for="handler in handlers" :key="handler.key" :label="handler.name" :value="handler.key" />
          </el-select>
        </el-form-item>
        <el-form-item label="Cron 表达式" prop="cronExpression">
          <el-input v-model="formData.cronExpression" placeholder="例如：0 0 3 * * ?" />
        </el-form-item>
        <el-form-item label="启用任务" prop="status">
          <el-switch v-model="formData.status" :active-value="1" :inactive-value="0" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="formData.remark" type="textarea" :rows="3" maxlength="500" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="logDialogVisible" :title="`${logJobName} - 执行日志`" width="1180px" @opened="loadLogs">
      <el-table v-loading="logLoading" :data="logData" border max-height="480">
        <el-table-column prop="startTime" label="开始时间" width="180">
          <template #default="{ row }">{{ formatDate(row.startTime) }}</template>
        </el-table-column>
        <el-table-column prop="triggerType" label="触发方式" width="110" align="center">
          <template #default="{ row }">{{ row.triggerType === 'MANUAL' ? '手动' : '定时' }}</template>
        </el-table-column>
        <el-table-column label="结果" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '成功' : '失败' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="durationMs" label="耗时" width="110" align="right">
          <template #default="{ row }">{{ row.durationMs == null ? '-' : `${row.durationMs} ms` }}</template>
        </el-table-column>
        <el-table-column prop="message" label="执行信息" min-width="260" show-overflow-tooltip />
        <el-table-column prop="errorStack" label="异常" min-width="360" show-overflow-tooltip />
      </el-table>
      <Pagination
        v-model:page="logQuery.pageNum"
        v-model:limit="logQuery.pageSize"
        :total="logTotal"
        @pagination="loadLogs"
      />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import ScheduledJobAPI, {
  type ScheduledJob,
  type ScheduledJobForm,
  type ScheduledJobHandler,
  type ScheduledJobLog,
  type ScheduledJobLogQuery,
  type ScheduledJobQuery
} from '@/api/system/scheduled-job-api';
import Pagination from '@/components/Pagination.vue';

defineOptions({ name: 'ScheduledJob', inheritAttrs: false });

const queryFormRef = ref<FormInstance>();
const formRef = ref<FormInstance>();
const loading = ref(false);
const saving = ref(false);
const total = ref(0);
const pageData = ref<ScheduledJob[]>([]);
const handlers = ref<ScheduledJobHandler[]>([]);
const formDialogVisible = ref(false);
const formTitle = ref('新增定时任务');
const editingId = ref<number>();
const logDialogVisible = ref(false);
const logLoading = ref(false);
const logTotal = ref(0);
const logData = ref<ScheduledJobLog[]>([]);
const logJobName = ref('');

const queryParams = reactive<ScheduledJobQuery>({ pageNum: 1, pageSize: 10 });
const logQuery = reactive<ScheduledJobLogQuery>({ pageNum: 1, pageSize: 10 });
const formData = reactive<ScheduledJobForm>({
  jobName: '',
  handlerKey: '',
  cronExpression: '0 0 3 * * ?',
  status: 1,
  remark: ''
});
const rules: FormRules<ScheduledJobForm> = {
  jobName: [{ required: true, message: '请输入任务名称', trigger: 'blur' }],
  handlerKey: [{ required: true, message: '请选择任务处理器', trigger: 'change' }],
  cronExpression: [{ required: true, message: '请输入 Cron 表达式', trigger: 'blur' }]
};

async function loadData() {
  loading.value = true;
  try {
    const data = await ScheduledJobAPI.getPage(queryParams);
    pageData.value = data.records || [];
    total.value = data.total || 0;
  } finally {
    loading.value = false;
  }
}

async function loadHandlers() {
  handlers.value = await ScheduledJobAPI.getHandlers();
}

async function handleQuery() {
  queryParams.pageNum = 1;
  await loadData();
}

async function handleResetQuery() {
  queryFormRef.value?.resetFields();
  queryParams.pageNum = 1;
  await loadData();
}

async function openCreateDialog() {
  await loadHandlers();
  editingId.value = undefined;
  formTitle.value = '新增定时任务';
  formDialogVisible.value = true;
}

async function openEditDialog(id: number) {
  await loadHandlers();
  const job = await ScheduledJobAPI.get(id);
  editingId.value = id;
  formTitle.value = '编辑定时任务';
  Object.assign(formData, {
    jobName: job.jobName,
    handlerKey: job.handlerKey,
    cronExpression: job.cronExpression,
    status: job.status,
    remark: job.remark || ''
  });
  formDialogVisible.value = true;
}

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) return;
  saving.value = true;
  try {
    if (editingId.value) {
      await ScheduledJobAPI.update(editingId.value, formData);
      ElMessage.success('任务已更新');
    } else {
      await ScheduledJobAPI.create(formData);
      ElMessage.success('任务已创建');
    }
    formDialogVisible.value = false;
    await loadData();
  } finally {
    saving.value = false;
  }
}

async function handleStatusChange(row: ScheduledJob, status: number) {
  await ScheduledJobAPI.updateStatus(row.id, status);
  row.status = status;
  ElMessage.success(status === 1 ? '任务已启用' : '任务已停止');
}

async function handleRun(row: ScheduledJob) {
  await ElMessageBox.confirm(`确认立即执行“${row.jobName}”吗？`, '提示', { type: 'warning' });
  await ScheduledJobAPI.runNow(row.id);
  ElMessage.success('任务已进入执行队列，请稍后查看日志');
}

async function handleDelete(row: ScheduledJob) {
  await ElMessageBox.confirm(`确认删除“${row.jobName}”及其执行日志吗？`, '提示', { type: 'warning' });
  await ScheduledJobAPI.delete(row.id);
  ElMessage.success('任务已删除');
  await loadData();
}

function openLogDialog(row: ScheduledJob) {
  logQuery.jobId = row.id;
  logQuery.pageNum = 1;
  logJobName.value = row.jobName;
  logDialogVisible.value = true;
}

async function loadLogs() {
  if (!logQuery.jobId) return;
  logLoading.value = true;
  try {
    const data = await ScheduledJobAPI.getLogPage(logQuery);
    logData.value = data.records || [];
    logTotal.value = data.total || 0;
  } finally {
    logLoading.value = false;
  }
}

function resetForm() {
  formRef.value?.resetFields();
  Object.assign(formData, { jobName: '', handlerKey: '', cronExpression: '0 0 3 * * ?', status: 1, remark: '' });
}

function handlerName(key: string) {
  return handlers.value.find((item) => item.key === key)?.name || key;
}

function formatDate(value?: string) {
  return value ? new Date(value.replace(' ', 'T')).toLocaleString('zh-CN', { hour12: false }) : '-';
}

onMounted(async () => {
  await Promise.all([loadData(), loadHandlers()]);
});
</script>
