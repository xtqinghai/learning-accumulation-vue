import request from "@/utils/request";
export function getMenuTree() {
    return request.get("/sys/menu/tree");
}
export function getMenuList() {
    return request.get("/sys/menu/list");
}
export function getMenu(id) {
    return request.get(`/sys/menu/${id}`);
}
export function addMenu(data) {
    return request.post("/sys/menu", data);
}
export function updateMenu(data) {
    return request.put("/sys/menu", data);
}
export function deleteMenu(id) {
    return request.delete(`/sys/menu/${id}`);
}
