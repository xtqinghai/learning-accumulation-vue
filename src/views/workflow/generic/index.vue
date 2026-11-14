<template>
  <div class="p-3">
    <el-card v-loading="loading" shadow="never">
      <div class="page-header">
        <div class="page-title">
          <span>{{ task?.flowName || definition?.flowName || '通用动态表单' }}</span>
          <el-tag v-if="pageType === 'approval'" size="small">审批</el-tag>
          <el-tag v-else-if="pageType === 'view'" size="small" type="info">查看</el-tag>
        </div>
        <div class="page-actions">
          <el-button v-if="mode === 'start'" :loading="buttonLoading" type="primary" icon="Promotion" @click="handleStart">发起流程</el-button>
          <el-button v-if="pageType === 'approval' && (task?.id || businessInfo?.taskId)" :loading="buttonLoading" type="primary" icon="Checked" @click="handleApproval">审批</el-button>
          <el-button v-if="businessId" type="primary" plain icon="Clock" @click="openApprovalRecord">流程进度</el-button>
          <el-button icon="Back" @click="goBack">返回</el-button>
        </div>
      </div>

      <el-alert v-if="mode === 'start'" class="mb-3" type="info" show-icon :closable="false">
        <template #title>
          选择已发布流程后，页面会渲染该流程绑定的动态表单。流程定义需设置 formCustom=Y，并绑定动态表单。
        </template>
      </el-alert>

      <el-form v-if="mode === 'start'" label-width="110px" class="mb-3">
        <el-form-item label="流程定义">
          <el-select v-model="flowCode" filterable placeholder="请选择流程定义" @change="loadDefinitionForm">
            <el-option
              v-for="item in definitions"
              :key="item.id"
              :label="`${item.flowName}(${item.flowCode})`"
              :value="String(item.flowCode)"
            />
          </el-select>
        </el-form-item>
      </el-form>

      <el-empty v-if="!loading && !dynamicRule.length" description="当前流程未绑定可渲染的动态表单" />
      <DynamicForm v-else ref="dynamicFormRef" v-model:form-data="dynamicFormData" :rule="dynamicRule" :option="dynamicOption" :disabled="isReadonly" />

      <ApprovalRecord ref="approvalRecordRef" />
      <SubmitVerify ref="submitVerifyRef" :task-variables="approvalVariables" @submit-callback="goBack" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { listDefinition } from '@/api/workflow/definition';
import { getFormByCode } from '@/api/workflow/form';
import { getFormInfo } from '@/api/workflow/instance';
import { getTask, startWorkFlow } from '@/api/workflow/task';
import type { FlowDefinitionVo } from '@/api/workflow/definition/types';
import type { FlowInstanceVO } from '@/api/workflow/instance/types';
import type { FlowTaskVO } from '@/api/workflow/task/types';
import type { FlwFormVO } from '@/api/workflow/form/types';
import DynamicForm from '@/components/Process/DynamicForm.vue';
import ApprovalRecord from '@/components/Process/approvalRecord.vue';
import SubmitVerify from '@/components/Process/submitVerify.vue';

defineOptions({ name: 'WorkflowGenericForm' });

const route = useRoute();
const proxy = getCurrentInstance()?.proxy as any;
const dynamicFormRef = ref<InstanceType<typeof DynamicForm>>();
const submitVerifyRef = ref<InstanceType<typeof SubmitVerify>>();
const approvalRecordRef = ref<InstanceType<typeof ApprovalRecord>>();

const loading = ref(false);
const buttonLoading = ref(false);
const mode = ref<'start' | 'task'>('start');
const pageType = ref('');
const flowCode = ref('');
const businessId = ref('');
const definitions = ref<FlowDefinitionVo[]>([]);
const definition = ref<FlowDefinitionVo>();
const task = ref<FlowTaskVO>();
const businessInfo = ref<FlowInstanceVO>();
const definitionId = ref<string | number>('');

const form = ref<FlwFormVO>();
const dynamicRule = ref<any[]>([]);
const dynamicOption = ref<Record<string, any>>({});
const dynamicFormData = ref<Record<string, any>>({});

const parseContent = (content?: string) => {
  if (!content) {
    return { rule: [], option: {} };
  }
  try {
    const parsed = JSON.parse(content);
    return {
      rule: Array.isArray(parsed.rule) ? parsed.rule : [],
      option: parsed.option || {}
    };
  } catch {
    return { rule: [], option: {} };
  }
};

const extractFormCode = (formPath?: string) => {
  const value = String(formPath || '');
  const match = /^form:(.+)$/i.exec(value);
  return match?.[1] || '';
};

const applyForm = (value?: FlwFormVO) => {
  form.value = value;
  const content = parseContent(value?.formContent);
  dynamicRule.value = content.rule;
  dynamicOption.value = content.option;
};

const loadFormByPath = async (formPath?: string) => {
  form.value = undefined;
  dynamicRule.value = [];
  dynamicOption.value = {};
  const formCode = extractFormCode(formPath);
  if (!formCode) {
    if (formPath) {
      proxy?.$modal.msgWarning('当前表单不是内置动态表单，无法在当前页面渲染');
    }
    return;
  }
  const res = await getFormByCode(formCode);
  applyForm(res.data);
};

const loadDefinitions = async () => {
  const res = await listDefinition({
    pageNum: 1,
    pageSize: 100,
    isPublish: 1,
    flowCode: undefined,
    flowName: undefined,
    category: undefined
  });
  definitions.value = res.rows || [];
};

const loadDefinitionForm = async (code = flowCode.value) => {
  const target = definitions.value.find((item) => String(item.flowCode) === String(code));
  definition.value = target;
  definitionId.value = target?.id || '';
  if (!target?.formCustom || target.formCustom.toUpperCase() !== 'Y') {
    form.value = undefined;
    dynamicRule.value = [];
    dynamicOption.value = {};
    proxy?.$modal.msgWarning('当前流程未启用动态表单，请在流程定义中设置 formCustom=Y');
    return;
  }
  await loadFormByPath(target.formPath);
};

const applyBusinessInfo = (info: FlowInstanceVO) => {
  businessInfo.value = info;
  businessId.value = String(info.businessId || businessId.value);
  definitionId.value = info.definitionId || '';
  definition.value = {
    id: info.definitionId || '',
    flowName: info.flowName,
    flowCode: info.flowCode,
    formPath: info.formPath,
    formCustom: info.formCustom,
    category: info.category,
    version: info.version
  };
  dynamicFormData.value = { ...(info.variables || {}) };
};

const loadBusinessForm = async () => {
  const requestedBusinessId = String(route.query.businessId || route.query.id || '');
  if (!requestedBusinessId) {
    proxy?.$modal.msgError('缺少业务ID，无法加载流程表单');
    return;
  }
  businessId.value = requestedBusinessId;
  const res = await getFormInfo(requestedBusinessId);
  const info = res.data;
  if (!info) {
    proxy?.$modal.msgError('未找到对应的流程实例');
    return;
  }
  applyBusinessInfo(info);
  await loadFormByPath(info.formPath);
  if (pageType.value === 'approval' && info.taskId) {
    task.value = {
      id: info.taskId,
      businessId: info.businessId,
      definitionId: info.definitionId,
      instanceId: info.id,
      flowName: info.flowName,
      flowCode: info.flowCode,
      nodeCode: info.nodeCode,
      nodeName: info.nodeName,
      flowStatus: info.flowStatus,
      formCustom: info.formCustom,
      formPath: info.formPath,
      varList: { ...(info.variables || {}) }
    };
  }
};

const loadTaskForm = async () => {
  const taskId = String(route.query.taskId || '');
  if (!taskId) {
    await loadBusinessForm();
    return;
  }
  const taskRes = await getTask(taskId);
  task.value = taskRes.data;
  businessId.value = String(task.value?.businessId || route.query.businessId || route.query.id || '');
  definitionId.value = task.value?.definitionId || '';
  dynamicFormData.value = { ...(task.value?.varList || {}) };
  definition.value = {
    id: task.value?.definitionId || '',
    flowName: task.value?.flowName,
    flowCode: task.value?.flowCode,
    formPath: task.value?.formPath,
    formCustom: task.value?.formCustom,
    version: task.value?.version
  };
  await loadFormByPath(task.value?.formPath);
};

const approvalVariables = computed(() => ({
  ...(task.value?.varList || businessInfo.value?.variables || {}),
  ...dynamicFormData.value
}));

const isReadonly = computed(() => mode.value === 'task' && pageType.value !== 'approval');

const handleStart = async () => {
  let data: Record<string, any> = {};
  try {
    data = (await dynamicFormRef.value?.getFormData(true)) || {};
  } catch {
    proxy?.$modal.msgWarning('请完整填写动态表单');
    return;
  }
  if (!flowCode.value) {
    proxy?.$modal.msgError('请选择流程定义');
    return;
  }
  buttonLoading.value = true;
  try {
    const nextBusinessId = `dynamic_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
    const res = await startWorkFlow({
      businessId: nextBusinessId,
      flowCode: flowCode.value,
      variables: data,
      bizExt: {
        businessTitle: String(data.title || definition.value?.flowName || '通用动态表单申请'),
        businessCode: nextBusinessId
      }
    });
    submitVerifyRef.value?.openDialog(res.data.taskId);
  } finally {
    buttonLoading.value = false;
  }
};

const handleApproval = () => {
  submitVerifyRef.value?.openDialog(task.value?.id || businessInfo.value?.taskId);
};

const openApprovalRecord = () => {
  if (businessId.value) {
    approvalRecordRef.value?.init(businessId.value);
  }
};

const goBack = () => {
  const returnPath = route.query.returnPath;
  if (returnPath) {
    proxy?.$router.push(String(returnPath));
    return;
  }
  proxy?.$router.back();
};

onMounted(async () => {
  pageType.value = String(route.query.type || 'start');
  loading.value = true;
  try {
    if (pageType.value === 'approval') {
      mode.value = 'task';
      await loadTaskForm();
      return;
    }
    if (['view', 'update'].includes(pageType.value) || route.query.businessId || route.query.id) {
      mode.value = 'task';
      await loadBusinessForm();
      return;
    }
    mode.value = 'start';
    await loadDefinitions();
    const queryCode = route.query.flowCode;
    if (queryCode) {
      flowCode.value = String(queryCode);
    } else if (definitions.value.length) {
      flowCode.value = String(definitions.value[0].flowCode || '');
    }
    if (flowCode.value) {
      await loadDefinitionForm(flowCode.value);
    }
  } catch (error: any) {
    proxy?.$modal.msgError(error?.message || '动态表单加载失败');
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.page-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
}

.page-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
