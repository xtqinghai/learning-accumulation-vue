import request from "@/utils/request";

export interface UserQuery {
  username?: string;
  phone?: string;
  page: number;
  size: number;
}

export interface SysUser {
  id?: number;
  username: string;
  nickname: string;
  phone: string;
  deptId?: number;
  status: number;
}

export function listUser(params: UserQuery) {
  return request.get("/sys/user/page", { params });
}

// 查询详情
export function getUser(id: string) {
  return request.get(`/system/user/${id}`)
}

export function addUser(data: SysUser) {
  return request.post("/sys/user", data);
}

export function updateUser(data: SysUser) {
  return request.put("/sys/user", data);
}

export function deleteUser(id: number) {
  return request.delete(`/sys/user/${id}`);
}

export function resetPwd(id: number) {
  return request.put(`/sys/user/resetPwd/${id}`);
}
