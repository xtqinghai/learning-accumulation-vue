import { defineStore } from 'pinia';
import { loginApi, meApi } from '@/api/auth';
import type { LoginMe, LoginResp } from '@/api/auth';
import router, { resetRouter } from '@/router';
import { useMenuStore } from '@/store/menu';
import type { AuthUser, SysMenu } from '@/types/auth';
import { removeToken, setToken, syncWarmFlowToken } from '@/utils/auth';
import { saveSessionMeta } from '@/utils/session';

interface UserState {
  token: string;
  user: AuthUser | null;
  menus: SysMenu[];
  permissions: Set<string>;
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: localStorage.getItem('token') || '',
    user: null,
    menus: [],
    permissions: new Set<string>()
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    userInfo: (state) => state.user,
    username: (state) => state.user?.username || '',
    permissionList: (state) => Array.from(state.permissions)
  },

  actions: {
    async login(credentials: { username: string; password: string }) {
      try {
        const data: LoginResp = await loginApi(credentials);
        this.token = data.token;
        this.user = null;
        this.menus = [];
        this.permissions = new Set<string>();

        setToken(data.token);
        saveSessionMeta(data.expiresInSeconds, data.activeTimeoutSeconds);
        syncWarmFlowToken(data.token);

        await this.fetchMe();

        const redirect = router.currentRoute.value.query.redirect as string;
        await router.replace(redirect || '/');
      } catch (error) {
        console.error('[User] 登录失败:', error);
        throw error;
      }
    },

    async fetchMe() {
      try {
        const payload: LoginMe = await meApi();
        const menus = payload.menus || [];

        this.user = payload.user;
        this.menus = menus;
        this.permissions = new Set(payload.permissions || []);
        saveSessionMeta(undefined, payload.activeTimeoutSeconds);
        syncWarmFlowToken(this.token);

        useMenuStore().setMenus(menus);
      } catch (error) {
        console.error('[User] 获取用户信息失败:', error);
        this.logout();
        throw error;
      }
    },

    hasPermission(perm: string): boolean {
      if (this.permissions.has('*:*:*')) {
        return true;
      }
      return this.permissions.has(perm);
    },

    hasAnyPermission(perms: string[]): boolean {
      return perms.some((perm) => this.hasPermission(perm));
    },

    hasAllPermissions(perms: string[]): boolean {
      return perms.every((perm) => this.hasPermission(perm));
    },

    logout(redirectToLogin = true) {
      const menuStore = useMenuStore();

      this.token = '';
      this.user = null;
      this.menus = [];
      this.permissions = new Set<string>();
      menuStore.clearMenus();

      removeToken();
      resetRouter();
      if (redirectToLogin) {
        void router.replace('/login');
      }
    },

    updateUserInfo(userInfo: Partial<AuthUser>) {
      if (this.user) {
        this.user = { ...this.user, ...userInfo };
      }
    }
  }
});
