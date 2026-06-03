import request from "@/utils/request";

const FILE_BASE_URL = "/v1/file";

const FileAPI = {
    /** 获取文件管理分页数据 */
    getPage(queryParams?: FilePageQuery) {
        return request<any, PageResult<FilePageVO[]>>({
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
    getFormData(id: number) {
        return request<any, FileForm>({
            url: `${FILE_BASE_URL}/${id}/form`,
            method: "get",
        });
    },

    /**
     *  添加文件管理
     *
     *  @param data 文件管理表单数据
     */
    create(data: FileForm) {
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
     update(id: string, data: FileForm) {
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
     deleteByIds(ids: string) {
        return request({
            url: `${FILE_BASE_URL}/${ids}`,
            method: "delete",
        });
    },

    checkFile(hash: string) {
        return request({
            url: `${FILE_BASE_URL}/check`,
            method: 'get',
            params: { hash }
        })
    },

    mergeChunk(data: any) {
        return request({
            url: `${FILE_BASE_URL}/upload/merge`,
            method: 'post',
            data
        })
    },
    // file-api.ts
    previewFile(id: number) {
        return request.get(`${FILE_BASE_URL}/preview/${id}`, {
            responseType: 'blob'
        })
    },

   downloadFile(id: number) {
        return request.get(`${FILE_BASE_URL}/download/${id}`, {
            responseType: 'blob'
        })
    },
}

export default FileAPI;

/** 文件管理分页查询参数 */
export interface FilePageQuery extends PageQuery {
    /** 原始文件名 */
    fileName?: string;
}

/** 文件管理表单对象 */
export interface FileForm {
    id?:  number;
    /** 原始文件名 */
    fileName?:  string;
    /** 扩展名 */
    fileExt?:  string;
    /** MIME类型 */
    contentType?:  string;
    /** 文件大小(byte) */
    fileSize?:  number;
    /** 文件hash(SHA256/MD5) */
    fileHash?:  string;
    /** 存储类型 */
    storageType?:  string;
    /** 存储路径或对象key */
    storagePath?:  string;
    /** 访问URL */
    url?:  string;
    /** 状态 */
    status?:  number;
    /** 创建时间 */
    createTime?:  Date;
    /** 更新时间 */
    updateTime?:  Date;
}

/** 文件管理分页对象 */
export interface FilePageVO {
    /** 原始文件名 */
    fileName?: string;
    /** 扩展名 */
    fileExt?: string;
    /** MIME类型 */
    contentType?: string;
    /** 文件大小(byte) */
    fileSize?: number;
    /** 文件hash(SHA256/MD5) */
    fileHash?: string;
    /** 存储类型 */
    storageType?: string;
    /** 存储路径或对象key */
    storagePath?: string;
    /** 访问URL */
    url?: string;
    /** 状态 */
    status?: number;
    /** 创建时间 */
    createTime?: Date;
    /** 更新时间 */
    updateTime?: Date;
}
