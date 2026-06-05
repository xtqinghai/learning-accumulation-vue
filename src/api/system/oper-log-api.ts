import request from '@/utils/request';

const OPER_LOG_BASE_URL = '/v1/oper-log';

const OperLogAPI = {
  getPage(queryParams?: OperLogPageQuery) {
    return request<any, PageResult<OperLogPageVO[]>>({
      url: `${OPER_LOG_BASE_URL}/page`,
      method: 'get',
      params: queryParams
    });
  },

  getFormData(id: number) {
    return request<any, OperLogForm>({
      url: `${OPER_LOG_BASE_URL}/${id}/form`,
      method: 'get'
    });
  },

  create(data: OperLogForm) {
    return request({
      url: OPER_LOG_BASE_URL,
      method: 'post',
      data
    });
  },

  update(id: string, data: OperLogForm) {
    return request({
      url: `${OPER_LOG_BASE_URL}/${id}`,
      method: 'put',
      data
    });
  },

  deleteByIds(ids: string) {
    return request({
      url: `${OPER_LOG_BASE_URL}/${ids}`,
      method: 'delete'
    });
  }
};

export default OperLogAPI;

export interface OperLogPageQuery extends PageQuery {
  module?: string;
  method?: string;
  requestMethod?: string;
}

export interface OperLogForm {
  id?: number;
  module?: string;
  type?: string;
  method?: string;
  requestMethod?: string;
  operName?: string;
  operIp?: string;
  operUrl?: string;
  operParam?: string;
  jsonResult?: string;
  status?: number;
  errorMsg?: string;
  operTime?: Date | string;
  executionTime?: number;
}

export interface OperLogPageVO {
  id?: number;
  module?: string;
  type?: string;
  method?: string;
  requestMethod?: string;
  operName?: string;
  operIp?: string;
  operUrl?: string;
  operParam?: string;
  jsonResult?: string;
  status?: number;
  errorMsg?: string;
  operTime?: Date | string;
  executionTime?: number;
}
