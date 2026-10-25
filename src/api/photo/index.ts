import request from '@/utils/request';
import type { AxiosProgressEvent } from 'axios';

const BASE_URL = '/v1/photo';

export interface PhotoAlbum {
  id: number;
  name: string;
  description?: string;
  albumDate?: string;
  locationName?: string;
  mediaCount: number;
  totalSize: number;
}

export interface PhotoTag {
  id: number;
  name: string;
  color?: string;
  usageCount: number;
}

export interface PhotoMedia {
  id: number;
  displayName: string;
  relativePath?: string;
  mediaType: 'IMAGE' | 'VIDEO';
  description?: string;
  favorite: number;
  width?: number;
  height?: number;
  capturedAt?: string;
  timeSource?: string;
  latitude?: number;
  longitude?: number;
  altitude?: number;
  locationName?: string;
  cameraMake?: string;
  cameraModel?: string;
  lensModel?: string;
  durationMs?: number;
  videoCodec?: string;
  audioCodec?: string;
  bitRate?: number;
  frameRate?: number;
  processStatus: 'PENDING' | 'READY' | 'FAILED';
  processError?: string;
  fileName?: string;
  contentType?: string;
  fileSize?: number;
  tags: PhotoTag[];
  createTime?: string;
}

export interface PageResult<T> {
  records: T[];
  total: number;
  current: number;
  size: number;
}

export interface MediaQuery {
  albumId?: number;
  keyword?: string;
  mediaType?: string;
  tagId?: number;
  page?: number;
  size?: number;
}

type BlobResponse = Blob | { data: Blob };

export const PhotoAPI = {
  getSpace: () => request.get(`${BASE_URL}/space`),
  listAlbums: () => request.get<never, PhotoAlbum[]>(`${BASE_URL}/albums`),
  createAlbum: (data: Partial<PhotoAlbum>) => request.post<Partial<PhotoAlbum>, PhotoAlbum>(`${BASE_URL}/albums`, data),
  updateAlbum: (id: number, data: Partial<PhotoAlbum>) => request.put<Partial<PhotoAlbum>, PhotoAlbum>(`${BASE_URL}/albums/${id}`, data),
  deleteAlbum: (id: number) => request.delete(`${BASE_URL}/albums/${id}`),
  exportAlbum: (id: number) => request.get<never, BlobResponse>(`${BASE_URL}/albums/${id}/export`, { responseType: 'blob', timeout: 0 }),
  pageMedia: (params: MediaQuery) => request.get<never, PageResult<PhotoMedia>>(`${BASE_URL}/media`, { params }),
  getMedia: (id: number) => request.get<never, PhotoMedia>(`${BASE_URL}/media/${id}`),
  uploadMedia(file: File, albumId?: number, relativePath?: string, onUploadProgress?: (event: AxiosProgressEvent) => void) {
    const data = new FormData();
    data.append('file', file);
    return request.post<FormData, PhotoMedia>(`${BASE_URL}/media/upload`, data, {
      params: { albumId, relativePath },
      timeout: 0,
      onUploadProgress
    });
  },
  updateMedia: (id: number, data: Record<string, unknown>) => request.put<Record<string, unknown>, PhotoMedia>(`${BASE_URL}/media/${id}`, data),
  replaceImage(id: number, file: File) {
    const data = new FormData();
    data.append('file', file);
    return request.put<FormData, PhotoMedia>(`${BASE_URL}/media/${id}/content`, data, { timeout: 0 });
  },
  deleteMedia: (ids: number[]) => request.delete(`${BASE_URL}/media`, { data: ids }),
  transfer: (data: { sourceAlbumId?: number; targetAlbumId: number; mediaIds: number[]; mode: 'COPY' | 'MOVE' }) =>
    request.post(`${BASE_URL}/media/transfer`, data),
  listTags: () => request.get<never, PhotoTag[]>(`${BASE_URL}/tags`),
  setTags: (id: number, tags: string[]) => request.put<{ tags: string[] }, PhotoTag[]>(`${BASE_URL}/media/${id}/tags`, { tags }),
  content: (id: number) => request.get<never, BlobResponse>(`${BASE_URL}/media/${id}/content`, { responseType: 'blob', timeout: 0 }),
  download: (id: number) => request.get<never, BlobResponse>(`${BASE_URL}/media/${id}/download`, { responseType: 'blob', timeout: 0 })
  ,poster: (id: number) => request.get<never, BlobResponse>(`${BASE_URL}/media/${id}/poster`, { responseType: 'blob', timeout: 0 })
};
