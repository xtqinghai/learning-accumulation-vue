import service from './core';

export function rawRequest<T>(config: any) {
  return service.request<any, T>({
    ...config,
    transformResponse: r => r
  });
}
