import service from './core';

export function get<T>(url: string, params?: any) {
  return service.get<any, T>(url, { params });
}

export function post<T>(url: string, data?: any) {
  return service.post<any, T>(url, data);
}

export function put<T>(url: string, data?: any) {
  return service.put<any, T>(url, data);
}

export function del<T>(url: string, params?: any) {
  return service.delete<any, T>(url, { params });
}
