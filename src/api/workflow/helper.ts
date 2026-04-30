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
  const source = data?.records || data?.rows ? data : (data?.data ?? {});
  const rows = Array.isArray(source?.records)
    ? source.records
    : (Array.isArray(source?.rows) ? source.rows : []);

  return {
    code: 200,
    message: 'success',
    data,
    rows,
    total: Number(source?.total ?? rows.length ?? 0)
  };
}
