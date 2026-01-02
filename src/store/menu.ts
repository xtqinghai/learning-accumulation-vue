/**
 * @file 菜单状态管理
 * @description 管理用户菜单数据的加载和状态
 */
import { defineStore } from 'pinia';
import { getUserMenu } from '@/api/menu';

// ==================== 类型定义 ====================
/** 菜单项类型 */
export interface MenuItem {
  id: number;
  parentId?: number;
  name: string;
  path: string;
  component?: string;
  permission?: string;
  icon?: string;
  sort?: number;
  type?: number; // 0: 目录, 1: 菜单, 2: 按钮, 3: 外链
  hidden?: boolean;
  children?: MenuItem[];
}

/** Store 状态类型 */
interface MenuState {
  /** 菜单列表 */
  menus: MenuItem[];
  /** 加载状态 */
  loading: boolean;
  /** 是否已加载 */
  loaded: boolean;
}

// ==================== Store 定义 ====================
export const useMenuStore = defineStore('menu', {
  // ==================== 状态 ====================
  state: (): MenuState => ({
    menus: [],
    loading: false,
    loaded: false
  }),

  // ==================== 计算属性 ====================
  getters: {
    /**
     * 获取可见菜单（过滤 hidden 为 true 的菜单）
     */
    visibleMenus: (state): MenuItem[] => {
      const filterVisible = (menus: MenuItem[]): MenuItem[] => {
        return menus
          .filter(menu => !menu.hidden)
          .map(menu => ({
            ...menu,
            children: menu.children ? filterVisible(menu.children) : undefined
          }));
      };
      return filterVisible(state.menus);
    },

    /**
     * 扁平化菜单列表
     */
    flatMenus: (state): MenuItem[] => {
      const result: MenuItem[] = [];
      const flatten = (menus: MenuItem[]) => {
        menus.forEach(menu => {
          result.push(menu);
          if (menu.children?.length) {
            flatten(menu.children);
          }
        });
      };
      flatten(state.menus);
      return result;
    },

    /**
     * 菜单映射表（path -> menu）
     */
    menuMap: (state): Map<string, MenuItem> => {
      const map = new Map<string, MenuItem>();
      const traverse = (menus: MenuItem[]) => {
        menus.forEach(menu => {
          map.set(menu.path, menu);
          if (menu.children?.length) {
            traverse(menu.children);
          }
        });
      };
      traverse(state.menus);
      return map;
    }
  },

  // ==================== 操作 ====================
  actions: {
    /**
     * 加载用户菜单
     * @description 从后端获取当前用户的菜单数据
     * @param force - 是否强制重新加载
     */
    async loadMenus(force = false) {
      // 防止重复加载
      if (this.loaded && !force) {
        return this.menus;
      }

      // 防止并发加载
      if (this.loading) {
        return this.menus;
      }

      try {
        this.loading = true;
        this.menus = await getUserMenu();
        this.loaded = true;
        return this.menus;
      } catch (error) {
        console.error('[Menu] 加载菜单失败:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    /**
     * 根据路径获取菜单
     * @param path - 菜单路径
     */
    getMenuByPath(path: string): MenuItem | undefined {
      return this.menuMap.get(path);
    },

    /**
     * 根据 ID 获取菜单
     * @param id - 菜单 ID
     */
    getMenuById(id: number): MenuItem | undefined {
      return this.flatMenus.find(menu => menu.id === id);
    },

    /**
     * 清除菜单数据
     * @description 用于登出时清理状态
     */
    clearMenus() {
      this.menus = [];
      this.loaded = false;
    }
  }
});
