import request from '@/utils/request';
import { toDataResult, toTableResult } from '@/api/workflow/helper';
export const listLeave = (query) => {
    return request({
        url: '/workflow/leave/list',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const getLeave = (id) => {
    return request({
        url: '/workflow/leave/' + id,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const addLeave = (data) => {
    return request({
        url: '/workflow/leave',
        method: 'post',
        data
    }).then((result) => toDataResult(result));
};
export const submitAndFlowStart = (data) => {
    return request({
        url: '/workflow/leave/submitAndFlowStart',
        method: 'post',
        data
    }).then((result) => toDataResult(result));
};
export const updateLeave = (data) => {
    return request({
        url: '/workflow/leave',
        method: 'put',
        data
    }).then((result) => toDataResult(result));
};
export const delLeave = (id) => {
    return request({
        url: '/workflow/leave/' + id,
        method: 'delete'
    });
};
