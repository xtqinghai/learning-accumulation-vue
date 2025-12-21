import request from "@/utils/request";

const LOGINLOG_BASE_URL = "/v1/login-log";

const LoginLogAPI = {
    /** 获取系统登录日志分页数据 */
    getPage(queryParams?: LoginLogPageQuery) {
        return request<any, PageResult<LoginLogPageVO[]>>({
            url: `${LOGINLOG_BASE_URL}/page`,
            method: "get",
            params: queryParams,
        });
    },
    /**
     * 获取系统登录日志表单数据
     *
     * @param id 系统登录日志ID
     * @returns 系统登录日志表单数据
     */
    getFormData(id: number) {
        return request<any, LoginLogForm>({
            url: `${LOGINLOG_BASE_URL}/${id}/form`,
            method: "get",
        });
    },

    /**
     *  添加系统登录日志
     *
     *  @param data 系统登录日志表单数据
     */
    create(data: LoginLogForm) {
        return request({
            url: `${LOGINLOG_BASE_URL}`,
            method: "post",
            data,
        });
    },

    /**
     * 更新系统登录日志
     *
     * @param id 系统登录日志ID
     * @param data 系统登录日志表单数据
     */
     update(id: string, data: LoginLogForm) {
        return request({
            url: `${LOGINLOG_BASE_URL}/${id}`,
            method: "put",
            data,
        });
    },

    /**
     * 批量删除系统登录日志，多个以英文逗号(,)分割
     *
     * @param ids 系统登录日志ID字符串，多个以英文逗号(,)分割
     */
     deleteByIds(ids: string) {
        return request({
            url: `${LOGINLOG_BASE_URL}/${ids}`,
            method: "delete",
        });
    }
}

export default LoginLogAPI;

/** 系统登录日志分页查询参数 */
export interface LoginLogPageQuery extends PageQuery {
    /** 用户名 */
    username?: string;
}

/** 系统登录日志表单对象 */
export interface LoginLogForm {
    /** 用户名 */
    username?:  string;
    /** 登录IP */
    ip?:  string;
    /** IP归属地 */
    location?:  string;
    /** 浏览器 */
    browser?:  string;
    /** 操作系统 */
    os?:  string;
    /** 0失败 1成功 */
    status?:  number;
    /** 提示信息 */
    msg?:  string;
    /** 登录时间 */
    loginTime?:  Date;
}

/** 系统登录日志分页对象 */
export interface LoginLogPageVO {
    /** 用户名 */
    username?: string;
    /** 登录IP */
    ip?: string;
    /** IP归属地 */
    location?: string;
    /** 浏览器 */
    browser?: string;
    /** 操作系统 */
    os?: string;
    /** 0失败 1成功 */
    status?: number;
    /** 提示信息 */
    msg?: string;
    /** 登录时间 */
    loginTime?: Date;
}
