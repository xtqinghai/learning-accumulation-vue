import service from './core';

export function upload<T>(
  url: string,
  file: File,
  data?: Record<string, any>
) {
  const form = new FormData();
  form.append('file', file);

  if (data) {
    Object.keys(data).forEach(k => form.append(k, data[k]));
  }

  return service.post<any, T>(url, form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
}
