import axios from 'axios';
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import type { R } from './types';

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 50000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
});

/** 请求拦截 */
service.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // FormData 时让浏览器自动处理 Content-Type
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  }
  return config;
});

/** 响应拦截 */
service.interceptors.response.use(
  (response: AxiosResponse<R>) => {
    // 二进制直接放行
    // 二进制直接放行
    if (
      response.config.responseType === 'blob' ||
      response.config.responseType === 'arraybuffer'
    ) {
      return response;
    }

    const payload = response.data;

    // ✅ 处理空响应（如 204 No Content 或空 body）
    if (!payload || payload === '') {
      return null;
    }

    if (payload.code === 200) {
      return payload.data;
    }

    ElMessage.error(payload.message || '系统异常');
    return Promise.reject(payload);
  },
  (error) => Promise.reject(error)
);

export default service;
