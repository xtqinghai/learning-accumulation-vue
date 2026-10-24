import request from "@/utils/request";

const CMSCONTENT_BASE_URL = "/v1/cms-content";

const CmsContentAPI = {
    /** 获取系统内容管理分页数据 */
    getPage(queryParams?: CmsContentPageQuery) {
        return request<any, PageResult<CmsContentPageVO[]>>({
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
    getFormData(id: number) {
        return request<any, CmsContentForm>({
            url: `${CMSCONTENT_BASE_URL}/${id}/form`,
            method: "get",
        });
    },

    /**
     *  添加系统内容管理
     *
     *  @param data 系统内容管理表单数据
     */
    create(data: CmsContentForm) {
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
     update(id: number, data: CmsContentForm) {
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
     deleteByIds(ids: string) {
        return request({
            url: `${CMSCONTENT_BASE_URL}/${ids}`,
            method: "delete",
        });
    }
}

export default CmsContentAPI;

/** 系统内容管理分页查询参数 */
export interface CmsContentPageQuery extends PageQuery {
    /** 内容类型 */
    type?: string;
    /** 标题 */
    title?: string;
    /** 摘要 */
    summary?: string;
    /** top */
    top?: number;
}

/** 系统内容管理表单对象 */
export interface CmsContentForm {
    /** 主键 */
    id?: number;
    /** 内容类型 */
    type?:  string;
    /** 标题 */
    title?:  string;
    /** 摘要 */
    summary?:  string;
    /** 正文（HTML） */
    content?:  string;
    /** 0-草稿 1-发布 */
    status?:  number;
    /** 排序 */
    sort?:  number;
    /** 发布时间 */
    publishTime?:  Date;
    /** 创建人 */
    creator?:  string;
    /** 创建时间 */
    createTime?:  Date;
    /** 更新时间 */
    updateTime?:  Date;
    /** 是否置顶：0 否，1 是 */
    top?:  number;
}

/** 系统内容管理分页对象 */
export interface CmsContentPageVO {
    /** 主键 */
    id?: number;
    /** 内容类型 */
    type?: string;
    /** 标题 */
    title?: string;
    /** 摘要 */
    summary?: string;
    /** 正文（HTML） */
    content?: string;
    /** 0-草稿 1-发布 */
    status?: number;
    /** 排序 */
    sort?: number;
    /** 发布时间 */
    publishTime?: Date;
    /** 创建人 */
    creator?: string;
    /** 创建时间 */
    createTime?: Date;
    /** 更新时间 */
    updateTime?: Date;
    /** 是否置顶：0 否，1 是 */
    top?:  number;
}
