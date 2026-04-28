import request from '@/utils/request';
import { toDataResult, toTableResult } from '@/api/workflow/helper';
export const pageByRunning = (query) => {
    return request({
        url: '/workflow/instance/pageByRunning',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const pageByFinish = (query) => {
    return request({
        url: '/workflow/instance/pageByFinish',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const flowHisTaskList = (businessId) => {
    return request({
        url: `/workflow/instance/flowHisTaskList/${businessId}` + '?t' + Math.random(),
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const pageByCurrent = (query) => {
    return request({
        url: '/workflow/instance/pageByCurrent',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const cancelProcessApply = (data) => {
    return request({
        url: '/workflow/instance/cancelProcessApply',
        method: 'put',
        data
    });
};
export const instanceVariable = (instanceId) => {
    return request({
        url: `/workflow/instance/instanceVariable/${instanceId}`,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const deleteByInstanceIds = (instanceIds) => {
    return request({
        url: `/workflow/instance/deleteByInstanceIds/${instanceIds}`,
        method: 'delete'
    });
};
export const deleteHisByInstanceIds = (instanceIds) => {
    return request({
        url: `/workflow/instance/deleteHisByInstanceIds/${instanceIds}`,
        method: 'delete'
    });
};
export const invalid = (data) => {
    return request({
        url: '/workflow/instance/invalid',
        method: 'post',
        data
    });
};
export const updateVariable = (data) => {
    return request({
        url: '/workflow/instance/updateVariable',
        method: 'put',
        data
    });
};
