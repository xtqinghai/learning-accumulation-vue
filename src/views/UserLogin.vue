<template>
  <div class="login-container">
    <el-splitter>
      <el-splitter-panel size="60%">
        <el-switch
          v-model="showPtoto"
          class="ml-2"
          width="120"
          inline-prompt
          active-text="显示图集"
          inactive-text="不显示图集"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
        />
          <el-card class="photo-card">
            <el-carousel :interval="4000" type="card" height="650px" v-show="showPtoto">
              <el-carousel-item>
                <el-image src="/img/login-carousel/1.png" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/2.jpg" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/3.jpg" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/4.jpg" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/5.jpeg" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/6.jpg" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/7.png" alt=""></el-image>
              </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/8.jpeg" alt=""></el-image>
              </el-carousel-item>
            <el-carousel-item>
              <el-image src="/img/login-carousel/9.jpeg" alt=""></el-image>
            </el-carousel-item>
              <el-carousel-item>
                <el-image src="/img/login-carousel/10.jpg" alt=""></el-image>
              </el-carousel-item>
            </el-carousel>
          </el-card>
      </el-splitter-panel>
      <el-splitter-panel :min="400">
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
      </el-splitter-panel>
    </el-splitter>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/user';
import CryptoJS from 'crypto-js';

// 固定密钥（生产环境建议后端接口动态返回，避免硬编码）
const AES_KEY = CryptoJS.enc.Utf8.parse('438704315@qq.com');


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

const showPtoto = ref(false);

/**
 * AES加密（ECB模式，适配后端解密）
 * @param {string} password 明文密码
 * @returns {string} 加密后的Base64字符串
 */
const encryptPassword = (password) => {
  // 加密：明文 → AES-ECB → Base64字符串
  const encrypted = CryptoJS.AES.encrypt(
    CryptoJS.enc.Utf8.parse(password),
    AES_KEY,
    { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 }
  );
  return encrypted.toString(); // 直接返回Base64加密串
};

const formRef = ref();

const handleLogin = () => {
  formRef.value.validate(async (valid: boolean) => {
    if (!valid) return;

    // await loginApi(form);
    // 使用 userStore.login() 方法处理登录
    form.password = encryptPassword(form.password);
    await userStore.login(form); // ✅ 调用 login 方法
    ElMessage.success('登录成功');
    await router.push('/');
  });
};
</script>

<style>
.photo-card{
  margin-top: 10vh;
  margin-left: 5vh;
  margin-right: 5vh;
}

.login-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-card {
  margin-top: 40vh;
  margin-left: 20vh;
  width: 350px;
}
.login-btn {
  width: 100%;
}

//
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 600px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
