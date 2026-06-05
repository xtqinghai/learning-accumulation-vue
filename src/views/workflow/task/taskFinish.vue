<template>
  <div class="p-2">
    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div v-show="showSearch" class="mb-[10px]">
        <el-card shadow="hover">
          <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item>
              <el-badge :value="userSelectCount" :max="10">
                <el-button type="primary" @click="openUserSelect">选择申请人</el-button>
              </el-badge>
            </el-form-item>
            <el-form-item label="任务名称" prop="nodeName">
              <el-input v-model="queryParams.nodeName" placeholder="请输入任务名称" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="流程名称" prop="flowName">
              <el-input v-model="queryParams.flowName" placeholder="请输入流程名称" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="流程编码" prop="flowCode">
              <el-input v-model="queryParams.flowCode" placeholder="请输入流程编码" clearable @keyup.enter="handleQuery" />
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
          <RightToolbar v-model:show-search="showSearch" @query-table="handleQuery" />
        </el-row>
      </template>

      <el-table v-loading="loading" border :data="taskList">
        <el-table-column type="index" width="60" align="center" label="序号" />
        <el-table-column prop="businessCode" align="center" label="业务编码" min-width="120" show-overflow-tooltip />
        <el-table-column prop="businessTitle" align="center" label="业务标题" min-width="160" show-overflow-tooltip />
        <el-table-column prop="flowName" align="center" label="流程名称" min-width="140" show-overflow-tooltip />
        <el-table-column prop="flowCode" align="center" label="流程编码" min-width="120" show-overflow-tooltip />
        <el-table-column prop="categoryName" align="center" label="流程分类" min-width="120" show-overflow-tooltip />
        <el-table-column prop="nodeName" align="center" label="任务名称" min-width="140" show-overflow-tooltip />
        <el-table-column prop="createByName" align="center" label="申请人" min-width="100" show-overflow-tooltip />
        <el-table-column align="center" label="办理人" min-width="120">
          <template #default="{ row }">
            <el-tag type="success">{{ row.approveName || '无' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" label="流程状态" width="100">
          <template #default="{ row }">
            <DictTag :options="wf_business_status" :value="row.flowStatus" />
          </template>
        </el-table-column>
        <el-table-column align="center" label="任务状态" width="100">
          <template #default="{ row }">
            <DictTag :options="wf_task_status" :value="row.flowTaskStatus" />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" align="center" label="创建时间" width="160" />
        <el-table-column label="操作" align="center" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" icon="View" @click="handleView(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>

      <Pagination v-show="total > 0" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" :total="total" @pagination="handleQuery" />
    </el-card>

    <UserSelect ref="userSelectRef" :multiple="true" :data="selectUserIds" @confirm-call-back="userSelectCallBack" />
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { pageByTaskFinish } from '@/api/workflow/task';
import type { TaskQuery, FlowTaskVO } from '@/api/workflow/task/types';
import workflowCommon from '@/api/workflow/workflowCommon';
import type { RouterJumpVo } from '@/api/workflow/workflowCommon/types';
import type { UserVO } from '@/api/system/user/types';
import UserSelect from '@/components/UserSelect/index.vue';
import type { FormInstance } from 'element-plus';

const proxy = getCurrentInstance()!.proxy as any;
const { wf_business_status } = toRefs<any>(proxy?.useDict('wf_business_status'));
const { wf_task_status } = toRefs<any>(proxy?.useDict('wf_task_status'));

const queryFormRef = ref<FormInstance>();
const userSelectRef = ref<InstanceType<typeof UserSelect>>();

const loading = ref(false);
const showSearch = ref(true);
const total = ref(0);
const taskList = ref<FlowTaskVO[]>([]);
const selectUserIds = ref<Array<number | string>>([]);
const userSelectCount = ref(0);

const queryParams = ref<TaskQuery>({
  pageNum: 1,
  pageSize: 10,
  nodeName: undefined,
  flowName: undefined,
  flowCode: undefined,
  createByIds: []
});

const getFinishList = async () => {
  loading.value = true;
  try {
    const resp = await pageByTaskFinish(queryParams.value);
    taskList.value = resp.rows;
    total.value = resp.total;
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getFinishList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  queryParams.value.createByIds = [];
  userSelectCount.value = 0;
  selectUserIds.value = [];
  handleQuery();
};

const handleView = (row: FlowTaskVO) => {
  const routerJumpVo: RouterJumpVo = {
    businessId: String(row.businessId || ''),
    taskId: row.id,
    type: 'view',
    formCustom: row.formCustom || '',
    formPath: row.formPath || '',
    tabTitle: `查看-${row.businessCode || row.businessId || row.id}`
  };
  workflowCommon.routerJump(routerJumpVo, proxy);
};

const openUserSelect = () => {
  userSelectRef.value?.open();
};

const userSelectCallBack = (data: UserVO[]) => {
  userSelectCount.value = 0;
  selectUserIds.value = [];
  queryParams.value.createByIds = [];

  if (data?.length) {
    userSelectCount.value = data.length;
    selectUserIds.value = data.map((item) => item.userId);
    queryParams.value.createByIds = [...selectUserIds.value];
  }
};

onMounted(() => {
  getFinishList();
});
</script>
