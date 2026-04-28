import EmptyLayout from '@/layout/EmptyLayout.vue';
// ==================== 视图组件预加载 ====================
/**
 * 预加载所有视图组件
 * @description 使用 Vite 的 import.meta.glob 自动扫描 views 目录
 * @note eager: false 表示懒加载，首次访问时才加载组件
 */
const viewModules = import.meta.glob('/src/views/**/*.vue', { eager: false });
// ==================== 类型定义 ====================
/** 菜单类型枚举 */
var MenuType;
(function (MenuType) {
    /** 目录 */
    MenuType[MenuType["DIRECTORY"] = 0] = "DIRECTORY";
    /** 菜单（页面） */
    MenuType[MenuType["MENU"] = 1] = "MENU";
    /** 按钮（权限） */
    MenuType[MenuType["BUTTON"] = 2] = "BUTTON";
    /** 外链 */
    MenuType[MenuType["EXTERNAL_LINK"] = 3] = "EXTERNAL_LINK";
})(MenuType || (MenuType = {}));
// ==================== 核心转换函数 ====================
/**
 * 菜单转路由核心函数
 * @param menus - 后端返回的菜单列表
 * @returns 标准化的 RouteRecordRaw 数组
 * @example
 * ```ts
 * const routes = buildRoutesFromMenus(menuStore.menus);
 * routes.forEach(route => router.addRoute('Root', route));
 * ```
 */
export function buildRoutesFromMenus(menus) {
    const routes = [];
    /** 已使用的路由名称集合（防止重复） */
    const usedRouteNames = new Set();
    /**
     * 递归转换单个菜单为路由
     * @param menu - 菜单项
     * @returns 路由配置或 null
     */
    const transformMenu = (menu) => {
        // ========== 1. 过滤无效菜单 ==========
        // 按钮类型、无路径、无名称的菜单不生成路由
        if (menu.type === MenuType.BUTTON || !menu.path || !menu.name) {
            return null;
        }
        // ========== 2. 路由名称去重检查 ==========
        if (usedRouteNames.has(menu.name)) {
            console.warn(`[Route] 菜单名称重复: ${menu.name} (path: ${menu.path})`);
            return null;
        }
        usedRouteNames.add(menu.name);
        // ========== 3. 组件匹配逻辑 ==========
        let component = () => import('@/views/404.vue');
        const hasChildren = menu.children && menu.children.length > 0;
        if (menu.type === MenuType.DIRECTORY || hasChildren) {
            // 目录或有子菜单 → 使用空布局容器
            component = EmptyLayout;
        }
        else if (menu.type === MenuType.MENU && menu.component) {
            // 菜单页面 → 匹配业务组件
            component = resolveComponent(menu.component);
        }
        else if (menu.type === MenuType.EXTERNAL_LINK) {
            // 外部链接 → 可使用 iframe 组件（需自行实现）
            // component = () => import('@/layout/ExternalLink.vue');
        }
        // ========== 4. 构建路由配置 ==========
        const route = {
            path: menu.path,
            name: menu.name,
            component,
            meta: {
                title: menu.name,
                menuId: menu.id,
                icon: menu.icon,
                permission: menu.permission,
                // 可扩展更多 meta 字段
            }
        };
        // ========== 5. 处理子菜单（递归） ==========
        if (hasChildren) {
            const childRoutes = menu.children
                .map(transformMenu)
                .filter((r) => r !== null);
            if (childRoutes.length > 0) {
                route.children = childRoutes;
                // 目录默认重定向到第一个子菜单
                // 使用 name 重定向更可靠，避免相对路径问题
                const firstChild = childRoutes[0];
                if (firstChild.name) {
                    route.redirect = { name: firstChild.name };
                }
                else {
                    // 如果子路由没有 name，使用完整路径
                    const childPath = firstChild.path.startsWith('/')
                        ? firstChild.path
                        : `${menu.path}/${firstChild.path}`.replace(/\/+/g, '/');
                    route.redirect = childPath;
                }
            }
        }
        return route;
    };
    // ========== 遍历菜单生成路由 ==========
    menus.forEach(menu => {
        const route = transformMenu(menu);
        if (route) {
            routes.push(route);
        }
    });
    return routes;
}
// ==================== 辅助函数 ====================
/**
 * 解析组件路径
 * @param componentPath - 后端返回的组件路径
 * @returns 组件加载函数
 * @description 支持多种路径格式：
 * - 相对路径：./User/UserList.vue
 * - 无前缀：User/UserList
 * - 带 .vue 后缀或不带
 */
function resolveComponent(componentPath) {
    try {
        // 清理路径前缀（./、../）
        let cleanPath = componentPath.replace(/^\.{1,2}\//, '');
        // 构建完整路径
        let fullPath = `/src/views/${cleanPath}`;
        // 确保以 .vue 结尾
        if (!fullPath.endsWith('.vue')) {
            fullPath += '.vue';
        }
        // 尝试匹配组件
        const matchedModule = viewModules[fullPath];
        if (matchedModule) {
            return matchedModule;
        }
        // 未匹配到组件，使用 404 页面
        console.warn(`[Route] 组件未找到: ${fullPath}`);
        return () => import('@/views/404.vue');
    }
    catch (error) {
        console.error(`[Route] 解析组件失败: ${componentPath}`, error);
        return () => import('@/views/404.vue');
    }
}
/**
 * 扁平化路由列表
 * @param routes - 路由列表
 * @returns 扁平化后的路由数组
 * @description 将嵌套的路由树展平为一维数组，便于查找和遍历
 */
export function flattenRoutes(routes) {
    const result = [];
    const traverse = (routeList) => {
        routeList.forEach(route => {
            result.push(route);
            if (route.children?.length) {
                traverse(route.children);
            }
        });
    };
    traverse(routes);
    return result;
}
