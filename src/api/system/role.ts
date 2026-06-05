import request from '@/utils/request';

export interface Role {
  id?: number;
  name: string;
  code: string;
  sort: number;
  status: number;
}

export interface RolePageRecord {
  id: number;
  name: string;
  code?: string;
  sort?: number;
  status?: number;
}

export interface RolePageParams {
  pageNum?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  status?: number;
}

export function getRolePage(params: RolePageParams) {
  return request.get<never, PageResult<RolePageRecord[]>>('/sys/role/page', { params });
}

export function getRoleList() {
  return request.get<never, Role[]>('/sys/role/list');
}

export function addRole(data: Role) {
  return request.post<Role, boolean>('/sys/role', data);
}

export function updateRole(data: Role) {
  return request.put<Role, boolean>('/sys/role', data);
}

export function deleteRole(id: number) {
  return request.delete<never, boolean>(`/sys/role/${id}`);
}

export function getRoleMenuIds(roleId: number) {
  return request.get<never, number[]>(`/sys/role/${roleId}/menus`);
}

export function saveRoleMenus(roleId: number, menuIds: number[]) {
  return request.post<number[], boolean>(`/sys/role/${roleId}/menus`, menuIds, {
    headers: { 'Content-Type': 'application/json' }
  });
}
