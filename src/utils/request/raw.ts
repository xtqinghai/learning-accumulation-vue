import service from './core';
import type { AxiosRequestConfig } from 'axios';

export function rawRequest<T>(config: AxiosRequestConfig) {
  return service.request<unknown, T>({
    ...config,
    transformResponse: r => r
  });
}
