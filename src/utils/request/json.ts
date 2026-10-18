import service from './core';

export function get<T>(url: string, params?: Record<string, unknown>) {
  return service.get<unknown, T>(url, { params });
}

export function post<T>(url: string, data?: unknown) {
  return service.post<unknown, T, unknown>(url, data);
}

export function put<T>(url: string, data?: unknown) {
  return service.put<unknown, T, unknown>(url, data);
}

export function del<T>(url: string, params?: Record<string, unknown>) {
  return service.delete<unknown, T>(url, { params });
}
