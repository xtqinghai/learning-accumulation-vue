import request from '@/utils/request';
export function listDictType() {
    return request.get('/sys/dict/list');
}
export function saveDictType(data) {
    return request.post('/sys/dict', data);
}
export function deleteDictType(id) {
    return request.delete(`/sys/dict/${id}`);
}
export function listDictData(typeCode) {
    return request.get(`/sys/dict/item/list/${typeCode}`);
}
export function saveDictData(data) {
    return request.post('/sys/dict/item', data);
}
export function deleteDictData(id) {
    return request.delete(`/sys/dict/item/${id}`);
}
