<template>
  <div class="p-2">
    <el-card shadow="hover">
      <ApprovalButton
        :button-loading="buttonLoading"
        :id="String(form.id || '')"
        :status="form.status || ''"
        :page-type="routeParams.type || ''"
        :mode="false"
        @submit-form="submitForm"
        @approval-verify-open="approvalVerifyOpen"
        @handle-approval-record="handleApprovalRecord"
      />
    </el-card>

    <el-card shadow="hover" class="mt-2">
      <el-form ref="leaveFormRef" v-loading="loading" :disabled="routeParams.type === 'view'" :model="form" :rules="rules" label-width="100px">
        <el-form-item v-if="routeParams.type === 'add'" label="流程定义" prop="flowCode">
          <el-select v-model="flowCode" class="w-full" placeholder="请选择流程定义">
            <el-option v-for="item in flowCodeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="请假类型" prop="leaveType">
          <el-select v-model="form.leaveType" class="w-full" placeholder="请选择请假类型">
            <el-option v-for="item in leaveTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="请假时间" required>
          <el-date-picker
            v-model="leaveTime"
            class="w-full"
            type="daterange"
            value-format="YYYY-MM-DD HH:mm:ss"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            :default-time="[new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 1, 1, 23, 59, 59)]"
            @change="changeLeaveTime"
          />
        </el-form-item>
        <el-form-item label="请假天数" prop="leaveDays">
          <el-input v-model="form.leaveDays" disabled type="number" placeholder="系统自动计算" />
        </el-form-item>
        <el-form-item label="请假原因" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="4" placeholder="请输入请假原因" />
        </el-form-item>
      </el-form>
    </el-card>

    <SubmitVerify ref="submitVerifyRef" :task-variables="taskVariables" @submit-callback="submitCallback" />
    <ApprovalRecord ref="approvalRecordRef" />
  </div>
</template>

<script setup name="LeaveEdit" lang="ts">
// @ts-nocheck
import { addLeave, getLeave, submitAndFlowStart, updateLeave } from '@/api/workflow/leave';
import { listDefinition } from '@/api/workflow/definition';
import type { LeaveForm, LeaveQuery } from '@/api/workflow/leave/types';
import type { FlowDefinitionQuery } from '@/api/workflow/definition/types';
import { startWorkFlow } from '@/api/workflow/task';
import SubmitVerify from '@/components/Process/submitVerify.vue';
import ApprovalRecord from '@/components/Process/approvalRecord.vue';
import ApprovalButton from '@/components/Process/approvalButton.vue';
import type { StartProcessBo } from '@/api/workflow/workflowCommon/types';
import type { FormInstance } from 'element-plus';

const proxy = getCurrentInstance()!.proxy as any;

const routeParams = ref<Record<string, any>>({});
const buttonLoading = ref(false);
const loading = ref(false);
const leaveTime = ref<string[]>([]);
const flowCode = ref('');
const flowCodeOptions = ref<Array<{ label: string; value: string }>>([]);

const leaveTypeOptions = [
  { value: '1', label: '事假' },
  { value: '2', label: '调休' },
  { value: '3', label: '病假' },
  { value: '4', label: '婚假' }
];

const submitVerifyRef = ref<InstanceType<typeof SubmitVerify>>();
const approvalRecordRef = ref<InstanceType<typeof ApprovalRecord>>();
const leaveFormRef = ref<FormInstance>();

const submitFormData = ref<StartProcessBo>({
  businessId: '',
  flowCode: '',
  variables: {},
  bizExt: {}
});

const taskVariables = ref<Record<string, any>>({});
const initFormData: LeaveForm = {
  id: undefined,
  leaveType: undefined,
  startDate: undefined,
  endDate: undefined,
  leaveDays: undefined,
  remark: undefined,
  status: undefined
};

const data = reactive<PageData<LeaveForm, LeaveQuery>>({
  form: { ...initFormData },
  queryParams: {
    pageNum: 1,
    pageSize: 10
  },
  rules: {
    leaveType: [{ required: true, message: '请选择请假类型', trigger: 'change' }],
    leaveDays: [{ required: true, message: '请假天数不能为空', trigger: 'blur' }],
    remark: [{ required: true, message: '请输入请假原因', trigger: 'blur' }]
  }
});

const { form, rules } = toRefs(data);

const goBack = async () => {
  const returnPath = routeParams.value.returnPath;
  await proxy.$tab.closePage(proxy.$route);
  if (returnPath) {
    await proxy.$router.push(String(returnPath));
    return;
  }
  if (window.history.length > 1) {
    proxy.$router.go(-1);
    return;
  }
  await proxy.$router.push('/leaveEdit/index');
};

const reset = () => {
  form.value = { ...initFormData };
  leaveTime.value = [];
  leaveFormRef.value?.resetFields();
};

const changeLeaveTime = () => {
  if (!leaveTime.value?.length) {
    form.value.leaveDays = undefined;
    return;
  }
  const startDate = new Date(leaveTime.value[0]).getTime();
  const endDate = new Date(leaveTime.value[1]).getTime();
  const diffInMilliseconds = endDate - startDate;
  form.value.leaveDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24)) + 1;
};

const loadFlowCodeOptions = async () => {
  const params: FlowDefinitionQuery = {
    pageNum: 1,
    pageSize: 100,
    flowCode: undefined,
    flowName: undefined,
    category: undefined
  };
  const res = await listDefinition(params);
  flowCodeOptions.value = (res.rows || [])
    .filter((item: any) => String(item.formPath || '').includes('/workflow/leaveEdit/index'))
    .map((item: any) => ({
      label: `${item.flowName}(${item.flowCode})`,
      value: String(item.flowCode || '')
    }));
  if (!flowCode.value && flowCodeOptions.value.length) {
    flowCode.value = flowCodeOptions.value[0].value;
  }
};

const getInfo = async () => {
  loading.value = true;
  try {
    const res = await getLeave(routeParams.value.id);
    Object.assign(form.value, res.data || {});
    leaveTime.value = [String(form.value.startDate || ''), String(form.value.endDate || '')].filter(Boolean);
  } finally {
    loading.value = false;
  }
};

const submitForm = async (status: string, mode: boolean) => {
  if (!leaveTime.value.length) {
    proxy?.$modal.msgError('请假时间不能为空');
    return;
  }
  if (!leaveFormRef.value) {
    return;
  }
  await leaveFormRef.value.validate(async (valid: boolean) => {
    if (!valid) {
      return;
    }
    form.value.startDate = leaveTime.value[0];
    form.value.endDate = leaveTime.value[1];
    buttonLoading.value = true;
    try {
      if (mode && status !== 'draft') {
        const res = await submitAndFlowStart(form.value);
        form.value = res.data;
        proxy?.$modal.msgSuccess('操作成功');
        await goBack();
        return;
      }

      const res = form.value.id ? await updateLeave(form.value) : await addLeave(form.value);
      form.value = res.data;

      if (status === 'draft') {
        proxy?.$modal.msgSuccess('暂存成功');
        await goBack();
        return;
      }

      await handleStartWorkFlow(res.data);
    } finally {
      buttonLoading.value = false;
    }
  });
};

const handleStartWorkFlow = async (leaveData: LeaveForm) => {
  if (!flowCode.value) {
    proxy?.$modal.msgError('请选择流程定义');
    return;
  }
  submitFormData.value.flowCode = flowCode.value;
  submitFormData.value.businessId = String(leaveData.id || '');
  const leaveDays = Number(leaveData.leaveDays || 0);
  taskVariables.value = {
    leaveDays,
    day: leaveDays,
    flag: leaveDays,
    needGeneralManagerApproval: leaveDays > 3
  };
  submitFormData.value.variables = taskVariables.value;
  submitFormData.value.bizExt = {
    businessTitle: '请假申请',
    businessCode: leaveData.applyCode
  };

  const resp = await startWorkFlow(submitFormData.value);
  submitVerifyRef.value?.openDialog(resp.data.taskId);
};

const handleApprovalRecord = () => {
  if (form.value.id) {
    approvalRecordRef.value?.init(form.value.id);
  }
};

const submitCallback = async () => {
  await goBack();
};

const approvalVerifyOpen = () => {
  submitVerifyRef.value?.openDialog(routeParams.value.taskId);
};

onMounted(async () => {
  routeParams.value = proxy.$route.query;
  reset();
  await loadFlowCodeOptions();
  if (['update', 'view', 'approval'].includes(String(routeParams.value.type))) {
    await getInfo();
  }
});
</script>
