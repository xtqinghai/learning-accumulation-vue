import request from '@/utils/request';
import { toDataResult, toTableResult } from '@/api/workflow/helper';
function normalizeUser(user) {
    return {
        userId: user?.userId ?? user?.id,
        userName: user?.userName ?? user?.username ?? '',
        nickName: user?.nickName ?? user?.nickname ?? user?.userName ?? user?.username ?? '',
        deptName: user?.deptName,
        phonenumber: user?.phonenumber ?? user?.mobile,
        status: user?.status,
        email: user?.email
    };
}
export const pageByTaskWait = (query) => {
    return request({
        url: '/workflow/task/pageByTaskWait',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const pageByTaskFinish = (query) => {
    return request({
        url: '/workflow/task/pageByTaskFinish',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const pageByTaskCopy = (query) => {
    return request({
        url: '/workflow/task/pageByTaskCopy',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const pageByAllTaskWait = (query) => {
    return request({
        url: '/workflow/task/pageByAllTaskWait',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const pageByAllTaskFinish = (query) => {
    return request({
        url: '/workflow/task/pageByAllTaskFinish',
        method: 'get',
        params: query
    }).then((data) => toTableResult(data));
};
export const startWorkFlow = (data) => {
    return request({
        url: '/workflow/task/startWorkFlow',
        method: 'post',
        data
    }).then((result) => toDataResult(result));
};
export const completeTask = (data) => {
    return request({
        url: '/workflow/task/completeTask',
        method: 'post',
        data
    });
};
export const backProcess = (data) => {
    return request({
        url: '/workflow/task/backProcess',
        method: 'post',
        data
    });
};
export const getTask = (taskId) => {
    return request({
        url: '/workflow/task/getTask/' + taskId,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const updateAssignee = (taskIdList, userId) => {
    return request({
        url: `/workflow/task/updateAssignee/${userId}`,
        method: 'put',
        data: taskIdList
    });
};
export const terminationTask = (data) => {
    return request({
        url: '/workflow/task/terminationTask',
        method: 'post',
        data
    });
};
export const getBackTaskNode = (taskId, nodeCode) => {
    return request({
        url: `/workflow/task/getBackTaskNode/${taskId}/${nodeCode}`,
        method: 'get'
    }).then((data) => toDataResult(data));
};
export const taskOperation = (data, operation) => {
    return request({
        url: `/workflow/task/taskOperation/${operation}`,
        method: 'post',
        data
    });
};
export const currentTaskAllUser = (taskId) => {
    return request({
        url: `/workflow/task/currentTaskAllUser/${taskId}`,
        method: 'get'
    }).then((data) => toDataResult((Array.isArray(data) ? data : []).map(normalizeUser)));
};
export const getNextNodeList = (data) => {
    return request({
        url: '/workflow/task/getNextNodeList',
        method: 'post',
        data
    }).then((result) => toDataResult(result));
};
export const urgeTask = (data) => {
    return request({
        url: '/workflow/task/urgeTask',
        method: 'post',
        data
    });
};
