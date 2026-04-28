import request from "@/utils/request";
const FILE_BASE_URL = "/v1/file";
const FileAPI = {
    /** 获取文件管理分页数据 */
    getPage(queryParams) {
        return request({
            url: `${FILE_BASE_URL}/page`,
            method: "get",
            params: queryParams,
        });
    },
    /**
     * 获取文件管理表单数据
     *
     * @param id 文件管理ID
     * @returns 文件管理表单数据
     */
    getFormData(id) {
        return request({
            url: `${FILE_BASE_URL}/${id}/form`,
            method: "get",
        });
    },
    /**
     *  添加文件管理
     *
     *  @param data 文件管理表单数据
     */
    create(data) {
        return request({
            url: `${FILE_BASE_URL}`,
            method: "post",
            data,
        });
    },
    /**
     * 更新文件管理
     *
     * @param id 文件管理ID
     * @param data 文件管理表单数据
     */
    update(id, data) {
        return request({
            url: `${FILE_BASE_URL}/${id}`,
            method: "put",
            data,
        });
    },
    /**
     * 批量删除文件管理，多个以英文逗号(,)分割
     *
     * @param ids 文件管理ID字符串，多个以英文逗号(,)分割
     */
    deleteByIds(ids) {
        return request({
            url: `${FILE_BASE_URL}/${ids}`,
            method: "delete",
        });
    },
    checkFile(hash) {
        return request({
            url: `${FILE_BASE_URL}/check`,
            method: 'get',
            params: { hash }
        });
    },
    mergeChunk(data) {
        return request({
            url: `${FILE_BASE_URL}/upload/merge`,
            method: 'post',
            data
        });
    },
    // file-api.ts
    previewFile(id) {
        return request.get(`${FILE_BASE_URL}/preview/${id}`, {
            responseType: 'blob'
        });
    },
    downloadFile(id) {
        return request.get(`${FILE_BASE_URL}/download/${id}`, {
            responseType: 'blob'
        });
    },
};
export default FileAPI;
