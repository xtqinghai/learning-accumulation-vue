import request from "@/utils/request";

const FLOW_EXECUTE_BASE_URL = "/flow/execute";

const FlowExecuteAPI = {
  /**
   * 查询待办任务列表
   *
   * @param queryParams 查询参数
   * @returns 待办任务分页列表
   */
  toDoPage(queryParams: TaskPageQuery) {
    return request<any, PageResult<TaskVO[]>>({
      url: `${FLOW_EXECUTE_BASE_URL}/toDoPage`,
      method: "get",
      params: queryParams,
    });
  },

  /**
   * 查询已办任务列表
   *
   * @param queryParams 查询参数
   * @returns 已办任务分页列表
   */
  donePage(queryParams: TaskPageQuery) {
    return request<any, PageResult<TaskVO[]>>({
      url: `${FLOW_EXECUTE_BASE_URL}/donePage`,
      method: "get",
      params: queryParams,
    });
  },

  /**
   * 查询抄送任务列表
   *
   * @param queryParams 查询参数
   * @returns 抄送任务分页列表
   */
  copyPage(queryParams: TaskPageQuery) {
    return request<any, PageResult<TaskVO[]>>({
      url: `${FLOW_EXECUTE_BASE_URL}/copyPage`,
      method: "get",
      params: queryParams,
    });
  },

  /**
   * 查询指定流程实例的已办任务列表
   *
   * @param instanceId 流程实例ID
   * @returns 已办任务列表
   */
  doneList(instanceId: string) {
    return request<any, TaskVO[]>({
      url: `${FLOW_EXECUTE_BASE_URL}/doneList/${instanceId}`,
      method: "get",
    });
  },

  /**
   * 查询跳转任意节点列表
   *
   * @param instanceId 流程实例ID
   * @returns 可跳转节点列表
   */
  anyNodeList(instanceId: string) {
    return request<any, NodeVO[]>({
      url: `${FLOW_EXECUTE_BASE_URL}/anyNodeList/${instanceId}`,
      method: "get",
    });
  },

  /**
   * 任务交互操作（转办|加签|委派|减签）
   *
   * @param taskId 任务ID
   * @param assigneePermission 处理人权限信息
   * @param operatorType 操作类型（1:转办,2:加签,3:委派,4:减签）
   * @returns 操作结果
   */
  interactiveType(taskId: string, assigneePermission: string | string[], operatorType: number) {
    return request<any, ApiResponse>({
      url: `${FLOW_EXECUTE_BASE_URL}/interactiveType`,
      method: "post",
      params: {
        taskId,
        addHandlers: assigneePermission,
        operatorType,
      },
    });
  },

  /**
   * 根据任务ID查询任务详情
   *
   * @param taskId 任务ID
   * @returns 任务详情
   */
  getTaskById(taskId: string) {
    return request<any, TaskVO>({
      url: `${FLOW_EXECUTE_BASE_URL}/getTaskById/${taskId}`,
      method: "get",
    });
  },

  /**
   * 激活流程实例
   *
   * @param instanceId 流程实例ID
   * @returns 操作结果
   */
  active(instanceId: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_EXECUTE_BASE_URL}/active/${instanceId}`,
      method: "get",
    });
  },

  /**
   * 挂起流程实例
   *
   * @param instanceId 流程实例ID
   * @returns 操作结果
   */
  unActive(instanceId: string) {
    return request<any, ApiResponse>({
      url: `${FLOW_EXECUTE_BASE_URL}/unActive/${instanceId}`,
      method: "get",
    });
  },

  /**
   * 查询用户列表（用于转办|加签|委派|减签）
   *
   * @param queryParams 查询参数
   * @returns 用户分页列表
   */
  interactiveTypeSysUser(queryParams: SysUserQuery) {
    return request<any, PageResult<SysUserVO[]>>({
      url: `${FLOW_EXECUTE_BASE_URL}/interactiveTypeSysUser`,
      method: "get",
      params: queryParams,
    });
  },
};

export default FlowExecuteAPI;

/** 通用API响应接口 */
export interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

/** 通用分页查询接口 */
export interface PageQuery {
  pageNum?: number;
  pageSize?: number;
}

/** 通用分页结果接口 */
export interface PageResult<T = any> {
  list: T;
  total: number;
  pageNum?: number;
  pageSize?: number;
  pages?: number;
}

/** 任务分页查询参数 */
export interface TaskPageQuery extends PageQuery {
  /** 流程名称 */
  flowName?: string;
  /** 任务名称 */
  taskName?: string;
  /** 创建时间范围 */
  createTime?: [string, string];
  /** 处理人 */
  assignee?: string;
  /** 流程实例ID */
  instanceId?: string;
  /** 状态 */
  status?: number;
}

/** 任务信息VO */
export interface TaskVO {
  /** 任务ID */
  id?: string;
  /** 引擎任务ID */
  taskId?: string;
  /** 流程实例ID */
  instanceId?: string;
  /** 流程定义ID */
  flowId?: string;
  /** 流程编码 */
  flowCode?: string;
  /** 流程名称 */
  flowName?: string;
  /** 任务名称 */
  taskName?: string;
  /** 处理人ID */
  assignee?: string;
  /** 处理人姓名 */
  assigneeName?: string;
  /** 创建人ID */
  creator?: string;
  /** 创建人姓名 */
  creatorName?: string;
  /** 创建时间 */
  createTime?: string;
  /** 完成时间 */
  endTime?: string;
  /** 状态 */
  status?: number;
  /** 表单ID */
  formId?: string;
  /** 表单数据 */
  formData?: string;
  /** 任务意见 */
  taskComment?: string;
}

/** 流程节点VO */
export interface NodeVO {
  /** 节点ID */
  nodeId?: string;
  /** 节点名称 */
  nodeName?: string;
  /** 节点类型 */
  nodeType?: number;
  /** 是否可跳过 */
  isSkip?: boolean;
}

/** 用户查询参数 */
export interface SysUserQuery extends PageQuery {
  /** 搜索关键字 */
  keyword?: string;
  /** 部门ID */
  deptId?: string;
  /** 角色ID */
  roleId?: string;
  /** 状态 */
  status?: number;
}

/** 用户信息VO */
export interface SysUserVO {
  /** 用户ID */
  id?: string;
  /** 用户名 */
  username?: string;
  /** 真实姓名 */
  realName?: string;
  /** 部门ID */
  deptId?: string;
  /** 部门名称 */
  deptName?: string;
  /** 手机号 */
  mobile?: string;
  /** 头像 */
  avatar?: string;
  /** 状态 */
  status?: number;
}
