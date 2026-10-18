export interface WorkflowDataResult<T> {
  code: number;
  message: string;
  data: T;
}

export interface WorkflowTableResult<T> extends WorkflowDataResult<unknown> {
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

export function toTableResult<T>(data: unknown): WorkflowTableResult<T> {
  const dataRecord = toRecord(data);
  const nestedData = toRecord(dataRecord.data);
  const source = Array.isArray(dataRecord.records) || Array.isArray(dataRecord.rows)
    ? dataRecord
    : nestedData;
  const rows = Array.isArray(source.records)
    ? source.records as T[]
    : (Array.isArray(source.rows) ? source.rows as T[] : []);

  return {
    code: 200,
    message: 'success',
    data,
    rows,
    total: Number(source.total ?? rows.length)
  };
}

function toRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}
