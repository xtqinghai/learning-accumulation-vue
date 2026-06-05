import request from '@/utils/request';

export interface DeptTreeNode {
  id?: number;
  parentId: number;
  name: string;
  sort?: number;
  status?: number;
  deptLeader?: number | null;
  children?: DeptTreeNode[];
}

export interface Dept {
  id?: number;
  parentId: number;
  name: string;
  sort: number;
  status: number;
}

export function getDeptTree() {
  return request.get<never, DeptTreeNode[]>('/sys/dept/tree');
}

export function addDept(data: Dept) {
  return request.post<Dept, boolean>('/sys/dept', data);
}

export function updateDept(data: Dept) {
  return request.put<Dept, boolean>('/sys/dept', data);
}

export function deleteDept(id: number) {
  return request.delete<never, boolean>(`/sys/dept/${id}`);
}
