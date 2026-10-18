import request from '@/utils/request';
import { LeaveVO, LeaveQuery, LeaveForm } from '@/api/workflow/leave/types';
import { toDataResult, toTableResult, type WorkflowDataResult, type WorkflowTableResult } from '@/api/workflow/helper';

/**
 * 查询请假列表
 * @param query
 * @returns {*}
 */

export const listLeave = (query?: LeaveQuery): Promise<WorkflowTableResult<LeaveVO>> => {
  return request({
    url: '/workflow/leave/list',
    method: 'get',
    params: query
  }).then((data) => toTableResult<LeaveVO>(data));
};

/**
 * 查询请假详细
 * @param id
 */
export const getLeave = (id: string | number): Promise<WorkflowDataResult<LeaveVO>> => {
  return request<never, LeaveVO>({
    url: '/workflow/leave/' + id,
    method: 'get'
  }).then((data) => toDataResult<LeaveVO>(data));
};

/**
 * 新增请假
 * @param data
 */
export const addLeave = (data: LeaveForm): Promise<WorkflowDataResult<LeaveVO>> => {
  return request<LeaveForm, LeaveVO>({
    url: '/workflow/leave',
    method: 'post',
    data
  }).then((result) => toDataResult<LeaveVO>(result));
};

/**
 * 提交请假并发起流程
 * @param data
 */
export const submitAndFlowStart = (data: LeaveForm): Promise<WorkflowDataResult<LeaveVO>> => {
  return request<LeaveForm, LeaveVO>({
    url: '/workflow/leave/submitAndFlowStart',
    method: 'post',
    data
  }).then((result) => toDataResult<LeaveVO>(result));
};

/**
 * 修改请假
 * @param data
 */
export const updateLeave = (data: LeaveForm): Promise<WorkflowDataResult<LeaveVO>> => {
  return request<LeaveForm, LeaveVO>({
    url: '/workflow/leave',
    method: 'put',
    data
  }).then((result) => toDataResult<LeaveVO>(result));
};

/**
 * 删除请假
 * @param id
 */
export const delLeave = (id: string | number | Array<string | number>) => {
  return request({
    url: '/workflow/leave/' + id,
    method: 'delete'
  });
};
