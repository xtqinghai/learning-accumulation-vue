import type { AxiosRequestConfig } from 'axios';
import service from './core';

type RequestInstance = {
  <T = any, R = T>(config: AxiosRequestConfig<T>): Promise<R>;
  request<T = any, R = T>(config: AxiosRequestConfig<T>): Promise<R>;
  get<T = any, R = T>(url: string, config?: AxiosRequestConfig<T>): Promise<R>;
  delete<T = any, R = T>(url: string, config?: AxiosRequestConfig<T>): Promise<R>;
  post<T = any, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>): Promise<R>;
  put<T = any, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>): Promise<R>;
  patch<T = any, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>): Promise<R>;
  raw: typeof service;
};

const request = ((config: AxiosRequestConfig) => service.request(config)) as RequestInstance;

request.request = <T = any, R = T>(config: AxiosRequestConfig<T>) => service.request<any, R>(config);
request.get = <T = any, R = T>(url: string, config?: AxiosRequestConfig<T>) => service.get<any, R>(url, config);
request.delete = <T = any, R = T>(url: string, config?: AxiosRequestConfig<T>) =>
  service.delete<any, R>(url, config);
request.post = <T = any, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>) =>
  service.post<any, R>(url, data, config);
request.put = <T = any, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>) =>
  service.put<any, R>(url, data, config);
request.patch = <T = any, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>) =>
  service.patch<any, R>(url, data, config);
request.raw = service;

export default request;
export { service };
export * from './types';
export * from './json';
export * from './download';
export * from './upload';
export * from './raw';
