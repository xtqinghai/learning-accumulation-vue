import service from './core';

export function upload<T>(url: string, form: FormData) {
  return service.post<unknown, T, FormData>(url, form);
}

// 分片上传专用
export function uploadChunk<T>(url: string, form: FormData) {
  return service.post<unknown, T, FormData>(url, form);
}
