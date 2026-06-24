<script setup lang="ts">
import { ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { changePassword } from '@/api/system/user';
import { PASSWORD_POLICY_MESSAGE, isStrongPassword } from './passwordPolicy';

interface PasswordFormModel {
  userId: number;
  username: string;
  newPassword: string;
  confirmPassword: string;
}

const emit = defineEmits<{ refresh: [] }>();

const visible = ref(false);
const formRef = ref<FormInstance>();

const form = ref<PasswordFormModel>({
  userId: 0,
  username: '',
  newPassword: '',
  confirmPassword: ''
});

const validatePassword = (_rule: unknown, value: string, callback: (error?: Error) => void) => {
  if (!value) {
    callback(new Error('请输入新密码'));
    return;
  }
  if (!isStrongPassword(value)) {
    callback(new Error(PASSWORD_POLICY_MESSAGE));
    return;
  }
  callback();
};

const validateConfirmPassword = (_rule: unknown, value: string, callback: (error?: Error) => void) => {
  if (!value) {
    callback(new Error('请再次输入新密码'));
    return;
  }
  if (value !== form.value.newPassword) {
    callback(new Error('两次输入的密码不一致'));
    return;
  }
  callback();
};

const rules: FormRules<PasswordFormModel> = {
  newPassword: [{ validator: validatePassword, trigger: 'blur' }],
  confirmPassword: [{ validator: validateConfirmPassword, trigger: 'blur' }]
};

const open = (userId: number, username: string) => {
  form.value = {
    userId,
    username,
    newPassword: '',
    confirmPassword: ''
  };
  visible.value = true;
};

const submit = () => {
  formRef.value?.validate(async (valid: boolean) => {
    if (!valid) return;
    await changePassword({
      userId: form.value.userId,
      newPassword: form.value.newPassword
    });
    ElMessage.success('密码修改成功');
    visible.value = false;
    emit('refresh');
  });
};

defineExpose({ open });
</script>

<template>
  <el-dialog v-model="visible" title="修改密码" width="480px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="用户" prop="username">
        <el-input :model-value="form.username" disabled />
      </el-form-item>
      <el-form-item label="新密码" prop="newPassword">
        <el-input
          v-model="form.newPassword"
          type="password"
          show-password
          autocomplete="new-password"
          placeholder="请输入新密码"
        />
      </el-form-item>
      <el-form-item>
        <div style="color: var(--el-text-color-secondary); font-size: 12px; line-height: 1.5;">
          {{ PASSWORD_POLICY_MESSAGE }}
        </div>
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input
          v-model="form.confirmPassword"
          type="password"
          show-password
          autocomplete="new-password"
          placeholder="请再次输入新密码"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </template>
  </el-dialog>
</template>
