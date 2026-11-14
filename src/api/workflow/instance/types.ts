import type { FlowTaskVO } from '@/api/workflow/task/types';

export interface FlowInstanceQuery extends PageQuery {
  category?: string | number;
  nodeName?: string;
  flowCode?: string;
  flowName?: string;
  createByIds?: Array<string | number>;
  businessId?: string;
}

export interface FlowInstanceVO extends BaseEntity {
  id: string | number;
  definitionId?: string | number;
  flowName?: string;
  flowCode?: string;
  version?: string | number;
  businessId?: string;
  nodeCode?: string;
  nodeName?: string;
  activityStatus?: number;
  isSuspended?: boolean;
  tenantId?: string;
  createTime?: string;
  updateTime?: string;
  createBy?: string | number;
  createByName?: string;
  flowStatus?: string;
  flowStatusName?: string;
  flowTaskList?: FlowTaskVO[];
  businessCode?: string;
  businessTitle?: string;
  category?: string | number;
  categoryName?: string;
  formCustom?: string;
  formPath?: string;
  taskId?: string | number;
  variables?: Record<string, any>;
}
