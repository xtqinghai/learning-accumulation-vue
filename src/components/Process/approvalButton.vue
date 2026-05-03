<template>
  <div class="flex items-center justify-between">
    <div>
      <el-button v-if="submitButtonShow" :loading="buttonLoading" type="info" @click="submitForm('draft', mode)">暂存</el-button>
      <el-button v-if="submitButtonShow" :loading="buttonLoading" type="primary" @click="submitForm('submit', mode)">提交</el-button>
      <el-button v-if="approvalButtonShow" :loading="buttonLoading" type="primary" @click="approvalVerifyOpen">审批</el-button>
      <el-button v-if="id && status !== 'draft'" type="primary" @click="handleApprovalRecord">流程进度</el-button>
      <slot />
    </div>
    <el-button @click="goBack">返回</el-button>
  </div>
</template>

<script setup lang="ts">
import { propTypes } from '@/utils/propTypes';

const proxy = getCurrentInstance()?.proxy as any;

const props = defineProps({
  status: propTypes.string.def(''),
  pageType: propTypes.string.def(''),
  buttonLoading: propTypes.bool.def(false),
  id: propTypes.string.def('') || propTypes.number.def(),
  mode: propTypes.bool.def(false)
});

const emit = defineEmits(['submitForm', 'approvalVerifyOpen', 'handleApprovalRecord']);

const submitForm = async (type: string, mode: boolean) => {
  emit('submitForm', type, mode);
};

const approvalVerifyOpen = async () => {
  emit('approvalVerifyOpen');
};

const handleApprovalRecord = () => {
  emit('handleApprovalRecord');
};

const submitButtonShow = computed(() => {
  return props.pageType === 'add' || (props.pageType === 'update' && ['draft', 'cancel', 'back'].includes(props.status));
});

const approvalButtonShow = computed(() => props.pageType === 'approval' && props.status === 'waiting');

const goBack = () => {
  const returnPath = proxy?.$route?.query?.returnPath;
  proxy?.$tab?.closePage(proxy.$route);
  if (returnPath) {
    proxy?.$router?.push(String(returnPath));
    return;
  }
  proxy?.$router?.go(-1);
};
</script>
