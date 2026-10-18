import request from '@/utils/request';
import { SpelVO, SpelForm, SpelQuery } from '@/api/workflow/spel/types';
import { toDataResult, toTableResult, type WorkflowDataResult, type WorkflowTableResult } from '@/api/workflow/helper';

/**
 * 查询流程spel表达式定义列表
 * @param query
 * @returns {*}
 */

export const listSpel = (query?: SpelQuery): Promise<WorkflowTableResult<SpelVO>> => {
  return request({
    url: '/workflow/spel/list',
    method: 'get',
    params: query
  }).then((data) => toTableResult<SpelVO>(data));
};

/**
 * 查询流程spel表达式定义详细
 * @param id
 */
export const getSpel = (id: string | number): Promise<WorkflowDataResult<SpelVO>> => {
  return request<never, SpelVO>({
    url: '/workflow/spel/' + id,
    method: 'get'
  }).then((data) => toDataResult<SpelVO>(data));
};

/**
 * 新增流程spel表达式定义
 * @param data
 */
export const addSpel = (data: SpelForm) => {
  return request({
    url: '/workflow/spel',
    method: 'post',
    data
  });
};

/**
 * 修改流程spel表达式定义
 * @param data
 */
export const updateSpel = (data: SpelForm) => {
  return request({
    url: '/workflow/spel',
    method: 'put',
    data
  });
};

/**
 * 删除流程spel表达式定义
 * @param id
 */
export const delSpel = (id: string | number | Array<string | number>) => {
  return request({
    url: '/workflow/spel/' + id,
    method: 'delete'
  });
};
