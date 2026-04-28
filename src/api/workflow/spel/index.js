import request from '@/utils/request';
import { toDataResult, toTableResult } from '@/api/workflow/helper';
export const listSpel = (query) => {
    return request({
        url: '/workflow/spel/list',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const getSpel = (id) => {
    return request({
        url: '/workflow/spel/' + id,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const addSpel = (data) => {
    return request({
        url: '/workflow/spel',
        method: 'post',
        data
    });
};
export const updateSpel = (data) => {
    return request({
        url: '/workflow/spel',
        method: 'put',
        data
    });
};
export const delSpel = (id) => {
    return request({
        url: '/workflow/spel/' + id,
        method: 'delete'
    });
};
