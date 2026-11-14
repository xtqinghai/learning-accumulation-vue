import axios from 'axios';
import { ElMessage } from 'element-plus';
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import router from '@/router';
import { useUserStore } from '@/store/user';
import { isSessionExpired } from '@/utils/session';

let handlingUnauthorized = false;

function redirectToLogin(message = '登录状态已过期，请重新登录') {
  if (handlingUnauthorized) {
    return;
  }

  handlingUnauthorized = true;
  const userStore = useUserStore();
  const redirect = router.currentRoute.value.fullPath;

  userStore.logout(false);
  ElMessage.warning(message);
  void router.replace({
    path: '/login',
    query: redirect && redirect !== '/login' ? { redirect } : undefined
  });

  window.setTimeout(() => {
    handlingUnauthorized = false;
  }, 300);
}

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 50000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
});

service.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (isSessionExpired()) {
    redirectToLogin();
    return Promise.reject(new Error('SESSION_EXPIRED'));
  }

  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  }
  return config;
});

service.interceptors.response.use(
  (response: AxiosResponse<any>) => {
    if (response.config.responseType === 'blob' || response.config.responseType === 'arraybuffer') {
      return response;
    }

    const payload: any = response.data;
    if (!payload || payload === '') {
      return null;
    }

    if (payload.code === 200) {
      return payload.data;
    }

    if (payload.code === 401) {
      redirectToLogin(payload.message || '登录状态已过期，请重新登录');
      return Promise.reject(payload);
    }

    ElMessage.error(payload.message || '系统异常');
    return Promise.reject(payload);
  },
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      redirectToLogin(error.response?.data?.message || '登录状态已过期，请重新登录');
    } else if (!axios.isCancel(error)) {
      const message =
        error?.response?.data?.message ||
        (error?.code === 'ECONNABORTED' ? '请求超时，请稍后重试' : '请求失败，请稍后重试');
      ElMessage.error(message);
    }
    return Promise.reject(error);
  }
);

export default service;
