import request from "@/utils/request";
export function listUser(params) {
    return request.get("/sys/user/page", { params });
}
// 查询详情
export function getUser(id) {
    return request.get(`/sys/user/${id}`);
}
export function addUser(data) {
    return request.post("/sys/user", data);
}
export function updateUser(data) {
    return request.put("/sys/user", data);
}
export function deleteUser(id) {
    return request.delete(`/sys/user/${id}`);
}
export function resetPwd(id) {
    return request.put(`/sys/user/resetPwd/${id}`);
}
