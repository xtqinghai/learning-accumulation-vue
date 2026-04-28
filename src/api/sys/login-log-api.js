import request from "@/utils/request";
const LOGINLOG_BASE_URL = "/v1/login-log";
const LoginLogAPI = {
    /** 获取系统登录日志分页数据 */
    getPage(queryParams) {
        return request({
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
    getFormData(id) {
        return request({
            url: `${LOGINLOG_BASE_URL}/${id}/form`,
            method: "get",
        });
    },
    /**
     *  添加系统登录日志
     *
     *  @param data 系统登录日志表单数据
     */
    create(data) {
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
    update(id, data) {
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
    deleteByIds(ids) {
        return request({
            url: `${LOGINLOG_BASE_URL}/${ids}`,
            method: "delete",
        });
    }
};
export default LoginLogAPI;
