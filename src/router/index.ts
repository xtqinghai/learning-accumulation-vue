/**
 * @file 路由配置
 * @description 定义静态路由、动态路由注册和全局守卫逻辑
 */
import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useMenuStore } from '@/store/menu';
import { useUserStore } from '@/store/user';
import Layout from '@/layout/MainLayout.vue';
import { buildRoutesFromMenus } from '@/utils/menu-to-routes';

const staticRoutes: RouteRecordRaw[] = [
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
      },
      {
        path: 'ai/chat',
        name: 'AiChat',
        component: () => import('@/views/ai/chat/index.vue'),
        meta: { title: 'AI 助手', icon: 'ChatDotRound' }
      },
      {
        path: 'knowledge',
        name: 'KnowledgeWorkspace',
        component: () => import('@/views/knowledge/index.vue'),
        meta: { title: '知识库', icon: 'Reading' }
      },
      {
        path: 'productivity',
        name: 'ProductivityWorkbench',
        component: () => import('@/views/productivity/index.vue'),
        meta: { title: '开发工作台', icon: 'Monitor' }
      },
      {
        path: 'tres',
        name: 'TresDemo',
        component: () => import('@/views/tres/index.vue'),
        meta: { title: 'TresJS 示例', icon: 'Picture' }
      },
      {
        path: 'family-assets',
        name: 'FamilyAssets',
        component: () => import('@/views/family-assets/index.vue'),
        meta: { title: '家庭资产', icon: 'FolderOpened' }
      },
      {
        path: '/workflow/leaveEdit/index',
        name: 'WorkflowLeaveEdit',
        component: () => import('@/views/workflow/leave/leaveEdit.vue'),
        meta: { title: '请假申请', hidden: true }
      },
      {
        path: '/workflow/form/design/index',
        name: 'WorkflowFormDesign',
        component: () => import('@/views/workflow/form/design.vue'),
        meta: { title: '动态表单设计', hidden: true }
      },
      {
        path: '/workflow/generic/index',
        name: 'WorkflowGenericForm',
        component: () => import('@/views/workflow/generic/index.vue'),
        meta: { title: '动态表单办理', hidden: true }
      }
    ]
  },
  {
    path: '/workflow/design/index',
    name: 'WorkflowDesign',
    component: () => import('@/views/workflow/processDefinition/design.vue'),
    meta: { title: '流程设计', hidden: true }
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/404.vue'),
    meta: { title: '404', hidden: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'CatchAll',
    component: () => import('@/views/404.vue'),
    meta: { title: '404', hidden: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes: staticRoutes,
  scrollBehavior(_, __, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  }
});

let isDynamicRoutesAdded = false;
let isLoading = false;

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  const menuStore = useMenuStore();

  if (to.meta?.title) {
    document.title = `${to.meta.title} - h-admin`;
  }

  if (to.path === '/login') {
    if (userStore.token) {
      return next('/');
    }
    return next();
  }

  if (!userStore.token) {
    return next({
      path: '/login',
      query: { redirect: to.fullPath }
    });
  }

  if (isDynamicRoutesAdded) {
    return next();
  }

  if (isLoading) {
    setTimeout(() => next(to.fullPath), 100);
    return;
  }

  try {
    isLoading = true;

    if (!userStore.userInfo || !userStore.permissionList.length || !menuStore.menus?.length) {
      await userStore.fetchMe();
    }

    const dynamicRoutes = buildRoutesFromMenus(menuStore.menus);

    if (import.meta.env.DEV) {
      console.log('[Router] 菜单数据:', menuStore.menus);
      console.log('[Router] 生成的动态路由:', dynamicRoutes);
    }

    dynamicRoutes.forEach((route) => {
      if (route.name && !router.hasRoute(route.name)) {
        router.addRoute('Root', route);

        if (import.meta.env.DEV) {
          console.log('[Router] 注册路由:', route.name, route.path);
        }
      }
    });

    isDynamicRoutesAdded = true;
    isLoading = false;

    // Resolve the location again by URL. Spreading `to` keeps the CatchAll
    // route name that matched before the dynamic routes were registered.
    next({ path: to.path, query: to.query, hash: to.hash, replace: true });
  } catch (error) {
    console.error('[Router] 动态路由注册失败:', error);
    isLoading = false;
    isDynamicRoutesAdded = false;
    userStore.logout();
    next('/login');
  }
});

router.afterEach(() => {
  // 预留页面访问统计等逻辑
});

export function resetRouter() {
  isDynamicRoutesAdded = false;
  isLoading = false;
}

export default router;
