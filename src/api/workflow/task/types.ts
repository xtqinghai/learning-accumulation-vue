export interface TaskQuery extends PageQuery {
  nodeName?: string;
  flowCode?: string;
  flowName?: string;
  createByIds?: Array<string | number>;
}

export interface ButtonList {
  code: string;
  show: boolean;
}

export interface FlowCopyVo {
  userId: string | number;
  userName: string;
}

export interface ParticipantVo {
  groupIds?: Array<string | number>;
  candidate?: Array<string | number>;
  candidateName?: string[];
  claim?: boolean;
}

export interface FlowTaskVO {
  id: string | number;
  createTime?: string | Date;
  updateTime?: string | Date;
  tenantId?: string;
  definitionId?: string | number;
  instanceId?: string | number;
  flowName?: string;
  businessId?: string;
  nodeCode?: string;
  nodeName?: string;
  flowCode?: string;
  flowStatus?: string;
  flowTaskStatus?: string;
  formCustom?: string;
  formPath?: string;
  nodeType?: number;
  nodeRatio?: string | number;
  version?: string | number;
  applyNode?: boolean;
  buttonList?: ButtonList[];
  copyList?: FlowCopyVo[];
  varList?: Record<string, string>;
  businessCode?: string;
  businessTitle?: string;
  categoryName?: string;
  createBy?: string | number;
  createByName?: string;
  assigneeIds?: string;
  assigneeNames?: string;
  approveName?: string;
  processedByName?: string;
}

export interface TaskOperationBo {
  userId?: string | number;
  userIds?: Array<string | number>;
  taskId: string | number;
  message?: string;
  messageType?: string[];
}
