import request from "@/utils/request";

const POST_BASE_URL = "/v1/post";

const PostAPI = {
  /** 获取岗位信息分页数据 */
  getPage(queryParams?: PostPageQuery) {
    return request<any, PageResult<PostPageVO[]>>({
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
  getFormData(id: number) {
    return request<any, PostForm>({
      url: `${POST_BASE_URL}/${id}/form`,
      method: "get",
    });
  },

  /**
   *  添加岗位信息
   *
   *  @param data 岗位信息表单数据
   */
  create(data: PostForm) {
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
  update(id: string, data: PostForm) {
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
  deleteByIds(ids: string) {
    return request({
      url: `${POST_BASE_URL}/${ids}`,
      method: "delete",
    });
  }
}

export default PostAPI;

/** 岗位信息分页查询参数 */
export interface PostPageQuery extends PageQuery {
  /** 岗位名称 */
  postName?: string;
}

/** 岗位信息表单对象 */
export interface PostForm {
  /** 岗位ID */
  id?:  number;
  /** 部门 */
  deptId?:  number;
  /** 岗位编码 */
  postCode?:  string;
  /** 岗位类别编码 */
  postCategory?:  string;
  /** 岗位名称 */
  postName?:  string;
  /** 显示顺序 */
  postSort?:  number;
  /** 状态（0正常 1停用） */
  status?:  string;
  /** 创建部门 */
  createDept?:  number;
  /** 创建者 */
  createBy?:  number;
  /** 创建时间 */
  createTime?:  Date;
  /** 更新者 */
  updateBy?:  number;
  /** 更新时间 */
  updateTime?:  Date;
  /** 备注 */
  remark?:  string;
}

/** 岗位信息分页对象 */
export interface PostPageVO {
  /** 岗位ID */
  id?: number;
  /** 部门 */
  deptId?: number;
  /** 岗位编码 */
  postCode?: string;
  /** 岗位类别编码 */
  postCategory?: string;
  /** 岗位名称 */
  postName?: string;
  /** 显示顺序 */
  postSort?: number;
  /** 状态（0正常 1停用） */
  status?: string;
  /** 创建部门 */
  createDept?: number;
  /** 创建者 */
  createBy?: number;
  /** 创建时间 */
  createTime?: Date;
  /** 更新者 */
  updateBy?: number;
  /** 更新时间 */
  updateTime?: Date;
  /** 备注 */
  remark?: string;
}
