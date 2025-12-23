// src/utils/menu-to-routes.ts
import type { RouteRecordRaw } from 'vue-router';
import type { SysMenu } from '@/store/user';
import Layout from '@/layout/MainLayout.vue'; // 新增空容器
import EmptyLayout from '@/layout/EmptyLayout.vue'; // 新增空容器

// 预加载所有视图组件（全局唯一，避免重复 glob）
const viewModules = import.meta.glob('/src/views/**/*.vue', { eager: false });

/**
 * 菜单转路由核心函数（全局唯一）
 * @param menus 后端返回的菜单列表
 * @returns 标准化的 RouteRecordRaw 数组
 */
export function buildRoutesFromMenus(menus: SysMenu[]): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = [];
  const usedRouteNames = new Set<string>(); // 防止名称重复

  // 递归转换单个菜单为路由
  const transformMenu = (menu: SysMenu): RouteRecordRaw | null => {
    // 过滤无效菜单（按钮/无路径/无名称）
    if (menu.type === 2 || !menu.path || !menu.name) return null;

    // 处理路由名称重复
    if (usedRouteNames.has(menu.name)) {
      console.warn(`[路由警告] 菜单名称重复：${menu.name}（path: ${menu.path}）`);
      return null;
    }
    usedRouteNames.add(menu.name);

    // 核心：组件匹配逻辑（目录=空容器，叶子=业务组件，链接=iframe组件）
    let component: RouteRecordRaw['component'] = () => import('@/views/404.vue');

    if (menu.type === 0 || (menu.children && menu.children.length > 0)) {
      // 目录/有子菜单 → 空容器（避免重复 Layout）
      component = EmptyLayout;
    } else if (menu.type === 1 && menu.component) {
      // 叶子菜单 → 匹配业务组件
      try {
        const cleanComponent = menu.component.replace(/^\.{1,2}\//, '');
        let componentPath = `/src/views/${cleanComponent}`;
        if (!componentPath.endsWith('.vue')) componentPath += '.vue';
        component = viewModules[componentPath] || (() => import('@/views/404.vue'));
      } catch (e) {
        console.error(`[路由错误] 解析组件失败：${menu.component}`, e);
      }
    } else if (menu.type === 3) {
      // 外部链接 → iframe组件
      //component = () => import('@/layout/ExternalLink.vue');
    }

    // 基础路由配置
    const route: RouteRecordRaw = {
      path: menu.path,
      name: menu.name,
      component,
      meta: { title: menu.name, menuId: menu.id },
    };

    // 处理子菜单（递归）
    if (menu.children?.length > 0) {
      const childRoutes = menu.children.map(transformMenu).filter(Boolean) as RouteRecordRaw[];
      if (childRoutes.length > 0) {
        route.children = childRoutes;
        // 目录重定向到第一个子菜单
        route.redirect = { path: childRoutes[0].path };
      }
    }

    return route;
  };

  // 遍历菜单生成路由
  menus.forEach(menu => {
    const route = transformMenu(menu);
    if (route) routes.push(route);
  });

  return routes;
}
