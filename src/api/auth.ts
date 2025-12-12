import request from '@/utils/request';
// import { SysMenu, SysUser } from '@/types/auth';
export interface SysUser {
  id: number;
  username: string;
  nickname?: string;
  deptId?: number;
  // ...
}

export interface SysMenu {
  id: number;
  parentId?: number;
  name: string;
  path: string;
  component?: string;
  permission?: string;
  type?: number; // 0 dir 1 menu 2 button
  children?: SysMenu[];
}
export interface LoginResp {
  token: string;
  user: SysUser;
  menus: SysMenu[];
}

export interface LoginMe {
  user: SysUser;
  menus: SysMenu[];
}


export const loginApi = (payload: { username: string; password: string }) =>
  request.post('/auth/login', payload);

export const meApi = () => request.get('/auth/me');

export const menusApi = () => request.get('/auth/menus');
