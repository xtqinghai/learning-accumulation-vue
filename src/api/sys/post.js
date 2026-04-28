import request from "@/utils/request";
const POST_BASE_URL = "/v1/post";
const PostAPI = {
    /** 获取岗位信息分页数据 */
    getPage(queryParams) {
        return request({
            url: `${POST_BASE_URL}/page`,
            method: "get",
            params: queryParams,
        });
    },
    /**
     * 获取岗位信息表单数据
     *
     * @param id 岗位信息ID
     * @returns 岗位信息表单数据
     */
    getFormData(id) {
        return request({
            url: `${POST_BASE_URL}/${id}/form`,
            method: "get",
        });
    },
    /**
     *  添加岗位信息
     *
     *  @param data 岗位信息表单数据
     */
    create(data) {
        return request({
            url: `${POST_BASE_URL}`,
            method: "post",
            data,
        });
    },
    /**
     * 更新岗位信息
     *
     * @param id 岗位信息ID
     * @param data 岗位信息表单数据
     */
    update(id, data) {
        return request({
            url: `${POST_BASE_URL}/${id}`,
            method: "put",
            data,
        });
    },
    /**
     * 批量删除岗位信息，多个以英文逗号(,)分割
     *
     * @param ids 岗位信息ID字符串，多个以英文逗号(,)分割
     */
    deleteByIds(ids) {
        return request({
            url: `${POST_BASE_URL}/${ids}`,
            method: "delete",
        });
    }
};
export default PostAPI;
