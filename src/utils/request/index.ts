import type { AxiosRequestConfig } from 'axios';
import service from './core';

type RequestInstance = {
  <T = unknown, R = T>(config: AxiosRequestConfig<T>): Promise<R>;
  request<T = unknown, R = T>(config: AxiosRequestConfig<T>): Promise<R>;
  get<T = unknown, R = T>(url: string, config?: AxiosRequestConfig<T>): Promise<R>;
  delete<T = unknown, R = T>(url: string, config?: AxiosRequestConfig<T>): Promise<R>;
  post<T = unknown, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>): Promise<R>;
  put<T = unknown, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>): Promise<R>;
  patch<T = unknown, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>): Promise<R>;
  raw: typeof service;
};

const request = ((config: AxiosRequestConfig) => service.request(config)) as RequestInstance;

request.request = <T = unknown, R = T>(config: AxiosRequestConfig<T>) => service.request<unknown, R>(config);
request.get = <T = unknown, R = T>(url: string, config?: AxiosRequestConfig<T>) => service.get<unknown, R>(url, config);
request.delete = <T = unknown, R = T>(url: string, config?: AxiosRequestConfig<T>) =>
  service.delete<unknown, R>(url, config);
request.post = <T = unknown, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>) =>
  service.post<unknown, R>(url, data, config);
request.put = <T = unknown, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>) =>
  service.put<unknown, R>(url, data, config);
request.patch = <T = unknown, R = T>(url: string, data?: T, config?: AxiosRequestConfig<T>) =>
  service.patch<unknown, R>(url, data, config);
request.raw = service;

export default request;
export { service };
export * from './types';
export * from './json';
export * from './download';
export * from './upload';
export * from './raw';
