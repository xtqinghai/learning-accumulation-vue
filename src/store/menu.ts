import { defineStore } from 'pinia';
import { getUserMenu } from '@/api/menu';
import type { SysMenu } from '@/types/auth';

export type MenuItem = SysMenu;

interface MenuState {
  menus: MenuItem[];
  loading: boolean;
  loaded: boolean;
}

function cloneMenuTree(menus: MenuItem[]): MenuItem[] {
  return menus.map((menu) => ({
    ...menu,
    children: menu.children ? cloneMenuTree(menu.children) : undefined
  }));
}

export const useMenuStore = defineStore('menu', {
  state: (): MenuState => ({
    menus: [],
    loading: false,
    loaded: false
  }),

  getters: {
    visibleMenus: (state): MenuItem[] => {
      const filterVisible = (menus: MenuItem[]): MenuItem[] =>
        menus
          .filter((menu) => !menu.hidden && menu.type !== 2)
          .map((menu) => ({
            ...menu,
            children: menu.children ? filterVisible(menu.children) : undefined
          }));

      return filterVisible(state.menus);
    },

    flatMenus: (state): MenuItem[] => {
      const result: MenuItem[] = [];
      const flatten = (menus: MenuItem[]) => {
        menus.forEach((menu) => {
          result.push(menu);
          if (menu.children?.length) {
            flatten(menu.children);
          }
        });
      };
      flatten(state.menus);
      return result;
    },

    menuMap: (state): Map<string, MenuItem> => {
      const map = new Map<string, MenuItem>();
      const traverse = (menus: MenuItem[]) => {
        menus.forEach((menu) => {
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

  actions: {
    async loadMenus(force = false) {
      if (this.loaded && !force) {
        return this.menus;
      }

      if (this.loading) {
        return this.menus;
      }

      try {
        this.loading = true;
        this.menus = await getUserMenu();
        this.loaded = true;
        return this.menus;
      } catch (error) {
        console.error('[Menu] 获取菜单失败:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    getMenuByPath(path: string): MenuItem | undefined {
      return this.menuMap.get(path);
    },

    getMenuById(id: number): MenuItem | undefined {
      return this.flatMenus.find((menu) => menu.id === id);
    },

    clearMenus() {
      this.menus = [];
      this.loaded = false;
    },

    setMenus(menus: MenuItem[] = []) {
      this.menus = cloneMenuTree(menus);
      this.loaded = true;
    }
  }
});
