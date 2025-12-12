<template>
  <div class="login-container">
    <el-card class="login-card">
      <h2>系统登录</h2>

      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="用户名" />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="密码"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleLogin" class="login-btn">
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/user';

const router = useRouter();
const userStore = useUserStore();

const form = reactive({
  username: '',
  password: ''
});

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};

const formRef = ref();

const handleLogin = () => {
  formRef.value.validate(async (valid: boolean) => {
    if (!valid) return;

    // await loginApi(form);
    // 使用 userStore.login() 方法处理登录
    await userStore.login(form); // ✅ 调用 login 方法
    ElMessage.success('登录成功');
    await router.push('/');
  });
};
</script>

<style>
.login-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-card {
  margin-top: 30vh;
  width: 350px;
}
.login-btn {
  width: 100%;
}
</style>
