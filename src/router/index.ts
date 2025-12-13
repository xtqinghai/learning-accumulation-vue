// src/router.ts
import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useUserStore } from '@/store/user';
import { useMenuStore } from '@/store/menu';
import Layout from '@/layout/MainLayout.vue';
// 导入唯一的菜单转路由工具函数
import { buildRoutesFromMenus } from '@/utils/menu-to-routes';

// 静态路由（仅保留核心静态路由，无动态逻辑）
const staticRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/UserLogin.vue'),
  },
  {
    path: '/',
    name: 'Root',
    component: Layout,
    redirect: '/dashboard',
    meta: {
      title: '首页',
      icon: 'Home'
    },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
      },
    ],
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/404.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
];

// 创建路由实例（纯实例创建，无转换逻辑）
const router = createRouter({
  history: createWebHistory(),
  routes: staticRoutes,
});

// 路由状态标记（防止重复注册）
let isDynamicRoutesAdded = false;
let isLoading = false;

// 路由守卫（仅负责权限控制+调用工具层注册路由）
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  const menuStore = useMenuStore();

  // 1. 登录页逻辑
  if (to.path === '/login') {
    if (userStore.token) return next('/');
    return next();
  }

  // 2. 无token强制登录
  if (!userStore.token) return next('/login');

  // 3. 动态路由已注册，正常放行
  if (isDynamicRoutesAdded) {
    return next();
  }

  // 4. 防止并发加载
  if (isLoading) {
    setTimeout(() => next({ ...to, replace: true }), 100);
    return;
  }

  try {
    isLoading = true;
    if (!menuStore.menus || menuStore.menus.length === 0) {
      await menuStore.loadMenus();
    }

    const dynamicRoutes = buildRoutesFromMenus(menuStore.menus);
    console.log('获取到的菜单数据:', menuStore.menus);
    console.log('生成的动态路由:', dynamicRoutes);

    // 批量注册动态路由到 Root 下
    dynamicRoutes.forEach(route => {
      if (route.name && !router.hasRoute(route.name)) {
        router.addRoute('Root', route);
        console.log('注册路由:', route.name, route.path);
      }
    });

    isDynamicRoutesAdded = true;
    isLoading = false;

    // 关键修改：根据原始目标决定跳转位置
    console.log('原始目标路由路径:', from.path, '->', to.path);

    // 如果是从根路径跳转到404，说明是初次访问，应该跳转到首页
    if (from.path === '/' && to.path === '/404') {
      next('/dashboard'); // 或者跳转到用户实际要访问的页面
    } else {
      next(); // 其他情况正常处理
    }
  } catch (error) {
    console.error('[路由错误] 动态路由注册失败：', error);
    isLoading = false;
    isDynamicRoutesAdded = false;
    userStore.clearToken();
    next('/login');
  }
});

export default router;
