export interface SysUser {
  id: number;
  username: string;
  nickname?: string;
  deptId?: number;
  // ...
}

export interface SysMenu {
  id: number;
  parentId?: number;
  name: string;
  path: string;
  component?: string;
  permission?: string;
  type?: number; // 0 dir 1 menu 2 button
  children?: SysMenu[];
}
