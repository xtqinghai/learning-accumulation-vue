import service from './core';
export function upload(url, form) {
    return service.post(url, form);
}
// 分片上传专用
export function uploadChunk(url, form) {
    return service.post(url, form);
}
