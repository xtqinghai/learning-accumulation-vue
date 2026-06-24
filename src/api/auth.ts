import request from '@/utils/request';
import type { AuthUser, SysMenu } from '@/types/auth';

export interface LoginResp {
  token: string;
  expiresInSeconds: number;
  activeTimeoutSeconds: number;
  user: AuthUser;
  menus: SysMenu[];
}

export interface LoginMe {
  user: AuthUser;
  permissions: string[];
  menus: SysMenu[];
  activeTimeoutSeconds: number;
}


export const loginApi = (payload: { username: string; password: string }) =>
  request.post<typeof payload, LoginResp>('/auth/login', payload);

export const meApi = () => request.get<never, LoginMe>('/auth/me');

export const menusApi = () => request.get<never, SysMenu[]>('/auth/menus');
