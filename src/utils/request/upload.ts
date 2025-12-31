import service from './core';

export function upload<T>(url: string, form: FormData) {
  return service.post<any, T>(url, form);
}

// 分片上传专用
export function uploadChunk<T>(url: string, form: FormData) {
  return service.post<any, T>(url, form);
}
