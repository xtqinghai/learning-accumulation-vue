/**
 * @file 路由配置文件
 * @description 定义静态路由、动态路由注册、路由守卫等核心路由逻辑
 */
import { createRouter, createWebHistory } from 'vue-router';
import { useUserStore } from '@/store/user';
import { useMenuStore } from '@/store/menu';
import Layout from '@/layout/MainLayout.vue';
import { buildRoutesFromMenus } from '@/utils/menu-to-routes';
// ==================== 静态路由配置 ====================
/**
 * 静态路由表
 * @description 无需权限验证的基础路由，如登录页、404页等
 */
const staticRoutes = [
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/UserLogin.vue'),
        meta: { title: '登录', hidden: true }
    },
    {
        path: '/',
        name: 'Root',
        component: Layout,
        redirect: '/dashboard',
        meta: { title: '首页', icon: 'Home' },
        children: [
            {
                path: 'dashboard',
                name: 'Dashboard',
                component: () => import('@/views/Dashboard.vue'),
                meta: { title: '首页', icon: 'Odometer' }
            }
        ]
    },
    {
        path: '/404',
        name: 'NotFound',
        component: () => import('@/views/404.vue'),
        meta: { title: '404', hidden: true }
    },
    // 通配符路由 - 必须放在最后
    {
        path: '/:pathMatch(.*)*',
        redirect: '/404'
    }
];
// ==================== 创建路由实例 ====================
const router = createRouter({
    history: createWebHistory(),
    routes: staticRoutes,
    // 滚动行为配置
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }
        return { top: 0 };
    }
});
// ==================== 路由状态标记 ====================
/** 动态路由是否已注册 */
let isDynamicRoutesAdded = false;
/** 是否正在加载动态路由（防止并发） */
let isLoading = false;
// ==================== 路由守卫 ====================
/**
 * 全局前置守卫
 * @description 处理权限验证、动态路由注册、页面跳转逻辑
 */
router.beforeEach(async (to, from, next) => {
    const userStore = useUserStore();
    const menuStore = useMenuStore();
    // 设置页面标题
    if (to.meta?.title) {
        document.title = `${to.meta.title} - h-admin`;
    }
    // ========== 1. 登录页处理 ==========
    if (to.path === '/login') {
        // 已登录用户重定向到首页
        if (userStore.token) {
            return next('/');
        }
        return next();
    }
    // ========== 2. 未登录处理 ==========
    if (!userStore.token) {
        return next({
            path: '/login',
            query: { redirect: to.fullPath } // 保存目标路径，登录后跳转
        });
    }
    // ========== 3. 动态路由已加载，直接放行 ==========
    if (isDynamicRoutesAdded) {
        return next();
    }
    // ========== 4. 防止并发加载 ==========
    if (isLoading) {
        // 延迟重试
        setTimeout(() => next({ ...to, replace: true }), 100);
        return;
    }
    // ========== 5. 加载动态路由 ==========
    try {
        isLoading = true;
        // 确保菜单数据已加载
        if (!menuStore.menus?.length) {
            await menuStore.loadMenus();
        }
        // 生成动态路由
        const dynamicRoutes = buildRoutesFromMenus(menuStore.menus);
        // 开发环境下输出调试信息
        if (import.meta.env.DEV) {
            console.log('[Router] 菜单数据:', menuStore.menus);
            console.log('[Router] 生成的动态路由:', dynamicRoutes);
        }
        // 批量注册动态路由到 Root 下
        dynamicRoutes.forEach(route => {
            if (route.name && !router.hasRoute(route.name)) {
                router.addRoute('Root', route);
                if (import.meta.env.DEV) {
                    console.log('[Router] 注册路由:', route.name, route.path);
                }
            }
        });
        isDynamicRoutesAdded = true;
        isLoading = false;
        // ========== 6. 路由重定向处理 ==========
        // 从根路径跳转到404时，说明是初次访问，重定向到首页
        if (from.path === '/' && to.path === '/404') {
            next('/dashboard');
        }
        else {
            // 重新解析目标路由（因为动态路由已添加）
            next({ ...to, replace: true });
        }
    }
    catch (error) {
        console.error('[Router] 动态路由注册失败:', error);
        // 重置状态
        isLoading = false;
        isDynamicRoutesAdded = false;
        // 清除登录状态并跳转登录页
        userStore.logout();
        next('/login');
    }
});
/**
 * 全局后置钩子
 * @description 可用于进度条关闭、页面统计等
 */
router.afterEach((to, from) => {
    // 可在此处添加页面访问统计等逻辑
});
/**
 * 重置路由状态
 * @description 用于登出时重置动态路由状态
 */
export function resetRouter() {
    isDynamicRoutesAdded = false;
    isLoading = false;
}
export default router;
