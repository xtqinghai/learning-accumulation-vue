import request from "@/utils/request";

export interface Dept {
  id?: number;
  parentId: number;
  name: string;
  sort: number;
  status: number;
}

export function getDeptTree() {
  return request.get("/sys/dept/tree");
}

export function addDept(data: Dept) {
  return request.post("/sys/dept", data);
}

export function updateDept(data: Dept) {
  return request.put("/sys/dept", data);
}

export function deleteDept(id: number) {
  return request.delete(`/sys/dept/${id}`);
}
