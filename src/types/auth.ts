export type MenuType = 0 | 1 | 2 | 3;

export interface AuthUser {
  id?: number;
  userId?: number;
  username: string;
  nickname?: string;
  avatar?: string;
  email?: string;
  mobile?: string;
  phone?: string;
  deptId?: number | null;
  deptName?: string;
  deptIds?: number[];
  roleId?: number | null;
  roleIds?: number[];
  roleName?: string;
  roles?: string[];
  postId?: number | null;
  postIds?: number[];
  postName?: string;
  mainPostId?: number | null;
  orgId?: number | null;
  orgName?: string;
  status?: number;
  permissions?: string[];
}

export interface SysMenu {
  id: number;
  parentId?: number | null;
  name: string;
  path: string;
  component?: string;
  permission?: string;
  icon?: string;
  sort?: number;
  status?: number;
  type?: MenuType;
  hidden?: boolean;
  children?: SysMenu[];
}
