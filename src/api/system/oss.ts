import request from '@/utils/request';
import { toDataResult, type WorkflowDataResult } from '@/api/workflow/helper';

export interface OssFileVO {
  ossId: string | number;
  name: string;
  originalName: string;
  url?: string;
}

function normalizeFile(item: any): OssFileVO {
  const fileName = item?.fileName ?? item?.originalName ?? '';
  return {
    ossId: item?.ossId ?? item?.id,
    name: fileName,
    originalName: fileName,
    url: item?.url
  };
}

export function listByIds(ids: string | number): Promise<WorkflowDataResult<OssFileVO[]>> {
  return request({
    url: `/v1/file/listByIds/${ids}`,
    method: 'get'
  }).then((data: any[]) => toDataResult((Array.isArray(data) ? data : []).map(normalizeFile)));
}
