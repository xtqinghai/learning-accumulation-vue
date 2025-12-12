import axios from 'axios';
import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';

export interface R<T = unknown> {
  code: number;
  message: string;
  data: T;
}

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:8080/api',
  timeout: 50000,
  headers: { "Content-Type": "application/json;charset=utf-8" },
});

// 请求拦截器
service.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<R>) => {
    // 如果响应是二进制数据，则直接返回response对象（用于文件下载、Excel导出、图片显示等）
    if (response.config.responseType === "blob" || response.config.responseType === "arraybuffer") {
      return response;
    }
    const payload = response.data;
    if (payload.code === 200) {
      return payload.data; // 仅返回 R<T>
    }
    // 业务错误
    ElMessage.error(payload.message || "系统出错");
    return Promise.reject(new Error(payload.message || 'Request Error'));
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default service;
