/**
 * @file 用户状态管理
 * @description 管理用户登录状态、权限、菜单等核心用户数据
 */
import { defineStore } from 'pinia';
import { loginApi, meApi } from '@/api/auth';
import router, { resetRouter } from '@/router';
// ==================== Store 定义 ====================
export const useUserStore = defineStore('user', {
    // ==================== 状态 ====================
    state: () => ({
        token: localStorage.getItem('token') || '',
        user: null,
        menus: [],
        permissions: new Set()
    }),
    // ==================== 计算属性 ====================
    getters: {
        /** 是否已登录 */
        isLoggedIn: (state) => !!state.token,
        /** 用户信息（别名，兼容旧代码） */
        userInfo: (state) => state.user,
        /** 用户名 */
        username: (state) => state.user?.username || '',
        /** 权限列表（数组形式） */
        permissionList: (state) => Array.from(state.permissions)
    },
    // ==================== 操作 ====================
    actions: {
        /**
         * 用户登录
         * @param credentials - 登录凭证
         * @returns Promise<void>
         */
        async login(credentials) {
            try {
                const data = await loginApi(credentials);
                // 保存登录状态
                this.token = data.token;
                this.user = data.user;
                this.menus = data.menus || [];
                // 持久化 Token
                localStorage.setItem('token', data.token);
                // 构建权限集合
                this.buildPermissions();
                // 跳转到首页或目标页
                const redirect = router.currentRoute.value.query.redirect;
                await router.replace(redirect || '/');
            }
            catch (error) {
                console.error('[User] 登录失败:', error);
                throw error;
            }
        },
        /**
         * 获取当前用户信息
         * @description 用于刷新页面后恢复用户状态
         */
        async fetchMe() {
            try {
                const resp = await meApi();
                const payload = resp.data;
                this.user = payload.user;
                // 更新权限
                const perms = payload.permissions || [];
                this.permissions = new Set(perms);
            }
            catch (error) {
                console.error('[User] 获取用户信息失败:', error);
                this.logout();
                throw error;
            }
        },
        /**
         * 构建权限集合
         * @description 从菜单树中递归提取所有权限标识
         */
        buildPermissions() {
            const perms = [];
            const extractPerms = (menus) => {
                for (const menu of menus) {
                    if (menu.permission) {
                        perms.push(menu.permission);
                    }
                    if (menu.children?.length) {
                        extractPerms(menu.children);
                    }
                }
            };
            extractPerms(this.menus);
            this.permissions = new Set(perms);
        },
        /**
         * 检查是否拥有指定权限
         * @param perm - 权限标识
         * @returns 是否拥有权限
         * @example
         * ```ts
         * if (userStore.hasPermission('sys:user:add')) {
         *   // 显示添加按钮
         * }
         * ```
         */
        hasPermission(perm) {
            // 超级管理员拥有所有权限
            if (this.permissions.has('*:*:*')) {
                return true;
            }
            return this.permissions.has(perm);
        },
        /**
         * 检查是否拥有任一权限
         * @param perms - 权限标识数组
         * @returns 是否拥有任一权限
         */
        hasAnyPermission(perms) {
            return perms.some(perm => this.hasPermission(perm));
        },
        /**
         * 检查是否拥有所有权限
         * @param perms - 权限标识数组
         * @returns 是否拥有所有权限
         */
        hasAllPermissions(perms) {
            return perms.every(perm => this.hasPermission(perm));
        },
        /**
         * 用户登出
         * @description 清除所有用户状态并跳转登录页
         */
        logout() {
            // 清除状态
            this.token = '';
            this.user = null;
            this.menus = [];
            this.permissions.clear();
            // 清除持久化数据
            localStorage.removeItem('token');
            // 重置路由状态
            resetRouter();
            // 跳转登录页
            router.replace('/login');
        },
        /**
         * 更新用户信息
         * @param userInfo - 部分用户信息
         */
        updateUserInfo(userInfo) {
            if (this.user) {
                this.user = { ...this.user, ...userInfo };
            }
        }
    }
});
