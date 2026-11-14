export interface FlowDefinitionQuery extends PageQuery {
  flowCode?: string;
  flowName?: string;
  category?: string | number;
  isPublish?: number;
}

export interface FlowDefinitionVo {
  id: string | number;
  flowName?: string;
  flowCode?: string;
  formPath?: string;
  formCustom?: string;
  category?: string | number;
  categoryName?: string;
  version?: string | number;
  isPublish?: number;
  activityStatus?: number;
  createTime?: string | Date;
  updateTime?: string | Date;
  ext?: string;
}

export interface FlowDefinitionForm {
  id?: string | number;
  flowName?: string;
  flowCode?: string;
  category?: string | number;
  ext?: string;
  formPath?: string;
  formCustom?: string;
  modelValue?: string;
  activityStatus?: number;
}

export interface DefinitionXmlVO {
  xml?: string[];
  xmlStr?: string;
}
