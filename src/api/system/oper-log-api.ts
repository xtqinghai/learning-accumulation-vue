import request from "@/utils/request";

const OPERLOG_BASE_URL = "/v1/oper-log";

const OperLogAPI = {
    /** 获取系统操作日志分页数据 */
    getPage(queryParams?: OperLogPageQuery) {
        return request<any, PageResult<OperLogPageVO[]>>({
            url: `${OPERLOG_BASE_URL}/page`,
            method: "get",
            params: queryParams,
        });
    },
    /**
     * 获取系统操作日志表单数据
     *
     * @param id 系统操作日志ID
     * @returns 系统操作日志表单数据
     */
    getFormData(id: number) {
        return request<any, OperLogForm>({
            url: `${OPERLOG_BASE_URL}/${id}/form`,
            method: "get",
        });
    },

    /**
     *  添加系统操作日志
     *
     *  @param data 系统操作日志表单数据
     */
    create(data: OperLogForm) {
        return request({
            url: `${OPERLOG_BASE_URL}`,
            method: "post",
            data,
        });
    },

    /**
     * 更新系统操作日志
     *
     * @param id 系统操作日志ID
     * @param data 系统操作日志表单数据
     */
     update(id: string, data: OperLogForm) {
        return request({
            url: `${OPERLOG_BASE_URL}/${id}`,
            method: "put",
            data,
        });
    },

    /**
     * 批量删除系统操作日志，多个以英文逗号(,)分割
     *
     * @param ids 系统操作日志ID字符串，多个以英文逗号(,)分割
     */
     deleteByIds(ids: string) {
        return request({
            url: `${OPERLOG_BASE_URL}/${ids}`,
            method: "delete",
        });
    }
}

export default OperLogAPI;

/** 系统操作日志分页查询参数 */
export interface OperLogPageQuery extends PageQuery {
    /** 模块名称 */
    module?: string;
    /** 方法名 */
    method?: string;
    /** 请求方式 */
    requestMethod?: string;
}

/** 系统操作日志表单对象 */
export interface OperLogForm {
    /** 模块名称 */
    module?:  string;
    /** 操作类型 */
    type?:  string;
    /** 方法名 */
    method?:  string;
    /** 请求方式 */
    requestMethod?:  string;
    /** 操作人 */
    operName?:  string;
    /** 操作IP */
    operIp?:  string;
    /** 请求URL */
    operUrl?:  string;
    /** 请求参数 */
    operParam?:  string;
    /** 返回结果 */
    jsonResult?:  string;
    /** 0失败 1成功 */
    status?:  number;
    /** 错误信息 */
    errorMsg?:  string;
    /** 操作时间 */
    operTime?:  Date;
}

/** 系统操作日志分页对象 */
export interface OperLogPageVO {
    /** 模块名称 */
    module?: string;
    /** 操作类型 */
    type?: string;
    /** 方法名 */
    method?: string;
    /** 请求方式 */
    requestMethod?: string;
    /** 操作人 */
    operName?: string;
    /** 操作IP */
    operIp?: string;
    /** 请求URL */
    operUrl?: string;
    /** 请求参数 */
    operParam?: string;
    /** 返回结果 */
    jsonResult?: string;
    /** 0失败 1成功 */
    status?: number;
    /** 错误信息 */
    errorMsg?: string;
    /** 操作时间 */
    operTime?: Date;
}
