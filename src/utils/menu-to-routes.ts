import type { RouteRecordRaw } from 'vue-router';
import type { SysMenu } from '@/types/auth';
import EmptyLayout from '@/layout/EmptyLayout.vue';

type ViewModuleLoader = () => Promise<unknown>;

const viewModules = import.meta.glob('/src/views/**/*.vue', { eager: false }) as Record<
  string,
  ViewModuleLoader
>;
const notFoundView: ViewModuleLoader = () => import('@/views/404.vue');

enum MenuType {
  DIRECTORY = 0,
  MENU = 1,
  BUTTON = 2,
  EXTERNAL_LINK = 3
}

export function buildRoutesFromMenus(menus: SysMenu[]): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = [];
  const usedRouteNames = new Set<string>();

  const transformMenu = (menu: SysMenu): RouteRecordRaw | null => {
    if (menu.type === MenuType.BUTTON || !menu.path || !menu.name) {
      return null;
    }

    if (usedRouteNames.has(menu.name)) {
      console.warn(`[Route] duplicate route name skipped: ${menu.name} (${menu.path})`);
      return null;
    }
    usedRouteNames.add(menu.name);

    const childRoutes = (menu.children || [])
      .map(transformMenu)
      .filter((routeItem): routeItem is RouteRecordRaw => routeItem !== null);
    const hasRouteChildren = childRoutes.length > 0;

    let component: RouteRecordRaw['component'] = notFoundView;

    if (menu.type === MenuType.DIRECTORY || hasRouteChildren) {
      component = EmptyLayout;
    } else if (menu.type === MenuType.MENU && menu.component) {
      component = resolveComponent(menu.component);
    } else if (menu.type === MenuType.EXTERNAL_LINK) {
      component = notFoundView;
    }

    const route = {
      path: menu.path,
      name: menu.name,
      component,
      meta: {
        title: menu.name,
        menuId: menu.id,
        icon: menu.icon,
        permission: menu.permission
      }
    } as RouteRecordRaw & {
      children?: RouteRecordRaw[];
      redirect?: RouteRecordRaw['redirect'];
    };

    if (hasRouteChildren) {
      route.children = childRoutes;
      const firstChild = childRoutes[0];
      if (firstChild.name) {
        route.redirect = { name: firstChild.name };
      } else {
        route.redirect = firstChild.path.startsWith('/')
          ? firstChild.path
          : `${menu.path}/${firstChild.path}`.replace(/\/+/g, '/');
      }
    }

    return route;
  };

  menus.forEach((menu) => {
    const route = transformMenu(menu);
    if (route) {
      routes.push(route);
    }
  });

  return routes;
}

function resolveComponent(componentPath: string): ViewModuleLoader {
  try {
    const cleanPath = componentPath.replace(/^\.{1,2}\//, '');
    let fullPath = `/src/views/${cleanPath}`;

    if (!fullPath.endsWith('.vue')) {
      fullPath += '.vue';
    }

    return viewModules[fullPath] || notFoundView;
  } catch (error) {
    console.error(`[Route] resolve component failed: ${componentPath}`, error);
    return notFoundView;
  }
}

export function flattenRoutes(routes: RouteRecordRaw[]): RouteRecordRaw[] {
  const result: RouteRecordRaw[] = [];

  const traverse = (routeList: RouteRecordRaw[]) => {
    routeList.forEach((route) => {
      result.push(route);
      if (route.children?.length) {
        traverse(route.children);
      }
    });
  };

  traverse(routes);
  return result;
}
