<template>
  <div class="login-page">
    <div class="login-shell">
      <section class="intro-panel">
        <div class="intro-mark">H</div>
        <span class="intro-kicker">H-BOOT PRACTICE FRAMEWORK</span>
        <h1>一个更适合长期使用的简洁入口</h1>
        <p>
          这个框架会逐步承担组件练习、项目文档、知识整理和内容记录等任务。
          登录页先保持简单、安静、稳定，把重点留给后续真正要沉淀的内容。
        </p>

        <div class="intro-list">
          <div v-for="item in introItems" :key="item.title" class="intro-item">
            <strong>{{ item.title }}</strong>
            <span>{{ item.description }}</span>
          </div>
        </div>
      </section>

      <section class="form-panel">
        <el-card class="login-card" shadow="never">
          <div class="login-header">
            <span>Welcome Back</span>
            <h2>登录系统</h2>
            <p>请输入账号、密码和验证码进入平台。</p>
          </div>

          <el-alert
            class="login-alert"
            type="info"
            :closable="false"
            show-icon
            title="验证码为本地校验，连续失败过多会短暂冷却。"
          />

          <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="login-form">
            <el-form-item label="用户名" prop="username">
              <el-input
                v-model="form.username"
                size="large"
                clearable
                placeholder="请输入用户名"
                @keyup.enter="handleLogin"
              >
                <template #prefix>
                  <el-icon><User /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item label="密码" prop="password">
              <el-input
                v-model="form.password"
                size="large"
                type="password"
                show-password
                placeholder="请输入密码"
                @keyup.enter="handleLogin"
              >
                <template #prefix>
                  <el-icon><Lock /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item label="验证码" prop="captchaInput">
              <div class="captcha-row">
                <el-input
                  v-model="form.captchaInput"
                  size="large"
                  maxlength="4"
                  placeholder="请输入右侧字符"
                  @keyup.enter="handleLogin"
                >
                  <template #prefix>
                    <el-icon><Key /></el-icon>
                  </template>
                </el-input>
                <button type="button" class="captcha-box" aria-label="刷新验证码" @click="refreshCaptcha">
                  <canvas ref="captchaCanvasRef" width="132" height="48"></canvas>
                </button>
              </div>

              <div class="captcha-tip">
                <span>点击验证码可刷新</span>
                <span v-if="cooldownSeconds > 0" class="cooldown-text">{{ cooldownSeconds }}s 后可再次提交</span>
              </div>
            </el-form-item>

            <div class="login-tools">
              <el-checkbox v-model="rememberUsername">记住用户名</el-checkbox>
              <span>失败次数：{{ failedAttempts }}</span>
            </div>

            <el-form-item class="submit-item">
              <el-button
                class="login-btn"
                size="large"
                type="primary"
                :loading="submitting"
                :disabled="cooldownSeconds > 0"
                @click="handleLogin"
              >
                {{ cooldownSeconds > 0 ? `请等待 ${cooldownSeconds}s` : '进入系统' }}
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import * as CryptoJS from 'crypto-js';
import { Key, Lock, User } from '@element-plus/icons-vue';
import { useUserStore } from '@/store/user';

const AES_KEY = CryptoJS.enc.Utf8.parse('438704315@qq.com');
const USERNAME_CACHE_KEY = 'login.username.cache';
const CAPTCHA_LENGTH = 4;
const LOCK_THRESHOLD = 5;
const LOCK_SECONDS = 20;

const userStore = useUserStore();
const formRef = ref<FormInstance>();
const captchaCanvasRef = ref<HTMLCanvasElement>();
const submitting = ref(false);
const rememberUsername = ref(true);
const captchaCode = ref('');
const failedAttempts = ref(0);
const cooldownUntil = ref(0);
const tick = ref(Date.now());

let tickTimer: ReturnType<typeof window.setInterval> | null = null;

const form = reactive({
  username: '',
  password: '',
  captchaInput: ''
});

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  captchaInput: [{ required: true, message: '请输入验证码', trigger: 'blur' }]
};

const introItems = [
  {
    title: '组件练习',
    description: '积累后台常用页面和交互模板。'
  },
  {
    title: '项目文档',
    description: '沉淀接口、部署和问题记录。'
  },
  {
    title: '知识与内容',
    description: '逐步扩展笔记、日记、相册和媒体模块。'
  }
];

const cooldownSeconds = computed(() => {
  const diff = Math.ceil((cooldownUntil.value - tick.value) / 1000);
  return diff > 0 ? diff : 0;
});

function encryptPassword(password: string) {
  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(password), AES_KEY, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
}

function randomCode() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  return Array.from({ length: CAPTCHA_LENGTH }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function drawCaptcha() {
  const canvas = captchaCanvasRef.value;
  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#f8fafc');
  gradient.addColorStop(1, '#dbeafe');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 7; i += 1) {
    ctx.strokeStyle = `rgba(37, 99, 235, ${0.12 + i * 0.015})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * width, Math.random() * height);
    ctx.lineTo(Math.random() * width, Math.random() * height);
    ctx.stroke();
  }

  for (let i = 0; i < 20; i += 1) {
    ctx.fillStyle = 'rgba(23, 32, 51, 0.14)';
    ctx.beginPath();
    ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.8 + 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  captchaCode.value.split('').forEach((char, index) => {
    const x = 24 + index * 28;
    const y = height / 2 + (Math.random() * 8 - 4);
    const rotate = (Math.random() * 28 - 14) * (Math.PI / 180);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotate);
    ctx.font = `${26 + Math.floor(Math.random() * 4)}px Georgia, serif`;
    ctx.fillStyle = ['#172033', '#2563eb', '#0f766e', '#d97706'][index % 4];
    ctx.fillText(char, 0, 0);
    ctx.restore();
  });
}

function refreshCaptcha() {
  captchaCode.value = randomCode();
  form.captchaInput = '';
  nextTick(drawCaptcha);
}

function increaseFailure(message?: string) {
  failedAttempts.value += 1;
  if (failedAttempts.value >= LOCK_THRESHOLD) {
    cooldownUntil.value = Date.now() + LOCK_SECONDS * 1000;
    failedAttempts.value = 0;
    ElMessage.warning(`尝试次数过多，请 ${LOCK_SECONDS} 秒后再试`);
    return;
  }

  if (message) {
    ElMessage.warning(message);
  }
}

async function handleLogin() {
  if (!formRef.value || cooldownSeconds.value > 0) {
    return;
  }

  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  if (form.captchaInput.trim().toUpperCase() !== captchaCode.value) {
    increaseFailure('验证码不正确');
    refreshCaptcha();
    return;
  }

  submitting.value = true;
  try {
    await userStore.login({
      username: form.username.trim(),
      password: encryptPassword(form.password)
    });

    if (rememberUsername.value) {
      localStorage.setItem(USERNAME_CACHE_KEY, form.username.trim());
    } else {
      localStorage.removeItem(USERNAME_CACHE_KEY);
    }

    failedAttempts.value = 0;
    ElMessage.success('登录成功');
  } catch (error) {
    increaseFailure('登录失败，请检查账号或密码');
    refreshCaptcha();
  } finally {
    submitting.value = false;
  }
}

onMounted(() => {
  const cachedUsername = localStorage.getItem(USERNAME_CACHE_KEY);
  if (cachedUsername) {
    form.username = cachedUsername;
  }

  refreshCaptcha();
  tickTimer = window.setInterval(() => {
    tick.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (tickTimer !== null) {
    window.clearInterval(tickTimer);
    tickTimer = null;
  }
});
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(37, 99, 235, 0.12), transparent 24%),
    radial-gradient(circle at bottom right, rgba(15, 118, 110, 0.12), transparent 22%),
    linear-gradient(135deg, #f7f9fc 0%, #eef3f9 100%);
}

.login-shell {
  width: min(1160px, calc(100% - 40px));
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 430px);
  gap: 44px;
  align-items: center;
  margin: 0 auto;
  padding: 36px 0;
}

.intro-panel {
  color: var(--app-text);
}

.intro-mark {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  margin-bottom: 22px;
  border-radius: 22px;
  background: linear-gradient(145deg, #172033 0%, #2563eb 100%);
  color: #ffffff;
  font-size: 34px;
  font-weight: 800;
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.2);
}

.intro-kicker,
.login-header span {
  color: var(--app-primary);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.intro-panel h1 {
  max-width: 680px;
  margin: 14px 0 14px;
  font-size: clamp(30px, 4vw, 44px);
  line-height: 1.16;
}

.intro-panel p {
  max-width: 720px;
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 16px;
  line-height: 1.9;
}

.intro-list {
  display: grid;
  gap: 14px;
  margin-top: 28px;
}

.intro-item {
  padding: 16px 18px;
  border: 1px solid rgba(219, 228, 240, 0.84);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.7);
}

.intro-item strong {
  display: block;
  color: var(--app-text);
  font-size: 15px;
}

.intro-item span {
  display: block;
  margin-top: 6px;
  color: var(--app-text-secondary);
  line-height: 1.7;
}

.form-panel {
  display: flex;
  justify-content: center;
}

.login-card {
  width: 100%;
  border: 1px solid rgba(219, 228, 240, 0.92);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.12);
  backdrop-filter: blur(12px);
}

.login-header {
  margin-bottom: 18px;
}

.login-header h2 {
  margin: 8px 0;
  color: var(--app-text);
  font-size: 30px;
}

.login-header p {
  margin: 0;
  color: var(--app-text-secondary);
}

.login-alert {
  margin-bottom: 18px;
  border-radius: 14px;
}

.captcha-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px;
  gap: 12px;
  width: 100%;
}

.captcha-box {
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid rgba(37, 99, 235, 0.16);
  border-radius: 14px;
  background: #f8fafc;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;
}

.captcha-box:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(37, 99, 235, 0.12);
}

.captcha-box canvas {
  display: block;
  width: 100%;
  height: 48px;
}

.captcha-tip,
.login-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.captcha-tip {
  margin-top: 8px;
  color: var(--app-text-placeholder);
  font-size: 12px;
}

.cooldown-text {
  color: var(--app-warning);
  font-weight: 700;
}

.login-tools {
  margin: 6px 0 20px;
  color: var(--app-text-placeholder);
  font-size: 13px;
}

.submit-item {
  margin-bottom: 0;
}

.login-btn {
  width: 100%;
  height: 48px;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, #172033 0%, #2563eb 100%);
  box-shadow: 0 16px 34px rgba(37, 99, 235, 0.2);
}

:deep(.el-card__body) {
  padding: 30px;
}

:deep(.el-input__wrapper) {
  border-radius: 14px;
}

@media (max-width: 1024px) {
  .login-shell {
    grid-template-columns: 1fr;
    width: min(760px, calc(100% - 28px));
    gap: 28px;
  }
}

@media (max-width: 640px) {
  .login-shell {
    width: calc(100% - 20px);
    padding: 22px 0;
  }

  .captcha-row {
    grid-template-columns: 1fr;
  }

  .captcha-tip,
  .login-tools {
    flex-direction: column;
    align-items: flex-start;
  }

  :deep(.el-card__body) {
    padding: 22px 18px;
  }
}
</style>
