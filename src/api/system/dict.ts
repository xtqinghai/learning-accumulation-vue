import request from '@/utils/request';

export interface DictTypeRecord {
  id?: number;
  dictType: string;
  dictName: string;
  status?: number;
  remark?: string;
}

export interface DictDataRecord {
  id?: number;
  dictType: string;
  label: string;
  value: string;
  sort: number;
  status: number;
  isDefault?: string;
}

export function listDictType() {
  return request.get<never, DictTypeRecord[]>('/sys/dict/list');
}

export function saveDictType(data: DictTypeRecord) {
  return request.post<DictTypeRecord, boolean>('/sys/dict', data);
}

export function deleteDictType(id: number) {
  return request.delete<never, boolean>(`/sys/dict/${id}`);
}

export function listDictData(dictType: string) {
  return request.get<never, DictDataRecord[]>(`/sys/dict/item/list/${dictType}`);
}

export function saveDictData(data: DictDataRecord) {
  return request.post<DictDataRecord, boolean>('/sys/dict/item', data);
}

export function deleteDictData(id: number) {
  return request.delete<never, boolean>(`/sys/dict/item/${id}`);
}
