import request from "@/utils/request";
export function getDeptTree() {
    return request.get("/sys/dept/tree");
}
export function addDept(data) {
    return request.post("/sys/dept", data);
}
export function updateDept(data) {
    return request.put("/sys/dept", data);
}
export function deleteDept(id) {
    return request.delete(`/sys/dept/${id}`);
}
