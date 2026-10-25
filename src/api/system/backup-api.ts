import request from '@/utils/request';

const BASE_URL = '/v1/backup';

const BackupAPI = {
  getPage(params?: BackupQuery) {
    return request<any, PageResult<BackupRecord[]>>({ url: `${BASE_URL}/page`, method: 'get', params });
  },
  createDatabaseBackup() {
    return request.post<never, number>(`${BASE_URL}/database`);
  },
  verify(id: number) {
    return request.post<never, void>(`${BASE_URL}/${id}/verify`);
  },
  download(id: number) {
    return request.get<never, Blob>(`${BASE_URL}/${id}/download`, { responseType: 'blob' });
  },
  restore(id: number, confirmation: string) {
    return request.post<unknown, void>(`${BASE_URL}/${id}/restore`, undefined, { params: { confirmation } });
  }
};

export default BackupAPI;

export interface BackupQuery extends PageQuery {
  backupName?: string;
  status?: number;
}

export interface BackupRecord {
  id: number;
  backupName: string;
  backupType: string;
  status: number;
  verifyStatus: number;
  fileName: string;
  checksum?: string;
  fileSize?: number;
  fileCount?: number;
  message?: string;
  creator?: string;
  startTime?: string;
  endTime?: string;
  verifyTime?: string;
  createTime?: string;
}
