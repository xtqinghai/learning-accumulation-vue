<template>
  <div class="p-2">
    <el-row :gutter="20">
      <el-col :lg="4" :xs="24">
        <el-card shadow="hover">
          <el-input v-model="categoryName" placeholder="请输入流程分类名称" prefix-icon="Search" clearable />
          <el-tree
            ref="categoryTreeRef"
            class="mt-2"
            node-key="id"
            :data="categoryOptions"
            :props="treeProps"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            highlight-current
            default-expand-all
            @node-click="handleNodeClick"
          />
        </el-card>
      </el-col>

      <el-col :lg="20" :xs="24">
        <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
          <div v-show="showSearch" class="mb-[10px]">
            <el-card shadow="hover">
              <el-form ref="queryFormRef" :model="queryParams" :inline="true">
                <el-form-item>
                  <el-badge :value="userSelectCount" :max="10" class="item">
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
              <el-col :span="1.5">
                <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete()">删除</el-button>
              </el-col>
              <RightToolbar v-model:show-search="showSearch" @query-table="handleQuery" />
            </el-row>
          </template>

          <el-tabs v-model="tab" @tab-click="changeTab">
            <el-tab-pane name="running" label="运行中" />
            <el-tab-pane name="finish" label="已完成" />
          </el-tabs>

          <el-table v-loading="loading" border :data="processInstanceList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column align="center" type="index" label="序号" width="60" />
            <el-table-column prop="businessCode" align="center" label="业务编码" :show-overflow-tooltip="true" />
            <el-table-column prop="businessTitle" align="center" label="业务标题" :show-overflow-tooltip="true" />
            <el-table-column align="center" label="流程名称" width="160" :show-overflow-tooltip="true">
              <template #default="scope">
                <span>{{ scope.row.flowName }} v{{ scope.row.version }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="flowCode" align="center" label="流程编码" width="120" />
            <el-table-column prop="categoryName" align="center" label="流程分类" width="120" />
            <el-table-column prop="nodeName" align="center" label="任务名称" :show-overflow-tooltip="true" />
            <el-table-column prop="createByName" align="center" label="申请人" :show-overflow-tooltip="true" width="120" />
            <el-table-column v-if="tab === 'running'" prop="isSuspended" align="center" label="状态" width="90">
              <template #default="scope">
                <el-tag :type="scope.row.isSuspended ? 'danger' : 'success'">
                  {{ scope.row.isSuspended ? '挂起' : '激活' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column align="center" label="流程状态" width="100">
              <template #default="scope">
                <DictTag :options="wf_business_status" :value="scope.row.flowStatus" />
              </template>
            </el-table-column>
            <el-table-column prop="createTime" align="center" label="启动时间" width="160" />
            <el-table-column v-if="tab === 'finish'" prop="updateTime" align="center" label="结束时间" width="160" />
            <el-table-column label="操作" align="center" width="250" fixed="right">
              <template #default="scope">
                <el-button v-if="tab === 'running'" type="danger" size="small" icon="CircleClose" @click="handleInvalid(scope.row)">作废</el-button>
                <el-button type="danger" size="small" icon="Delete" @click="handleDelete(scope.row)">删除</el-button>
                <el-button type="primary" size="small" icon="View" @click="handleView(scope.row)">查看</el-button>
                <el-button type="primary" size="small" icon="Document" @click="handleInstanceVariable(scope.row)">变量</el-button>
              </template>
            </el-table-column>
          </el-table>

          <Pagination
            v-show="total > 0"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            :total="total"
            @pagination="handleQuery"
          />
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-if="variableVisible" v-model="variableVisible" draggable title="流程变量" width="60%" :close-on-click-modal="false">
      <el-card v-loading="variableLoading" shadow="never">
        <template #header>
          <span>流程定义名称：<el-tag>{{ processDefinitionName }}</el-tag></span>
        </template>
        <div class="max-h-500px overflow-y-auto">
          <pre class="json-preview">{{ formatJson(variables) }}</pre>
        </div>
      </el-card>
      <el-card v-loading="variableLoading" shadow="never" class="mt-2">
        <el-form ref="ruleFormRef" :model="form" :inline="true" :rules="rules" label-width="100px">
          <el-form-item label="变量 Key" prop="key">
            <el-input v-model="form.key" placeholder="请输入变量 Key" />
          </el-form-item>
          <el-form-item label="变量值" prop="value">
            <el-input v-model="form.value" placeholder="请输入变量值" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleVariable(ruleFormRef)">保存</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </el-dialog>

    <UserSelect ref="userSelectRef" :multiple="true" :data="selectUserIds" @confirm-call-back="userSelectCallBack" />
  </div>
</template>

<script setup lang="ts">
import { pageByRunning, pageByFinish, deleteByInstanceIds, deleteHisByInstanceIds, instanceVariable, invalid, updateVariable } from '@/api/workflow/instance';
import { categoryTree } from '@/api/workflow/category';
import type { CategoryTreeVO } from '@/api/workflow/category/types';
import type { FlowInstanceQuery, FlowInstanceVO } from '@/api/workflow/instance/types';
import workflowCommon from '@/api/workflow/workflowCommon';
import type { RouterJumpVo } from '@/api/workflow/workflowCommon/types';
import type { UserVO } from '@/api/system/user/types';
import UserSelect from '@/components/UserSelect/index.vue';
import DictTag from '@/components/DictTag.vue';
import Pagination from '@/components/Pagination.vue';

defineOptions({ name: 'WorkflowInstanceList' });
import RightToolbar from '@/components/RightToolbar.vue';
import { ElMessageBox, type FormInstance, type FormRules, type TabsPaneContext, type TreeInstance } from 'element-plus';

const proxy = getCurrentInstance()!.proxy as any;
const { wf_business_status } = toRefs<any>(proxy?.useDict('wf_business_status'));

const queryFormRef = ref<FormInstance>();
const ruleFormRef = ref<FormInstance>();
const categoryTreeRef = ref<TreeInstance>();
const userSelectRef = ref<InstanceType<typeof UserSelect>>();

const treeProps = { label: 'label', children: 'children' };
const loading = ref(false);
const showSearch = ref(true);
const multiple = ref(true);
const total = ref(0);
const tab = ref<'running' | 'finish'>('running');
const categoryName = ref('');
const categoryOptions = ref<CategoryTreeVO[]>([]);
const processInstanceList = ref<FlowInstanceVO[]>([]);
const instanceIds = ref<Array<number | string>>([]);
const selectUserIds = ref<Array<number | string>>([]);
const userSelectCount = ref(0);

const variableVisible = ref(false);
const variableLoading = ref(false);
const variables = ref('');
const processDefinitionName = ref('');
const currentInstanceId = ref<string | number | undefined>();

const queryParams = ref<FlowInstanceQuery>({
  pageNum: 1,
  pageSize: 10,
  nodeName: undefined,
  flowName: undefined,
  flowCode: undefined,
  createByIds: [],
  category: undefined
});

const form = ref({
  instanceId: undefined as string | number | undefined,
  key: '',
  value: ''
});

const rules: FormRules = {
  key: [{ required: true, message: '请输入变量 Key', trigger: 'blur' }],
  value: [{ required: true, message: '请输入变量值', trigger: 'blur' }]
};

const filterNode = (value: string, data: any) => {
  if (!value) return true;
  return String(data.label || '').includes(value);
};

watch(
  categoryName,
  (value) => {
    categoryTreeRef.value?.filter(value);
  },
  { flush: 'post' }
);

const getTreeselect = async () => {
  const res = await categoryTree();
  categoryOptions.value = Array.isArray(res.data) ? res.data : [];
};

const handleNodeClick = (data: CategoryTreeVO) => {
  queryParams.value.category = data.id === '0' ? '' : data.id;
  handleQuery();
};

const handleSelectionChange = (selection: FlowInstanceVO[]) => {
  instanceIds.value = selection.map((item) => item.id);
  multiple.value = selection.length === 0;
};

const loadList = async () => {
  loading.value = true;
  try {
    const resp = tab.value === 'running' ? await pageByRunning(queryParams.value) : await pageByFinish(queryParams.value);
    processInstanceList.value = resp.rows;
    total.value = resp.total;
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  loadList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  queryParams.value.category = '';
  queryParams.value.createByIds = [];
  selectUserIds.value = [];
  userSelectCount.value = 0;
  handleQuery();
};

const changeTab = (pane: TabsPaneContext) => {
  tab.value = pane.paneName as 'running' | 'finish';
  queryParams.value.pageNum = 1;
  handleQuery();
};

const handleDelete = async (row?: FlowInstanceVO) => {
  const ids = row ? [row.id] : instanceIds.value;
  if (!ids.length) {
    return;
  }
  await proxy?.$modal.confirm('确认删除当前流程实例吗？');
  loading.value = true;
  try {
    if (tab.value === 'running') {
      await deleteByInstanceIds(ids);
    } else {
      await deleteHisByInstanceIds(ids);
    }
    proxy?.$modal.msgSuccess('删除成功');
    await loadList();
  } finally {
    loading.value = false;
  }
};

const handleInvalid = async (row: FlowInstanceVO) => {
  try {
    const { value } = await ElMessageBox.prompt('请输入作废原因', '流程作废', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入作废原因'
    });
    await invalid({ id: row.id, comment: value });
    proxy?.$modal.msgSuccess('操作成功');
    await loadList();
  } catch {
    return;
  }
};

const handleView = (row: FlowInstanceVO) => {
  const routerJumpVo: RouterJumpVo = {
    businessId: String(row.businessId || ''),
    taskId: row.id,
    type: 'view',
    formCustom: (row as any).formCustom,
    formPath: (row as any).formPath,
    tabTitle: `查看-${row.businessCode || row.businessId || row.id}`
  };
  workflowCommon.routerJump(routerJumpVo, proxy);
};

const normalizeVariableValue = (data: any) => {
  const value = data?.variable ?? data ?? '';
  if (typeof value === 'string') {
    return value;
  }
  return JSON.stringify(value, null, 2);
};

const handleInstanceVariable = async (row: FlowInstanceVO) => {
  currentInstanceId.value = row.id;
  processDefinitionName.value = row.flowName || '';
  variableVisible.value = true;
  variableLoading.value = true;
  form.value = {
    instanceId: row.id,
    key: '',
    value: ''
  };
  try {
    const detail = await instanceVariable(row.id);
    variables.value = normalizeVariableValue(detail.data);
  } finally {
    variableLoading.value = false;
  }
};

const formatJson = (data: string) => {
  try {
    return JSON.stringify(JSON.parse(data), null, 2);
  } catch {
    return data;
  }
};

const handleVariable = async (formEl?: FormInstance) => {
  if (!formEl) {
    return;
  }
  await formEl.validate(async (valid) => {
    if (!valid || currentInstanceId.value === undefined) {
      return;
    }
    await proxy?.$modal.confirm('确认更新流程变量吗？');
    await updateVariable({
      instanceId: currentInstanceId.value,
      key: form.value.key,
      value: form.value.value
    });
    proxy?.$modal.msgSuccess('保存成功');
    const detail = await instanceVariable(currentInstanceId.value);
    variables.value = normalizeVariableValue(detail.data);
    form.value.key = '';
    form.value.value = '';
  });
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

onMounted(async () => {
  await getTreeselect();
  await loadList();
});
</script>

<style scoped>
.json-preview {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-all;
  font-family: Consolas, Monaco, monospace;
  line-height: 1.6;
}
</style>
