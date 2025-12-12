import request from "@/utils/request";

export interface Menu {
  id?: number;
  parentId: number;
  menuName: string;
  menuType: string; // "DIR" | "MENU" | "BUTTON"
  path?: string;
  component?: string;
  icon?: string;
  sort: number;
  status: number;
}

export function getMenuTree() {
  return request.get("/sys/menu/list");
}

export function getMenuList() {
  return request.get("/sys/menu/list");
}

export function getMenu(id: number) {
  return request.get(`/sys/menu/${id}`);
}

export function addMenu(data: Menu) {
  return request.post("/sys/menu", data);
}

export function updateMenu(data: Menu) {
  return request.put("/sys/menu", data);
}

export function deleteMenu(id: number) {
  return request.delete(`/sys/menu/${id}`);
}
