import request from '@/utils/request';

const SCHEDULED_JOB_BASE_URL = '/v1/scheduled-job';

const ScheduledJobAPI = {
  getPage(queryParams?: ScheduledJobQuery) {
    return request<any, PageResult<ScheduledJob[]>>({
      url: `${SCHEDULED_JOB_BASE_URL}/page`,
      method: 'get',
      params: queryParams
    });
  },

  getLogPage(queryParams?: ScheduledJobLogQuery) {
    return request<any, PageResult<ScheduledJobLog[]>>({
      url: `${SCHEDULED_JOB_BASE_URL}/log/page`,
      method: 'get',
      params: queryParams
    });
  },

  getHandlers() {
    return request.get<never, ScheduledJobHandler[]>(`${SCHEDULED_JOB_BASE_URL}/handlers`);
  },

  get(id: number) {
    return request.get<never, ScheduledJob>(`${SCHEDULED_JOB_BASE_URL}/${id}`);
  },

  create(data: ScheduledJobForm) {
    return request.post<ScheduledJobForm, number>(SCHEDULED_JOB_BASE_URL, data);
  },

  update(id: number, data: ScheduledJobForm) {
    return request.put<ScheduledJobForm, void>(`${SCHEDULED_JOB_BASE_URL}/${id}`, data);
  },

  updateStatus(id: number, status: number) {
    return request.put<unknown, void>(`${SCHEDULED_JOB_BASE_URL}/${id}/status`, undefined, { params: { status } });
  },

  runNow(id: number) {
    return request.post<never, void>(`${SCHEDULED_JOB_BASE_URL}/${id}/run`);
  },

  delete(id: number) {
    return request.delete<never, void>(`${SCHEDULED_JOB_BASE_URL}/${id}`);
  }
};

export default ScheduledJobAPI;

export interface ScheduledJobQuery extends PageQuery {
  jobName?: string;
  status?: number;
}

export interface ScheduledJobLogQuery extends PageQuery {
  jobId?: number;
  status?: number;
}

export interface ScheduledJobForm {
  jobName: string;
  handlerKey: string;
  cronExpression: string;
  status: number;
  remark?: string;
}

export interface ScheduledJob extends ScheduledJobForm {
  id: number;
  creator?: string;
  createTime?: string;
  updater?: string;
  updateTime?: string;
}

export interface ScheduledJobLog {
  id: number;
  jobId: number;
  jobName: string;
  handlerKey: string;
  triggerType: string;
  status: number;
  startTime: string;
  endTime?: string;
  durationMs?: number;
  message?: string;
  errorStack?: string;
}

export interface ScheduledJobHandler {
  key: string;
  name: string;
}
