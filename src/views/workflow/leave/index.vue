<template>
  <div class="p-2">
    <el-alert class="mb-[10px]" type="info" :closable="false">
      <template #title>
        请假测试说明：点击“发起请假”填写并提交；提交后到“我的待办”处理审核；“我发起的”可查看自己提交的流程。
      </template>
    </el-alert>

    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div v-show="showSearch" class="mb-[10px]">
        <el-card shadow="hover">
          <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="请假天数" prop="startLeaveDays">
              <el-input v-model="queryParams.startLeaveDays" placeholder="最小天数" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="至" prop="endLeaveDays">
              <el-input v-model="queryParams.endLeaveDays" placeholder="最大天数" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
              <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </div>
    </transition>

    <el-card shadow="hover">
      <template #header>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" plain icon="Plus" @click="handleAdd">发起请假</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="success" plain icon="Edit" @click="goTaskWaiting">我的待办</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="info" plain icon="Document" @click="goMyDocument">我发起的</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="warning" plain icon="Download" @click="handleExport">导出</el-button>
          </el-col>
          <RightToolbar v-model:show-search="showSearch" @query-table="getList" />
        </el-row>
      </template>

      <el-table v-loading="loading" border :data="leaveList" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="申请编号" prop="applyCode" align="center" min-width="140" show-overflow-tooltip />
        <el-table-column label="请假类型" align="center" width="120">
          <template #default="{ row }">
            <el-tag>{{ leaveTypeOptions.find((item) => item.value === row.leaveType)?.label || '-' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="开始时间" align="center" prop="startDate" width="140">
          <template #default="{ row }">
            <span>{{ parseTime(row.startDate, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结束时间" align="center" prop="endDate" width="140">
          <template #default="{ row }">
            <span>{{ parseTime(row.endDate, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="请假天数" align="center" prop="leaveDays" width="100" />
        <el-table-column label="请假原因" align="center" prop="remark" min-width="180" show-overflow-tooltip />
        <el-table-column label="流程状态" align="center" width="100">
          <template #default="{ row }">
            <DictTag :options="wf_business_status" :value="row.status" />
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="260" fixed="right">
          <template #default="{ row }">
            <el-button v-if="editableStatus.includes(String(row.status))" type="primary" size="small" icon="Edit" @click="handleUpdate(row)">编辑</el-button>
            <el-button v-if="editableStatus.includes(String(row.status))" type="danger" size="small" icon="Delete" @click="handleDelete(row)">删除</el-button>
            <el-button type="primary" size="small" icon="View" @click="handleView(row)">查看</el-button>
            <el-button v-if="row.status === 'waiting'" type="warning" size="small" icon="Notification" @click="handleCancelProcessApply(String(row.id))">撤销</el-button>
          </template>
        </el-table-column>
      </el-table>

      <Pagination v-show="total > 0" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" :total="total" @pagination="getList" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { delLeave, listLeave } from '@/api/workflow/leave';
import { cancelProcessApply } from '@/api/workflow/instance';
import type { LeaveForm, LeaveQuery, LeaveVO } from '@/api/workflow/leave/types';
import type { FormInstance } from 'element-plus';
import { parseTime } from '@/utils/ruoyi';

defineOptions({ name: 'WorkflowLeaveList' });

const proxy = getCurrentInstance()!.proxy as any;
const { wf_business_status } = toRefs<any>(proxy?.useDict('wf_business_status'));

const editableStatus = ['draft', 'cancel', 'back'];
const leaveTypeOptions = [
  { value: '1', label: '事假' },
  { value: '2', label: '调休' },
  { value: '3', label: '病假' },
  { value: '4', label: '婚假' }
];

const leaveList = ref<LeaveVO[]>([]);
const loading = ref(false);
const showSearch = ref(true);
const ids = ref<Array<string | number>>([]);
const total = ref(0);
const queryFormRef = ref<FormInstance>();

const data = reactive<PageData<LeaveForm, LeaveQuery>>({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    startLeaveDays: undefined,
    endLeaveDays: undefined
  },
  rules: {}
});

const { queryParams } = toRefs(data);

const getList = async () => {
  loading.value = true;
  try {
    const res = await listLeave(queryParams.value);
    leaveList.value = res.rows;
    total.value = res.total;
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  handleQuery();
};

const handleSelectionChange = (selection: LeaveVO[]) => {
  ids.value = selection.map((item) => item.id);
};

const handleAdd = () => {
  proxy.$router.push({
    path: '/workflow/leaveEdit/index',
    query: {
      type: 'add',
      returnPath: proxy.$route.fullPath,
      tabTitle: '发起请假'
    }
  });
};

const goTaskWaiting = () => {
  proxy.$router.push('/taskWaiting');
};

const goMyDocument = () => {
  proxy.$router.push('/myDocument');
};

const handleUpdate = (row: LeaveVO) => {
  proxy.$router.push({
    path: '/workflow/leaveEdit/index',
    query: {
      id: row.id,
      type: 'update',
      returnPath: proxy.$route.fullPath,
      tabTitle: `编辑请假-${row.applyCode || row.id}`
    }
  });
};

const handleView = (row: LeaveVO) => {
  proxy.$router.push({
    path: '/workflow/leaveEdit/index',
    query: {
      id: row.id,
      type: 'view',
      returnPath: proxy.$route.fullPath,
      tabTitle: `查看请假-${row.applyCode || row.id}`
    }
  });
};

const handleDelete = async (row?: LeaveVO) => {
  const targetIds = row ? [row.id] : ids.value;
  await proxy?.$modal.confirm('确认删除当前请假单吗？');
  await delLeave(targetIds);
  proxy?.$modal.msgSuccess('删除成功');
  await getList();
};

const handleExport = () => {
  proxy?.download(
    '/workflow/leave/export',
    { ...queryParams.value },
    `leave_${Date.now()}.xlsx`
  );
};

const handleCancelProcessApply = async (id: string) => {
  await proxy?.$modal.confirm('确认撤销当前流程吗？');
  await cancelProcessApply({
    businessId: id,
    message: '申请人撤销流程'
  });
  proxy?.$modal.msgSuccess('撤销成功');
  await getList();
};

onMounted(() => {
  getList();
});
</script>
