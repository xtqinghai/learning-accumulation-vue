export interface UserVO {
  userId: string | number;
  userName: string;
  nickName: string;
  deptName?: string;
  phonenumber?: string;
  status?: string | number;
  email?: string;
}

export interface UserQuery extends PageQuery {
  username?: string;
  mobile?: string;
  email?: string;
  status?: string | number;
}

export interface UserRecord {
  id?: number;
  username: string;
  password?: string;
  nickname: string;
  mobile?: string;
  email?: string;
  deptId?: number | null;
  deptName?: string;
  roleId?: number | null;
  roleName?: string;
  postId?: number | null;
  postName?: string;
  roleIds?: number[];
  status: number;
  createTime?: string | number;
  updateTime?: string | number;
}

export interface ChangePasswordPayload {
  userId: number;
  newPassword: string;
}
