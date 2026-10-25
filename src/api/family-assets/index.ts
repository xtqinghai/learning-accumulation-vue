import request from '@/utils/request';
const BASE = '/v1/family-assets';
export interface FamilyDocument { id:number; title:string; category:string; tags?:string; status:string; versionNo:number; errorMessage?:string; fileId:number; updateTime:string; }
export interface DuplicateCandidate { id:number; mediaId:number; duplicateMediaId:number; matchType:string; confidence:number; marked:number; createTime:string; }
export interface ShareLink { id:number; resourceType:string; resourceId?:number; token:string; expiresAt?:string; status:number; createTime:string; }
export interface Device { id:number; deviceName:string; deviceType:string; deviceKey:string; syncCursor?:string; lastSeenAt?:string; }
export interface SyncLog { id:number; direction:string; entityType:string; entityId?:number; operation:string; conflictStatus:string; message?:string; createTime:string; }
export interface Member { id:number; userId:number; role:string; status:number; joinedAt:string; }
export const FamilyAPI = {
  documents:(params:{keyword?:string;category?:string;page?:number;size?:number})=>request.get<never,PageResult<FamilyDocument[]>>(`${BASE}/documents`,{params}),
  uploadDocument:(file:File,data:{title:string;category:string;tags?:string;changeNote?:string})=>{const form=new FormData();form.append('file',file);return request.post<FormData,FamilyDocument>(`${BASE}/documents`,form,{params:data,timeout:120000});},
  updateDocument:(id:number,data:{title:string;category:string;tags?:string;changeNote?:string})=>request.put<typeof data,FamilyDocument>(`${BASE}/documents/${id}`,data),
  versions:(id:number)=>request.get<never,Array<{id:number;versionNo:number;changeNote?:string;createTime:string}>>(`${BASE}/documents/${id}/versions`),
  deleteDocument:(id:number)=>request.delete(`${BASE}/documents/${id}`),
  content:(id:number,download=false)=>request.raw.get<Blob>(`${BASE}/documents/${id}/${download?'download':'content'}`,{responseType:'blob',timeout:120000}),
  scanDuplicates:()=>request.post<never,DuplicateCandidate[]>(`${BASE}/duplicates/scan`), duplicates:()=>request.get<never,DuplicateCandidate[]>(`${BASE}/duplicates`), markDuplicate:(id:number,marked:boolean)=>request.put(`${BASE}/duplicates/${id}`,undefined,{params:{marked}}),
  shares:()=>request.get<never,ShareLink[]>(`${BASE}/shares`), createShare:(data:{resourceType:string;resourceId?:number;expiresAt?:string})=>request.post<typeof data,ShareLink>(`${BASE}/shares`,data), revokeShare:(id:number)=>request.delete(`${BASE}/shares/${id}`), members:()=>request.get<never,Member[]>(`${BASE}/members`), saveMember:(data:{userId:number;role:string})=>request.post<typeof data,Member>(`${BASE}/members`,data), revokeMember:(userId:number)=>request.delete(`${BASE}/members/${userId}`),
  devices:()=>request.get<never,Device[]>(`${BASE}/devices`), registerDevice:(data:{deviceName:string;deviceType:string;deviceKey:string})=>request.post<typeof data,Device>(`${BASE}/devices`,data), sync:(id:number,data:Record<string,unknown>)=>request.post<Record<string,unknown>,SyncLog[]>(`${BASE}/devices/${id}/sync`,data), syncLogs:(id:number)=>request.get<never,SyncLog[]>(`${BASE}/devices/${id}/sync-log`)
};
