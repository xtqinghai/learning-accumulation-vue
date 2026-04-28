<template>
  <div class="login-container">
    <div class="login-hero" v-if="showPhoto">
      <el-carousel :interval="4000" type="card" height="520px">
        <el-carousel-item v-for="item in carouselImages" :key="item">
          <el-image :src="item" fit="cover" class="carousel-image" />
        </el-carousel-item>
      </el-carousel>
    </div>

    <el-card class="login-card" shadow="hover">
      <template #header>
        <div class="login-header">
          <div>
            <h2>系统登录</h2>
            <p>请输入账号密码进入系统</p>
          </div>
          <el-switch
            v-model="showPhoto"
            width="110"
            inline-prompt
            active-text="图集"
            inactive-text="纯表单"
          />
        </div>
      </template>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" clearable />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" @keyup.enter="handleLogin" />
        </el-form-item>
        <el-form-item>
          <el-button class="login-btn" type="primary" :loading="submitting" @click="handleLogin">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import type { FormInstance, FormRules } from 'element-plus';
import CryptoJS from 'crypto-js';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/user';

const AES_KEY = CryptoJS.enc.Utf8.parse('438704315@qq.com');

const router = useRouter();
const userStore = useUserStore();
const formRef = ref<FormInstance>();
const showPhoto = ref(false);
const submitting = ref(false);

const carouselImages = [
  '/img/login-carousel/1.png',
  '/img/login-carousel/2.jpg',
  '/img/login-carousel/3.jpg',
  '/img/login-carousel/4.jpg',
  '/img/login-carousel/5.jpeg',
  '/img/login-carousel/6.jpg',
  '/img/login-carousel/7.png',
  '/img/login-carousel/8.jpeg',
  '/img/login-carousel/9.jpeg',
  '/img/login-carousel/10.jpg'
];

const form = reactive({
  username: '',
  password: ''
});

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};

const encryptPassword = (password: string) => {
  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(password), AES_KEY, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
};

const handleLogin = async () => {
  if (!formRef.value) {
    return;
  }
  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  submitting.value = true;
  const password = form.password;
  try {
    await userStore.login({
      username: form.username,
      password: encryptPassword(password)
    });
    ElMessage.success('登录成功');
    await router.push('/');
  } finally {
    form.password = password;
    submitting.value = false;
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 24px;
  padding: 32px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%);
}

.login-hero {
  display: flex;
  align-items: center;
}

.carousel-image {
  width: 100%;
  height: 100%;
  border-radius: 12px;
}

.login-card {
  align-self: center;
}

.login-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.login-header h2 {
  margin: 0;
  font-size: 28px;
}

.login-header p {
  margin: 6px 0 0;
  color: #6b7280;
}

.login-btn {
  width: 100%;
}

@media (max-width: 960px) {
  .login-container {
    grid-template-columns: 1fr;
    padding: 16px;
  }

  .login-hero {
    display: none;
  }
}
</style>
