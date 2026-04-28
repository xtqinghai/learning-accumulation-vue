import request from '@/utils/request';
export const loginApi = (payload) => request.post('/auth/login', payload);
export const meApi = () => request.get('/auth/me');
export const menusApi = () => request.get('/auth/menus');
