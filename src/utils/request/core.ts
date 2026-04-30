import axios from 'axios';
import { ElMessage } from 'element-plus';
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import type { R } from './types';

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 50000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
});

service.interceptors.request.use((config: InternalAxiosRequestConfig) => {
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

    ElMessage.error(payload.message || '系统异常');
    return Promise.reject(payload);
  },
  (error) => Promise.reject(error)
);

export default service;
