import { defineStore } from 'pinia';
import { loginApi, meApi } from '@/api/auth'
import type { LoginResp } from '@/api/auth'
import type { LoginMe } from '@/api/auth'
import router from '@/router';
// import { SysMenu, SysUser } from '@/types/auth';
import { buildRoutesFromMenus } from '@/utils/menu-to-routes';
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
export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    user: null as SysUser | null,
    menus: [] as SysMenu[],
    permissions: new Set<string>(),
  }),
  actions: {
    async login(credentials: { username: string; password: string }) {
      const data: LoginResp = await loginApi(credentials);
      this.token = data.token;
      this.user = data.user;
      this.menus = data.menus;
      localStorage.setItem('token', data.token);

      this.buildPermissions();
      // this.registerRoutes();
      await router.replace('/');
    },

    async fetchMe() {
      try {
        const resp: LoginMe = await meApi();
        const payload = resp.data;
        this.user = payload.user;
        const perms: string[] = payload.permissions || [];
        this.permissions = new Set(perms);
      } catch {
        this.logout();
      }
    },

    buildPermissions() {
      const perms: string[] = [];
      const dfs = (ms: SysMenu[]) => {
        for (const m of ms) {
          if (m.permission) perms.push(m.permission);
          if (m.children) dfs(m.children);
        }
      };
      dfs(this.menus);
      this.permissions = new Set(perms);
    },

    registerRoutes() {
      const routes = buildRoutesFromMenus(this.menus);
      routes.forEach(r => router.addRoute(r)); // 动态注册
    },

    hasPermission(perm: string) {
      return this.permissions.has(perm);
    },

    logout() {
      this.token = '';
      this.user = null;
      this.menus = [];
      this.permissions.clear();
      localStorage.removeItem('token');
      router.replace('/login');
    },
  },
});
