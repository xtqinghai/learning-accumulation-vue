import request from '@/utils/request';
import type { SysMenu } from '@/types/auth';

export const getUserMenu = () => {
  return request.get<never, SysMenu[]>('/auth/menus');
};
