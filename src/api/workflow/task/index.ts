import request from '@/utils/request';
import { TaskQuery, FlowTaskVO, TaskOperationBo } from '@/api/workflow/task/types';
import { toDataResult, toTableResult, type WorkflowTableResult } from '@/api/workflow/helper';
import type { UserVO } from '@/api/system/user/types';

function normalizeUser(user: any): UserVO {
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

export const pageByTaskWait = (query: TaskQuery): Promise<WorkflowTableResult<FlowTaskVO>> => {
  return request<never, unknown>({
    url: '/workflow/task/pageByTaskWait',
    method: 'get',
    params: query
  }).then((data) => toTableResult<FlowTaskVO>(data));
};

/**
 * 查询已办列表
 * @param query
 * @returns {*}
 */
export const pageByTaskFinish = (query: TaskQuery): Promise<WorkflowTableResult<FlowTaskVO>> => {
  return request({
    url: '/workflow/task/pageByTaskFinish',
    method: 'get',
    params: query
  }).then((data) => toTableResult<FlowTaskVO>(data));
};

/**
 * 查询当前用户的抄送列表
 * @param query
 * @returns {*}
 */
export const pageByTaskCopy = (query: TaskQuery): Promise<WorkflowTableResult<FlowTaskVO>> => {
  return request({
    url: '/workflow/task/pageByTaskCopy',
    method: 'get',
    params: query
  }).then((data) => toTableResult<FlowTaskVO>(data));
};

/**
 * 当前租户所有待办任务
 * @param query
 * @returns {*}
 */
export const pageByAllTaskWait = (query: TaskQuery): Promise<WorkflowTableResult<FlowTaskVO>> => {
  return request({
    url: '/workflow/task/pageByAllTaskWait',
    method: 'get',
    params: query
  }).then((data) => toTableResult<FlowTaskVO>(data));
};

/**
 * 当前租户所有已办任务
 * @param query
 * @returns {*}
 */
export const pageByAllTaskFinish = (query: TaskQuery): Promise<WorkflowTableResult<FlowTaskVO>> => {
  return request({
    url: '/workflow/task/pageByAllTaskFinish',
    method: 'get',
    params: query
  }).then((data) => toTableResult<FlowTaskVO>(data));
};

/**
 * 启动流程
 * @param data
 * @returns {*}
 */
export const startWorkFlow = (data: object): any => {
  return request({
    url: '/workflow/task/startWorkFlow',
    method: 'post',
    data
  }).then((result) => toDataResult(result));
};

/**
 * 办理流程
 * @param data
 * @returns {*}
 */
export const completeTask = (data: object) => {
  return request({
    url: '/workflow/task/completeTask',
    method: 'post',
    data
  });
};

/**
 * 任务驳回
 * @param data
 * @returns {*}
 */
export const backProcess = (data: any): any => {
  return request({
    url: '/workflow/task/backProcess',
    method: 'post',
    data
  });
};

/**
 * 获取当前任务
 * @param taskId
 * @returns
 */
export const getTask = (taskId: string) => {
  return request<never, FlowTaskVO>({
    url: '/workflow/task/getTask/' + taskId,
    method: 'get'
  }).then((data) => toDataResult<FlowTaskVO>(data));
};

/**
 * 修改任务办理人
 * @param taskIdList
 * @param userId
 * @returns
 */
export const updateAssignee = (taskIdList: Array<string>, userId: string) => {
  return request({
    url: `/workflow/task/updateAssignee/${userId}`,
    method: 'put',
    data: taskIdList
  });
};

/**
 * 终止任务
 * @returns
 */
export const terminationTask = (data: any) => {
  return request({
    url: '/workflow/task/terminationTask',
    method: 'post',
    data
  });
};

/**
 * 获取可驳回得任务节点
 * @returns
 */
export const getBackTaskNode = (taskId: string | number, nodeCode: string) => {
  return request({
    url: `/workflow/task/getBackTaskNode/${taskId}/${nodeCode}`,
    method: 'get'
  }).then((data) => toDataResult(data));
};

/**
 * 任务操作 操作类型，委派 delegateTask、转办 transferTask、加签 addSignature、减签 reductionSignature
 * @returns
 */
export const taskOperation = (data: TaskOperationBo, operation: string) => {
  return request({
    url: `/workflow/task/taskOperation/${operation}`,
    method: 'post',
    data
  });
};

/**
 * 获取当前任务办理人
 * @param taskId 任务id
 * @returns
 */
export const currentTaskAllUser = (taskId: string | number) => {
  return request({
    url: `/workflow/task/currentTaskAllUser/${taskId}`,
    method: 'get'
  }).then((data: any[]) => toDataResult((Array.isArray(data) ? data : []).map(normalizeUser)));
};

/**
 * 获取下一节点写
 * @param data参数
 * @returns
 */
export const getNextNodeList = (data: any): any => {
  return request({
    url: '/workflow/task/getNextNodeList',
    method: 'post',
    data
  }).then((result) => toDataResult(result));
};

/**
 * 催办任务
 * @param data参数
 * @returns
 */
export const urgeTask = (data: any): any => {
  return request({
    url: '/workflow/task/urgeTask',
    method: 'post',
    data
  });
};
