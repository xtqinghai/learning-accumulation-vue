import request from "@/utils/request";
import type { SysMenu } from '@/types/auth';

export interface MenuFormData {
  id?: number;
  parentId: number;
  name: string;
  type: 0 | 1 | 2 | 3;
  path?: string;
  component?: string;
  icon?: string;
  sort: number;
  status: number;
}

export function getMenuTree() {
  return request.get<never, SysMenu[]>("/sys/menu/tree");
}

export function getMenuList() {
  return request.get<never, SysMenu[]>("/sys/menu/list");
}

export function getMenu(id: number) {
  return request.get<never, MenuFormData>(`/sys/menu/${id}`);
}

export function addMenu(data: MenuFormData) {
  return request.post<MenuFormData, boolean>("/sys/menu", data);
}

export function updateMenu(data: MenuFormData) {
  return request.put<MenuFormData, boolean>("/sys/menu", data);
}

export function deleteMenu(id: number) {
  return request.delete<never, boolean>(`/sys/menu/${id}`);
}
