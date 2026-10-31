<template>
  <div class="login-page">
    <div class="login-glow login-glow-primary" />
    <div class="login-glow login-glow-secondary" />
    <div class="login-shell">
      <section class="intro-panel">
        <div class="brand-line">
          <div class="intro-mark">H</div>
          <div>
            <strong>H-BOOT</strong>
            <span>PERSONAL WORKSPACE</span>
          </div>
        </div>

        <span class="intro-kicker">A QUIET PLACE TO BUILD</span>
        <h1>把每一次练习，<br /><em>沉淀成自己的能力。</em></h1>
        <p>
          从组件练习到项目文档，从知识笔记到内容归档，<br />
          在一个清晰的工作台里持续积累。
        </p>

        <div class="intro-list">
          <div v-for="(item, index) in introItems" :key="item.title" class="intro-item">
            <div class="intro-item-index">0{{ index + 1 }}</div>
            <div>
              <strong>{{ item.title }}</strong>
              <span>{{ item.description }}</span>
            </div>
          </div>
        </div>

        <div class="intro-footer">
          <span class="online-dot" />
          <span>本地工作台 · 随时准备开始</span>
        </div>
      </section>

      <section class="form-panel">
        <el-card class="login-card" shadow="never">
          <div class="form-topline">
            <span class="form-badge">SECURE ACCESS</span>
            <span class="form-version">v1.0</span>
          </div>

          <div class="login-header">
            <h2>欢迎回来</h2>
            <p>登录你的 H-Boot 工作台，继续今天的工作。</p>
          </div>

          <el-alert
            class="login-alert"
            type="info"
            :closable="false"
            show-icon
            title="验证码为本地校验，连续失败 5 次将暂时锁定。"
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
              <span class="attempts-hint">安全验证 · {{ failedAttempts }}/5</span>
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

          <div class="login-footer">
            <span>H-Boot Personal Workspace</span>
            <span>© 2026</span>
          </div>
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
  } catch {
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
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  min-height: 100vh;
  overflow: hidden;
  background: #eef3f8;
}

.login-page::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: linear-gradient(rgba(15, 23, 42, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15, 23, 42, 0.035) 1px, transparent 1px);
  background-size: 42px 42px;
  content: '';
  mask-image: linear-gradient(to bottom, #000, transparent 78%);
}

.login-glow {
  position: absolute;
  z-index: -1;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  filter: blur(12px);
  pointer-events: none;
}

.login-glow-primary {
  top: -250px;
  left: -160px;
  background: rgba(37, 99, 235, 0.18);
}

.login-glow-secondary {
  right: -180px;
  bottom: -260px;
  background: rgba(13, 148, 136, 0.12);
}

.login-shell {
  width: min(1180px, calc(100% - 56px));
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(390px, 450px);
  gap: clamp(48px, 8vw, 110px);
  align-items: center;
  padding: 48px 0;
  margin: 0 auto;
}

.intro-panel {
  position: relative;
  color: var(--app-text);
}

.brand-line {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 68px;
}

.intro-mark {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.76);
  border-radius: 15px;
  background: linear-gradient(145deg, #0f172a 0%, #2563eb 100%);
  color: #ffffff;
  font-size: 24px;
  font-weight: 800;
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.24);
}

.brand-line strong,
.brand-line span {
  display: block;
}

.brand-line strong {
  color: var(--app-text);
  font-size: 14px;
  letter-spacing: 0.12em;
}

.brand-line span {
  margin-top: 3px;
  color: var(--app-text-placeholder);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.intro-kicker {
  display: inline-flex;
  color: var(--app-primary);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.18em;
}

.intro-panel h1 {
  max-width: 680px;
  margin: 18px 0 20px;
  color: #0f172a;
  font-size: clamp(36px, 5vw, 62px);
  font-weight: 750;
  letter-spacing: -0.055em;
  line-height: 1.12;
}

.intro-panel h1 em {
  color: var(--app-primary);
  font-style: normal;
}

.intro-panel p {
  max-width: 720px;
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 15px;
  line-height: 1.85;
}

.intro-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 42px;
}

.intro-item {
  min-height: 124px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.58);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.035);
  backdrop-filter: blur(10px);
}

.intro-item-index {
  margin-bottom: 18px;
  color: var(--app-primary);
  font-family: Georgia, serif;
  font-size: 12px;
  font-weight: 700;
}

.intro-item strong {
  display: block;
  color: var(--app-text);
  font-size: 14px;
}

.intro-item span {
  display: block;
  margin-top: 5px;
  color: var(--app-text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.intro-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 36px;
  color: var(--app-text-placeholder);
  font-size: 12px;
}

.online-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.12);
}

.form-panel {
  display: flex;
  justify-content: center;
}

.login-card {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.86);
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 28px 80px rgba(15, 23, 42, 0.14);
  backdrop-filter: blur(18px);
}

.form-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 42px;
}

.form-badge {
  color: var(--app-primary);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.form-version {
  color: var(--app-text-placeholder);
  font-size: 11px;
  font-weight: 600;
}

.login-header {
  margin-bottom: 22px;
}

.login-header h2 {
  margin: 0 0 8px;
  color: var(--app-text);
  font-size: 32px;
  letter-spacing: -0.04em;
}

.login-header p {
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 13px;
}

.login-alert {
  margin-bottom: 22px;
  border: 0;
  border-radius: 12px;
  background: #eff6ff;
}

:deep(.login-alert .el-alert__title) {
  color: #31527d;
  font-size: 12px;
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
  margin: 7px 0 22px;
  color: var(--app-text-placeholder);
  font-size: 13px;
}

.attempts-hint {
  font-size: 12px;
}

.submit-item {
  margin-bottom: 0;
}

.login-btn {
  width: 100%;
  height: 50px;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, #172033 0%, #2563eb 82%);
  box-shadow: 0 16px 34px rgba(37, 99, 235, 0.24);
}

.login-btn:hover {
  background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 82%);
  box-shadow: 0 18px 38px rgba(37, 99, 235, 0.3);
}

.login-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
  padding-top: 18px;
  border-top: 1px solid var(--app-border);
  color: var(--app-text-placeholder);
  font-size: 11px;
}

:deep(.el-card__body) {
  padding: 30px 32px 24px;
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

  .brand-line {
    margin-bottom: 40px;
  }

  .intro-panel h1 {
    font-size: clamp(34px, 7vw, 52px);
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

  .intro-panel {
    display: none;
  }

  .login-shell {
    display: block;
    padding: 20px 0;
  }

  .form-panel {
    min-height: calc(100vh - 40px);
    align-items: center;
  }

  :deep(.el-card__body) {
    padding: 24px 18px 20px;
  }

  .form-topline {
    margin-bottom: 34px;
  }
}
</style>
