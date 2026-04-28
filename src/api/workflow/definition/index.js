import request from '@/utils/request';
import { toDataResult, toTableResult } from '@/api/workflow/helper';
export const listDefinition = (query) => {
    return request({
        url: '/workflow/definition/list',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const unPublishList = (query) => {
    return request({
        url: '/workflow/definition/unPublishList',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const definitionXml = (definitionId) => {
    return request({
        url: `/workflow/definition/definitionXml/${definitionId}`,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const deleteDefinition = (id) => {
    return request({
        url: `/workflow/definition/${id}`,
        method: 'delete'
    });
};
export const active = (definitionId, activityStatus) => {
    return request({
        url: `/workflow/definition/active/${definitionId}`,
        method: 'put',
        params: {
            active: activityStatus
        }
    });
};
export function importDef(data) {
    return request({
        url: '/workflow/definition/importDef',
        method: 'post',
        data,
        headers: {
            repeatSubmit: false
        }
    });
}
export const publish = (id) => {
    return request({
        url: `/workflow/definition/publish/${id}`,
        method: 'put'
    });
};
export const unPublish = (id) => {
    return request({
        url: `/workflow/definition/unPublish/${id}`,
        method: 'put'
    });
};
export const xmlString = (id) => {
    return request({
        url: `/workflow/definition/xmlString/${id}`,
        method: 'get'
    });
};
export const add = (data) => {
    return request({
        url: '/workflow/definition',
        method: 'post',
        data
    });
};
export const edit = (data) => {
    return request({
        url: '/workflow/definition',
        method: 'put',
        data
    });
};
export const getInfo = (id) => {
    return request({
        url: `/workflow/definition/${id}`,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const copy = (id) => {
    return request({
        url: `/workflow/definition/copy/${id}`,
        method: 'post'
    }).then((data) => toDataResult(data));
};
