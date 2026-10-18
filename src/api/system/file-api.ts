import request from '@/utils/request';
import type { AxiosResponse } from 'axios';

const FILE_BASE_URL = '/v1/file';

const FileAPI = {
  getPage(queryParams?: FilePageQuery) {
    return request<any, PageResult<FilePageVO[]>>({
      url: `${FILE_BASE_URL}/page`,
      method: 'get',
      params: queryParams
    });
  },

  getFormData(id: number) {
    return request<any, FileForm>({
      url: `${FILE_BASE_URL}/${id}/form`,
      method: 'get'
    });
  },

  create(data: FileForm) {
    return request({
      url: FILE_BASE_URL,
      method: 'post',
      data
    });
  },

  update(id: string, data: FileForm) {
    return request({
      url: `${FILE_BASE_URL}/${id}`,
      method: 'put',
      data
    });
  },

  deleteByIds(ids: string) {
    return request({
      url: `${FILE_BASE_URL}/${ids}`,
      method: 'delete'
    });
  },

  checkFile(hash: string) {
    return request({
      url: `${FILE_BASE_URL}/check`,
      method: 'get',
      params: { hash }
    });
  },

  mergeChunk(data: unknown) {
    return request({
      url: `${FILE_BASE_URL}/upload/merge`,
      method: 'post',
      data
    });
  },

  previewFile(id: number) {
    return request.get<never, AxiosResponse<Blob>>(`${FILE_BASE_URL}/preview/${id}`, {
      responseType: 'blob'
    });
  },

  downloadFile(id: number) {
    return request.get<never, AxiosResponse<Blob>>(`${FILE_BASE_URL}/download/${id}`, {
      responseType: 'blob'
    });
  }
};

export default FileAPI;

export interface FilePageQuery extends PageQuery {
  fileName?: string;
}

export interface FileForm {
  id?: number;
  fileName?: string;
  fileExt?: string;
  contentType?: string;
  fileSize?: number;
  fileHash?: string;
  storageType?: string;
  storagePath?: string;
  url?: string;
  status?: number;
  createTime?: Date | string;
  updateTime?: Date | string;
}

export interface FilePageVO {
  id?: number;
  fileName?: string;
  fileExt?: string;
  contentType?: string;
  fileSize?: number;
  fileHash?: string;
  storageType?: string;
  storagePath?: string;
  url?: string;
  status?: number;
  createTime?: Date | string;
  updateTime?: Date | string;
}
