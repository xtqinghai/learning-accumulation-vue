<template>
  <el-dialog v-model="visible" :title="title" width="520px" draggable :before-close="handleCancel" :close-on-click-modal="false">
    <el-form ref="formRef" v-loading="loading" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="提醒方式" prop="messageType">
        <el-checkbox-group v-model="form.messageType">
          <el-checkbox value="1" disabled>站内信</el-checkbox>
          <el-checkbox value="2">邮件</el-checkbox>
          <el-checkbox value="3">短信</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="消息内容" prop="message">
        <el-input v-model="form.message" type="textarea" :rows="4" resize="none" placeholder="请输入消息内容" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button :disabled="buttonDisabled" type="primary" @click="handleSubmit">确定</el-button>
      <el-button :disabled="buttonDisabled" @click="handleCancel">取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus';

const props = defineProps({
  title: {
    type: String,
    default: '提示'
  }
});

const emit = defineEmits<{
  submitCallback: [payload: { message: string; messageType: string[]; taskIdList: Array<string | number> }];
  cancelCallback: [];
}>();

const formRef = ref<FormInstance>();
const visible = ref(false);
const loading = ref(false);
const buttonDisabled = ref(false);

const form = ref({
  taskIdList: [] as Array<string | number>,
  message: '',
  messageType: ['1'] as string[]
});

const rules: FormRules = {
  messageType: [{ required: true, message: '请选择提醒方式', trigger: 'change' }],
  message: [{ required: true, message: '请输入消息内容', trigger: 'blur' }]
};

const reset = () => {
  form.value = {
    taskIdList: [],
    message: '',
    messageType: ['1']
  };
  formRef.value?.clearValidate();
};

const open = () => {
  reset();
  visible.value = true;
  loading.value = false;
  buttonDisabled.value = false;
};

const close = () => {
  visible.value = false;
  reset();
};

const handleSubmit = async () => {
  if (!formRef.value) {
    return;
  }
  await formRef.value.validate((valid) => {
    if (!valid) {
      return;
    }
    emit('submitCallback', { ...form.value, messageType: [...form.value.messageType] });
  });
};

const handleCancel = () => {
  visible.value = false;
  buttonDisabled.value = false;
  emit('cancelCallback');
};

defineExpose({
  open,
  close
});
</script>
