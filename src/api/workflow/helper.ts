export interface WorkflowDataResult<T> {
  code: number;
  message: string;
  data: T;
}

export interface WorkflowTableResult<T> extends WorkflowDataResult<any> {
  rows: T[];
  total: number;
}

export function toDataResult<T>(data: T): WorkflowDataResult<T> {
  return {
    code: 200,
    message: 'success',
    data
  };
}

export function toTableResult<T>(data: any): WorkflowTableResult<T> {
  return {
    code: 200,
    message: 'success',
    data,
    rows: Array.isArray(data?.records) ? data.records : [],
    total: Number(data?.total ?? 0)
  };
}
