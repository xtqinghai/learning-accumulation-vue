import request from '@/utils/request';
export const getUserMenu = () => {
    return request.get('/auth/menus');
};
