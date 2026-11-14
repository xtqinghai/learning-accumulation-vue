import request from '@/utils/request';
import { FlwFormQuery, FlwFormVO, FlwFormForm } from '@/api/workflow/form/types';
import { toDataResult, toTableResult, type WorkflowDataResult, type WorkflowTableResult } from '@/api/workflow/helper';

/**
 * 查询流程动态表单列表
 */
export const listForms = (query?: FlwFormQuery): Promise<WorkflowTableResult<FlwFormVO>> => {
  return request({
    url: '/workflow/form/list',
    method: 'get',
    params: query
  }).then((data) => toTableResult<FlwFormVO>(data));
};

/**
 * 查询流程动态表单详情
 */
export const getForm = (id: string | number): Promise<WorkflowDataResult<FlwFormVO>> => {
  return request<never, FlwFormVO>({
    url: `/workflow/form/${id}`,
    method: 'get'
  }).then((data) => toDataResult<FlwFormVO>(data));
};

/**
 * 通过编码查询已发布的流程动态表单
 */
export const getFormByCode = (formCode: string): Promise<WorkflowDataResult<FlwFormVO>> => {
  return request<never, FlwFormVO>({
    url: `/workflow/form/code/${encodeURIComponent(formCode)}`,
    method: 'get'
  }).then((data) => toDataResult<FlwFormVO>(data));
};

/**
 * 新增流程动态表单
 */
export const addForm = (data: FlwFormForm) => {
  return request({
    url: '/workflow/form',
    method: 'post',
    data
  });
};

/**
 * 修改流程动态表单
 */
export const updateForm = (data: FlwFormForm) => {
  return request({
    url: '/workflow/form',
    method: 'put',
    data
  });
};

/**
 * 删除流程动态表单
 */
export const delForms = (id: string | number | Array<string | number>) => {
  return request({
    url: `/workflow/form/${Array.isArray(id) ? id.join(',') : id}`,
    method: 'delete'
  });
};

/**
 * 发布流程动态表单
 */
export const publishForm = (id: string | number) => {
  return request({
    url: `/workflow/form/publish/${id}`,
    method: 'put'
  });
};

/**
 * 取消发布流程动态表单
 */
export const unPublishForm = (id: string | number) => {
  return request({
    url: `/workflow/form/unPublish/${id}`,
    method: 'put'
  });
};

/**
 * 复制流程动态表单
 */
export const copyForm = (id: string | number): Promise<WorkflowDataResult<FlwFormVO>> => {
  return request<never, FlwFormVO>({
    url: `/workflow/form/copy/${id}`,
    method: 'post'
  }).then((data) => toDataResult<FlwFormVO>(data));
};
