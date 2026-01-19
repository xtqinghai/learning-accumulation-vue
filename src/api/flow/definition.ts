import request from "@/utils/request";

// 流程定义基础URL（统一管理，便于后续维护）
const FLOW_DEF_BASE_URL = "/flow/definition";
// 已发布表单定义URL（单独定义，与基础URL区分）
const PUBLISHED_FORM_URL = "/warm-flow/published-form";

/**
 * 流程定义相关API（统一对象封装，规范接口调用）
 */
const FlowDefinitionAPI = {
  /**
   * 查询流程定义分页列表
   *
   * @param queryParams 流程定义查询参数（含分页）
   * @returns 流程定义分页结果（列表数据+总条数）
   */
  listDefinition(queryParams: FlowDefPageQuery) {
    return request<any, PageResult<FlowDefinitionVO[]>>({
      url: `${FLOW_DEF_BASE_URL}/list`,
      method: "get",
      params: queryParams,
    });
  },

  /**
   * 查询流程定义详情
   *
   * @param id 流程定义ID
   * @returns 流程定义完整信息（含XML内容、发布状态等）
   */
  getDefinition(id: string) {
    return request<any, FlowDefinitionVO>({
      url: `${FLOW_DEF_BASE_URL}/${id}`,
      method: "get",
    });
  },

  /**
   * 保存流程定义XML字符串
   *
   * @param data XML保存参数（含流程ID和XML内容）
   * @returns 操作结果（成功/失败状态）
   */
  saveXml(data: XmlSaveForm) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/saveXml`,
      method: "post",
      data,
    });
  },

  /**
   * 导出流程定义（含XML、流程图等资源）
   *
   * @param id 流程定义ID
   * @returns 导出文件流（Blob类型，用于下载）
   */
  exportDefinition(id: string) {
    return request<any, Blob>({
      url: `${FLOW_DEF_BASE_URL}/exportDefinition/${id}`,
      method: "get",
      responseType: "blob", // 明确响应类型为二进制流
    });
  },

  /**
   * 获取流程定义XML字符串
   *
   * @param id 流程定义ID
   * @returns 流程定义的XML原始字符串
   */
  xmlString(id: string) {
    return request<any, ApiResponse<string>>({
      url: `${FLOW_DEF_BASE_URL}/xmlString/${id}`,
      method: "get",
    });
  },

  /**
   * 新增流程定义
   *
   * @param data 流程定义表单数据（含编码、名称、XML等）
   * @returns 操作结果（含新增流程的ID）
   */
  addDefinition(data: FlowDefinitionForm) {
    return request<any, ApiResponse>({
      url: FLOW_DEF_BASE_URL,
      method: "post",
      data,
    });
  },

  /**
   * 修改流程定义
   *
   * @param data 流程定义表单数据（含ID、更新后的编码/名称/XML等）
   * @returns 操作结果（成功/失败状态）
   */
  updateDefinition(data: FlowDefinitionForm) {
    return request<any, ApiResponse>({
      url: FLOW_DEF_BASE_URL,
      method: "put",
      data,
    });
  },

  /**
   * 删除流程定义
   *
   * @param id 流程定义ID（支持单个ID）
   * @returns 操作结果（成功/失败状态）
   */
  delDefinition(id: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/${id}`,
      method: "delete",
    });
  },

  /**
   * 发布流程定义（发布后可发起流程实例）
   *
   * @param id 流程定义ID
   * @returns 操作结果（发布状态变更结果）
   */
  publish(id: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/publish/${id}`,
      method: "get",
    });
  },

  /**
   * 取消发布流程定义（取消后不可发起新实例）
   *
   * @param id 流程定义ID
   * @returns 操作结果（发布状态变更结果）
   */
  unPublish(id: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/unPublish/${id}`,
      method: "get",
    });
  },

  /**
   * 复制流程定义（生成新的流程定义，基于原定义修改）
   *
   * @param id 源流程定义ID
   * @returns 操作结果（含复制后的新流程ID）
   */
  copyDef(id: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/copyDef/${id}`,
      method: "get",
    });
  },

  /**
   * 激活流程定义（激活后可正常使用）
   *
   * @param definitionId 流程定义ID
   * @returns 操作结果（激活状态变更结果）
   */
  activeDefinition(definitionId: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/active/${definitionId}`,
      method: "get",
    });
  },

  /**
   * 挂起流程定义（挂起后不可使用，仅保留数据）
   *
   * @param definitionId 流程定义ID
   * @returns 操作结果（挂起状态变更结果）
   */
  unActiveDefinition(definitionId: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_DEF_BASE_URL}/unActive/${definitionId}`,
      method: "get",
    });
  },

  /**
   * 查询已发布表单定义列表
   *
   * @returns 已发布表单定义列表（用于流程关联表单）
   */
  publishedList() {
    return request<any, PublishedFormVO[]>({
      url: PUBLISHED_FORM_URL,
      method: "get",
    });
  },
  /**
   * 导出
   *
   * @param queryParams 查询参数
   */
  export(definitionId: string) {
    return request({
      url: `${FLOW_DEF_BASE_URL}/exportDefinition/${definitionId}`,
      method: "post",
      responseType: "blob",
    });
  },
};

export default FlowDefinitionAPI;

/**
 * 通用API响应接口（与UserAPI模板保持一致，若项目已全局定义可删除）
 */
export interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

/**
 * 通用分页查询接口（与UserAPI模板保持一致，若项目已全局定义可删除）
 */
export interface PageQuery {
  pageNum?: number; // 页码（默认1）
  pageSize?: number; // 每页条数（默认10）
}

/**
 * 通用分页结果接口（与UserAPI模板保持一致，若项目已全局定义可删除）
 */
// export interface PageResult<T = any> {
//   data: T; // 分页数据列表
//   total: number; // 总条数
//   pageNum?: number; // 当前页码
//   pageSize?: number; // 每页条数
//   pages?: number; // 总页数
// }

/**
 * 流程定义分页查询参数接口
 */
export interface FlowDefPageQuery extends PageQuery {
  flowCode?: string; // 流程编码（模糊查询）
  flowName?: string; // 流程名称（模糊查询）
  status?: number; // 流程状态（1：启用；0：禁用；2：已发布；3：未发布）
  createTime?: [string, string]; // 创建时间范围（开始时间，结束时间）
  deploymentId?: string; // 部署ID（精确查询）
}

/**
 * 流程定义详情VO（用于列表展示、详情查询）
 */
export interface FlowDefinitionVO {
  id?: string; // 流程定义ID（主键）
  flowCode?: string; // 流程编码（唯一）
  flowName?: string; // 流程名称
  xmlContent?: string; // 流程XML内容
  deploymentId?: string; // 部署ID（发布后生成）
  processDefinitionId?: string; // 引擎流程定义ID（如Activiti的ID）
  version?: number; // 流程版本号
  status?: number; // 状态（1：启用；0：禁用）
  publishStatus?: number; // 发布状态（2：已发布；3：未发布）
  createTime?: string; // 创建时间（格式：yyyy-MM-dd HH:mm:ss）
  updateTime?: string; // 更新时间（格式：yyyy-MM-dd HH:mm:ss）
  createBy?: string; // 创建人ID
  createByName?: string; // 创建人名称
  formId?: string; // 关联表单ID（用于流程启动时加载表单）
  formName?: string; // 关联表单名称
}

/**
 * 流程定义表单数据（用于新增、修改流程定义）
 */
export interface FlowDefinitionForm {
  id?: string; // 流程定义ID（修改时必传，新增时不传）
  flowCode: string; // 流程编码（必传，唯一）
  flowName: string; // 流程名称（必传）
  xmlContent?: string; // 流程XML内容（设计后必传）
  status?: number; // 状态（1：启用；0：禁用，默认1）
  formId?: string; // 关联表单ID（可选）
}

/**
 * XML保存参数接口（用于单独保存流程XML内容）
 */
export interface XmlSaveForm {
  id: string; // 流程定义ID（必传）
  xmlContent: string; // 最新XML内容（必传）
}

/**
 * 已发布表单定义VO（用于流程关联表单的选项列表）
 */
export interface PublishedFormVO {
  formId?: string; // 表单ID（主键）
  formCode?: string; // 表单编码（唯一）
  formName?: string; // 表单名称（展示用）
  publishTime?: string; // 发布时间（格式：yyyy-MM-dd HH:mm:ss）
  formType?: number; // 表单类型（1：普通表单；2：动态表单）
}
