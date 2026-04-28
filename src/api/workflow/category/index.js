import request from '@/utils/request';
import { toDataResult } from '@/api/workflow/helper';
export const listCategory = (query) => {
    return request({
        url: '/workflow/category/list',
        method: 'get',
        params: query
    });
};
export const getCategory = (categoryId) => {
    return request({
        url: '/workflow/category/' + categoryId,
        method: 'get'
    });
};
export const addCategory = (data) => {
    return request({
        url: '/workflow/category',
        method: 'post',
        data
    });
};
export const updateCategory = (data) => {
    return request({
        url: '/workflow/category',
        method: 'put',
        data
    });
};
export const delCategory = (categoryId) => {
    return request({
        url: '/workflow/category/' + categoryId,
        method: 'delete'
    });
};
export const categoryTree = (query) => {
    return request({
        url: '/workflow/category/categoryTree',
        method: 'get',
        params: query
    }).then((data) => toDataResult(data));
};
