import request from "@/utils/request";

export interface Role {
  id?: number;
  name: string;
  code: string;
  sort: number;
  status: number;
}
// 添加分页查询参数接口
export interface RolePageParams {
  pageNum?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  status?: number;
  // 可以根据实际API需求添加其他查询参数
}
export function getRolePage(params: RolePageParams) {
  return request.get("/sys/role/page", { params });
}

export function getRoleList() {
  return request.get("/sys/role/list");
}

export function addRole(data: Role) {
  return request.post("/sys/role", data);
}

export function updateRole(data: Role) {
  return request.put("/sys/role", data);
}

export function deleteRole(id: number) {
  return request.delete(`/sys/role/${id}`);
}

// 获取角色绑定的菜单 ID 列表
export function getRoleMenuIds(roleId: number) {
  return request.get(`/sys/role/${roleId}/menus`);
}

// 保存角色菜单
export function saveRoleMenus(roleId: number, menuIds: number[]) {
  return request.post(`/sys/role/${roleId}/menus`, menuIds, {
    headers: { 'Content-Type': 'application/json' }}
  );
}
