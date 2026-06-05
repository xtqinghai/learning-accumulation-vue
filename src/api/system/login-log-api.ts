import request from '@/utils/request';

const LOGIN_LOG_BASE_URL = '/v1/login-log';

const LoginLogAPI = {
  getPage(queryParams?: LoginLogPageQuery) {
    return request<any, PageResult<LoginLogPageVO[]>>({
      url: `${LOGIN_LOG_BASE_URL}/page`,
      method: 'get',
      params: queryParams
    });
  },

  getFormData(id: number) {
    return request<any, LoginLogForm>({
      url: `${LOGIN_LOG_BASE_URL}/${id}/form`,
      method: 'get'
    });
  },

  create(data: LoginLogForm) {
    return request({
      url: LOGIN_LOG_BASE_URL,
      method: 'post',
      data
    });
  },

  update(id: string, data: LoginLogForm) {
    return request({
      url: `${LOGIN_LOG_BASE_URL}/${id}`,
      method: 'put',
      data
    });
  },

  deleteByIds(ids: string) {
    return request({
      url: `${LOGIN_LOG_BASE_URL}/${ids}`,
      method: 'delete'
    });
  }
};

export default LoginLogAPI;

export interface LoginLogPageQuery extends PageQuery {
  username?: string;
}

export interface LoginLogForm {
  id?: number;
  username?: string;
  ip?: string;
  location?: string;
  browser?: string;
  os?: string;
  status?: number;
  msg?: string;
  loginTime?: Date | string;
}

export interface LoginLogPageVO {
  id?: number;
  username?: string;
  ip?: string;
  location?: string;
  browser?: string;
  os?: string;
  status?: number;
  msg?: string;
  loginTime?: Date | string;
}
