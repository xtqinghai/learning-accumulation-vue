import request from '@/utils/request';
import type { ChangePasswordPayload, UserQuery, UserRecord } from '@/api/system/user/types';

export function listUser(params: UserQuery) {
  return request.get<never, PageResult<UserRecord[]>>('/sys/user/page', { params });
}

export function getUser(id: number) {
  return request.get<never, UserRecord>(`/sys/user/${id}`);
}

export function addUser(data: UserRecord) {
  return request.post<UserRecord, boolean>('/sys/user', data);
}

export function updateUser(data: UserRecord) {
  return request.put<UserRecord, boolean>('/sys/user', data);
}

export function deleteUser(id: number) {
  return request.delete<never, boolean>(`/sys/user/${id}`);
}

export function resetPwd(id: number) {
  return request.put<never, boolean>(`/sys/user/resetPwd/${id}`);
}

export function changePassword(data: ChangePasswordPayload) {
  return request.put<ChangePasswordPayload, boolean>('/sys/user/password', data);
}
