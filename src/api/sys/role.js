import request from "@/utils/request";
export function getRolePage(params) {
    return request.get("/sys/role/page", { params });
}
export function getRoleList() {
    return request.get("/sys/role/list");
}
export function addRole(data) {
    return request.post("/sys/role", data);
}
export function updateRole(data) {
    return request.put("/sys/role", data);
}
export function deleteRole(id) {
    return request.delete(`/sys/role/${id}`);
}
// 获取角色绑定的菜单 ID 列表
export function getRoleMenuIds(roleId) {
    return request.get(`/sys/role/${roleId}/menus`);
}
// 保存角色菜单
export function saveRoleMenus(roleId, menuIds) {
    return request.post(`/sys/role/${roleId}/menus`, menuIds, {
        headers: { 'Content-Type': 'application/json' }
    });
}
