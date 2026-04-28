import request from "@/utils/request";
const CMSCONTENT_BASE_URL = "/v1/cms-content";
const CmsContentAPI = {
    /** 获取系统内容管理分页数据 */
    getPage(queryParams) {
        return request({
            url: `${CMSCONTENT_BASE_URL}/page`,
            method: "get",
            params: queryParams,
        });
    },
    /**
     * 获取系统内容管理表单数据
     *
     * @param id 系统内容管理ID
     * @returns 系统内容管理表单数据
     */
    getFormData(id) {
        return request({
            url: `${CMSCONTENT_BASE_URL}/${id}/form`,
            method: "get",
        });
    },
    /**
     *  添加系统内容管理
     *
     *  @param data 系统内容管理表单数据
     */
    create(data) {
        return request({
            url: `${CMSCONTENT_BASE_URL}`,
            method: "post",
            data,
        });
    },
    /**
     * 更新系统内容管理
     *
     * @param id 系统内容管理ID
     * @param data 系统内容管理表单数据
     */
    update(id, data) {
        return request({
            url: `${CMSCONTENT_BASE_URL}/${id}`,
            method: "put",
            data,
        });
    },
    /**
     * 批量删除系统内容管理，多个以英文逗号(,)分割
     *
     * @param ids 系统内容管理ID字符串，多个以英文逗号(,)分割
     */
    deleteByIds(ids) {
        return request({
            url: `${CMSCONTENT_BASE_URL}/${ids}`,
            method: "delete",
        });
    }
};
export default CmsContentAPI;
