<template>
  <div class="login-page">
    <div class="login-background">
      <div class="bg-orb orb-one"></div>
      <div class="bg-orb orb-two"></div>
      <div class="bg-orb orb-three"></div>
      <div class="bg-grid"></div>
    </div>

    <div class="login-shell">
      <section class="brand-panel">
        <div class="brand-top">
          <div class="brand-mark">H</div>
          <div>
            <p class="brand-kicker">Integrated Practice Platform</p>
            <h1>h-boot Engineering Lab</h1>
          </div>
        </div>

        <p class="brand-summary">
          面向组件练习、业务工程、流程集成的一体化平台，后续可持续接入算法、AI、规则引擎与行业业务能力，
          既能做日常演练，也能逐步沉淀为可落地的工程系统。
        </p>

        <div class="brand-tags">
          <span>Workflow</span>
          <span>Components</span>
          <span>Codegen</span>
          <span>Algorithm</span>
          <span>AI Integration</span>
        </div>

        <div class="brand-cards">
          <div class="brand-card">
            <strong>流程与业务联动</strong>
            <p>支持工作流、审批、表单与业务对象联动，方便做完整业务链路演练。</p>
          </div>
          <div class="brand-card">
            <strong>组件化工程底座</strong>
            <p>前后端模块可扩展，适合持续接入新组件、新场景与新业务能力。</p>
          </div>
          <div class="brand-card">
            <strong>面向 AI 与算法集成</strong>
            <p>预留算法服务、智能问答、辅助决策等能力接入空间，便于后续演进。</p>
          </div>
        </div>

        <div class="brand-footer">
          <div class="footer-stat">
            <span>工程目标</span>
            <strong>Practice + Product</strong>
          </div>
          <div class="footer-stat">
            <span>当前方向</span>
            <strong>Workflow / AI Ready</strong>
          </div>
        </div>
      </section>

      <section class="login-panel">
        <el-card class="login-card" shadow="never">
          <div class="login-header">
            <div>
              <p class="login-overline">Welcome Back</p>
              <h2>系统登录</h2>
              <span>请输入账号、密码和校验字符后进入平台</span>
            </div>
            <div class="security-badge">
              <span class="security-dot"></span>
              <span>安全校验已启用</span>
            </div>
          </div>

          <el-alert
            class="mb-4"
            type="info"
            :closable="false"
            show-icon
            title="登录前需完成字符校验，连续失败过多会短暂锁定提交。"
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

            <el-form-item label="字符校验" prop="captchaInput">
              <div class="captcha-row">
                <el-input
                  v-model="form.captchaInput"
                  size="large"
                  maxlength="5"
                  placeholder="请输入右侧字符"
                  @keyup.enter="handleLogin"
                >
                  <template #prefix>
                    <el-icon><Key /></el-icon>
                  </template>
                </el-input>
                <button type="button" class="captcha-box" @click="refreshCaptcha" aria-label="刷新验证码">
                  <canvas ref="captchaCanvasRef" width="132" height="48"></canvas>
                </button>
              </div>
              <div class="captcha-tip">
                <span>点击右侧字符可刷新</span>
                <span v-if="cooldownSeconds > 0" class="cooldown-text">{{ cooldownSeconds }}s 后可再次提交</span>
              </div>
            </el-form-item>

            <div class="login-tools">
              <el-checkbox v-model="rememberUsername">记住用户名</el-checkbox>
              <span class="attempt-text">失败次数：{{ failedAttempts }}</span>
            </div>

            <el-form-item class="mb-0">
              <el-button
                class="login-btn"
                size="large"
                type="primary"
                :loading="submitting"
                :disabled="cooldownSeconds > 0"
                @click="handleLogin"
              >
                {{ cooldownSeconds > 0 ? `请等待 ${cooldownSeconds}s` : '登录系统' }}
              </el-button>
            </el-form-item>
          </el-form>

          <div class="login-extra">
            <div class="extra-item">
              <strong>统一入口</strong>
              <span>流程、组件、算法与 AI 能力集中接入</span>
            </div>
            <div class="extra-item">
              <strong>可练习可工程</strong>
              <span>适合做模块验证、接口联调与业务实验</span>
            </div>
          </div>
        </el-card>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { FormInstance, FormRules } from 'element-plus';
import * as CryptoJS from 'crypto-js';
import { User, Lock, Key } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/user';

const AES_KEY = CryptoJS.enc.Utf8.parse('438704315@qq.com');
const USERNAME_CACHE_KEY = 'login.username.cache';
const CAPTCHA_LENGTH = 4;
const LOCK_THRESHOLD = 5;
const LOCK_SECONDS = 20;

const router = useRouter();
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
  captchaInput: [{ required: true, message: '请输入字符校验', trigger: 'blur' }]
};

const cooldownSeconds = computed(() => {
  const diff = Math.ceil((cooldownUntil.value - tick.value) / 1000);
  return diff > 0 ? diff : 0;
});

const encryptPassword = (password: string) => {
  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(password), AES_KEY, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
};

const randomCode = () => {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  return Array.from({ length: CAPTCHA_LENGTH }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

const drawCaptcha = () => {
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
  gradient.addColorStop(0, '#f7eee1');
  gradient.addColorStop(1, '#d9e5f4');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 8; i += 1) {
    ctx.strokeStyle = `rgba(${80 + i * 10}, ${120 + i * 8}, ${150 + i * 5}, 0.18)`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * width, Math.random() * height);
    ctx.lineTo(Math.random() * width, Math.random() * height);
    ctx.stroke();
  }

  for (let i = 0; i < 24; i += 1) {
    ctx.fillStyle = `rgba(${120 + i}, ${90 + i}, ${160 - i}, 0.18)`;
    ctx.beginPath();
    ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.8 + 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  captchaCode.value.split('').forEach((char, index) => {
    const x = 24 + index * 27;
    const y = height / 2 + (Math.random() * 8 - 4);
    const rotate = (Math.random() * 32 - 16) * (Math.PI / 180);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotate);
    ctx.font = `${26 + Math.floor(Math.random() * 4)}px 'Trebuchet MS', 'Segoe UI', sans-serif`;
    ctx.fillStyle = ['#16324f', '#28536b', '#6b3f2b', '#0f766e'][index % 4];
    ctx.fillText(char, 0, 0);
    ctx.restore();
  });
};

const refreshCaptcha = () => {
  captchaCode.value = randomCode();
  form.captchaInput = '';
  nextTick(drawCaptcha);
};

const increaseFailure = (message?: string) => {
  failedAttempts.value += 1;
  if (failedAttempts.value >= LOCK_THRESHOLD) {
    cooldownUntil.value = Date.now() + LOCK_SECONDS * 1000;
    failedAttempts.value = 0;
    ElMessage.warning(`尝试次数过多，请 ${LOCK_SECONDS} 秒后再试`);
  } else if (message) {
    ElMessage.warning(message);
  }
};

const handleLogin = async () => {
  if (!formRef.value || cooldownSeconds.value > 0) {
    return;
  }

  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  if (form.captchaInput.trim().toUpperCase() !== captchaCode.value) {
    increaseFailure('字符校验不正确');
    refreshCaptcha();
    return;
  }

  submitting.value = true;
  const password = form.password;
  try {
    await userStore.login({
      username: form.username.trim(),
      password: encryptPassword(password)
    });

    if (rememberUsername.value) {
      localStorage.setItem(USERNAME_CACHE_KEY, form.username.trim());
    } else {
      localStorage.removeItem(USERNAME_CACHE_KEY);
    }

    failedAttempts.value = 0;
    ElMessage.success('登录成功');
    await router.push('/');
  } catch (error) {
    increaseFailure('登录失败，请检查账号或密码');
    refreshCaptcha();
  } finally {
    form.password = password;
    submitting.value = false;
  }
};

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
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(244, 182, 97, 0.18), transparent 26%),
    radial-gradient(circle at bottom right, rgba(16, 99, 118, 0.2), transparent 28%),
    linear-gradient(135deg, #f4efe6 0%, #e6edf5 48%, #dfe9ea 100%);
}

.login-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.bg-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(10px);
  opacity: 0.75;
}

.orb-one {
  top: -140px;
  left: -80px;
  width: 360px;
  height: 360px;
  background: radial-gradient(circle, rgba(237, 161, 90, 0.42) 0%, rgba(237, 161, 90, 0) 72%);
}

.orb-two {
  right: -120px;
  top: 10%;
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, rgba(73, 137, 165, 0.34) 0%, rgba(73, 137, 165, 0) 72%);
}

.orb-three {
  left: 28%;
  bottom: -180px;
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, rgba(47, 108, 98, 0.22) 0%, rgba(47, 108, 98, 0) 74%);
}

.bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(25, 53, 79, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(25, 53, 79, 0.05) 1px, transparent 1px);
  background-size: 34px 34px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent 92%);
}

.login-shell {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(380px, 460px);
  align-items: center;
  gap: 40px;
  padding: 40px 56px;
}

.brand-panel {
  padding-right: 20px;
  color: #17324d;
}

.brand-top {
  display: flex;
  align-items: center;
  gap: 18px;
}

.brand-mark {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  border-radius: 22px;
  background: linear-gradient(145deg, #153a5a, #2d6a7b);
  color: #f3efe8;
  font-size: 34px;
  font-weight: 800;
  box-shadow: 0 18px 45px rgba(24, 58, 88, 0.28);
}

.brand-kicker {
  margin: 0 0 6px;
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #6f7f91;
}

.brand-top h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #18314b;
}

.brand-summary {
  max-width: 720px;
  margin: 26px 0 0;
  font-size: 17px;
  line-height: 1.9;
  color: #43596f;
}

.brand-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.brand-tags span {
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid rgba(24, 49, 75, 0.12);
  background: rgba(255, 255, 255, 0.48);
  color: #1d3b58;
  font-size: 13px;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.brand-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: 34px;
}

.brand-card {
  min-height: 144px;
  padding: 22px 20px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.52);
  border: 1px solid rgba(24, 49, 75, 0.08);
  box-shadow: 0 18px 45px rgba(36, 58, 82, 0.08);
  backdrop-filter: blur(16px);
}

.brand-card strong {
  display: block;
  margin-bottom: 10px;
  font-size: 18px;
  color: #17324d;
}

.brand-card p {
  margin: 0;
  color: #5b6d7e;
  line-height: 1.75;
}

.brand-footer {
  display: flex;
  gap: 28px;
  margin-top: 32px;
}

.footer-stat span {
  display: block;
  margin-bottom: 8px;
  color: #738395;
  font-size: 13px;
}

.footer-stat strong {
  color: #17324d;
  font-size: 20px;
}

.login-panel {
  display: flex;
  justify-content: center;
}

.login-card {
  width: 100%;
  border: 1px solid rgba(21, 49, 73, 0.08);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(18px);
  box-shadow: 0 28px 80px rgba(31, 49, 72, 0.14);
}

.login-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.login-overline {
  margin: 0 0 8px;
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #7f8d9f;
}

.login-header h2 {
  margin: 0;
  color: #17324d;
  font-size: 32px;
}

.login-header span {
  display: inline-block;
  margin-top: 8px;
  color: #6f8091;
  font-size: 14px;
}

.security-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 999px;
  background: #eef6f4;
  color: #1f625c;
  font-size: 13px;
  font-weight: 600;
}

.security-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #19a67d;
  box-shadow: 0 0 0 5px rgba(25, 166, 125, 0.12);
}

.login-form {
  margin-top: 6px;
}

.captcha-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px;
  gap: 12px;
  width: 100%;
}

.captcha-box {
  padding: 0;
  border: 1px solid rgba(19, 50, 77, 0.12);
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  background: #f9fafb;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.captcha-box:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(32, 57, 83, 0.12);
}

.captcha-box canvas {
  display: block;
  width: 100%;
  height: 48px;
}

.captcha-tip {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  color: #718293;
  font-size: 12px;
}

.cooldown-text {
  color: #ad5d1f;
  font-weight: 600;
}

.login-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 6px 0 20px;
}

.attempt-text {
  color: #7a8998;
  font-size: 13px;
}

.login-btn {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #17395c 0%, #2f7077 100%);
  box-shadow: 0 16px 32px rgba(24, 57, 92, 0.2);
}

.login-extra {
  display: grid;
  gap: 12px;
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid rgba(20, 49, 75, 0.08);
}

.extra-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: #567084;
  font-size: 13px;
}

.extra-item strong {
  color: #17324d;
  font-size: 14px;
}

:deep(.el-card__body) {
  padding: 28px;
}

:deep(.el-input__wrapper),
:deep(.el-textarea__inner) {
  border-radius: 14px;
}

@media (max-width: 1180px) {
  .login-shell {
    grid-template-columns: 1fr;
    padding: 28px 20px;
  }

  .brand-panel {
    padding-right: 0;
  }

  .brand-cards {
    grid-template-columns: 1fr;
  }

  .brand-footer {
    flex-direction: column;
    gap: 16px;
  }

  .login-panel {
    justify-content: stretch;
  }
}

@media (max-width: 640px) {
  .brand-top h1 {
    font-size: 30px;
  }

  .brand-summary {
    font-size: 15px;
  }

  .captcha-row {
    grid-template-columns: 1fr;
  }

  .login-header {
    flex-direction: column;
  }

  .extra-item {
    flex-direction: column;
    align-items: flex-start;
  }

  :deep(.el-card__body) {
    padding: 22px 18px;
  }
}
</style>
