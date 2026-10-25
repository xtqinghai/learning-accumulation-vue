import request from '@/utils/request';

const BASE_URL = '/v1/system-parameter';

const SystemParameterAPI = {
  getPage(params?: SystemParameterQuery) {
    return request<any, PageResult<SystemParameter[]>>({ url: `${BASE_URL}/page`, method: 'get', params });
  },
  get(id: number) {
    return request.get<never, SystemParameter>(`${BASE_URL}/${id}`);
  },
  create(data: SystemParameterForm) {
    return request.post<SystemParameterForm, number>(BASE_URL, data);
  },
  update(id: number, data: SystemParameterForm) {
    return request.put<SystemParameterForm, void>(`${BASE_URL}/${id}`, data);
  },
  delete(id: number) {
    return request.delete<never, void>(`${BASE_URL}/${id}`);
  }
};

export default SystemParameterAPI;

export interface SystemParameterQuery extends PageQuery {
  parameterKey?: string;
  category?: string;
  status?: number;
}

export interface SystemParameterForm {
  parameterKey: string;
  parameterName: string;
  parameterValue?: string;
  category: string;
  sensitive: number;
  status: number;
  remark?: string;
}

export interface SystemParameter extends SystemParameterForm {
  id: number;
  creator?: string;
  createTime?: string;
  updater?: string;
  updateTime?: string;
}
