export interface FlwFormQuery extends PageQuery {
  formName?: string;
  formCode?: string;
  isPublish?: number;
  formType?: number;
}

export interface FlwFormVO {
  id: string | number;
  formCode: string;
  formName: string;
  version?: string;
  isPublish?: number;
  formType?: number;
  formPath?: string;
  formContent?: string;
  ext?: string;
  createTime?: string | Date;
  updateTime?: string | Date;
}

export interface FlwFormForm {
  id?: string | number;
  formCode: string;
  formName: string;
  version?: string;
  isPublish?: number;
  formType?: number;
  formPath?: string;
  formContent?: string;
  ext?: string;
}
