/**
 * @file 鑿滃崟鐘舵€佺鐞? * @description 绠＄悊鐢ㄦ埛鑿滃崟鏁版嵁鐨勫姞杞藉拰鐘舵€? */
import { defineStore } from 'pinia';
import { getUserMenu } from '@/api/menu';
import type { SysMenu } from '@/types/auth';

// ==================== 绫诲瀷瀹氫箟 ====================
/** 鑿滃崟椤圭被鍨?*/
export type MenuItem = SysMenu;

/** Store 鐘舵€佺被鍨?*/
interface MenuState {
  /** 鑿滃崟鍒楄〃 */
  menus: MenuItem[];
  /** 鍔犺浇鐘舵€?*/
  loading: boolean;
  /** 鏄惁宸插姞杞?*/
  loaded: boolean;
}

// ==================== Store 瀹氫箟 ====================
export const useMenuStore = defineStore('menu', {
  // ==================== 鐘舵€?====================
  state: (): MenuState => ({
    menus: [],
    loading: false,
    loaded: false
  }),

  // ==================== 璁＄畻灞炴€?====================
  getters: {
    /**
     * 鑾峰彇鍙鑿滃崟锛堣繃婊?hidden 涓?true 鐨勮彍鍗曪級
     */
    visibleMenus: (state): MenuItem[] => {
      const filterVisible = (menus: MenuItem[]): MenuItem[] => {
        return menus
          .filter(menu => !menu.hidden && menu.type !== 2)
          .map(menu => ({
            ...menu,
            children: menu.children ? filterVisible(menu.children) : undefined
          }));
      };
      return filterVisible(state.menus);
    },

    /**
     * 鎵佸钩鍖栬彍鍗曞垪琛?     */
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
     * 鑿滃崟鏄犲皠琛紙path -> menu锛?     */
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

  // ==================== 鎿嶄綔 ====================
  actions: {
    /**
     * 鍔犺浇鐢ㄦ埛鑿滃崟
     * @description 浠庡悗绔幏鍙栧綋鍓嶇敤鎴风殑鑿滃崟鏁版嵁
     * @param force - 鏄惁寮哄埗閲嶆柊鍔犺浇
     */
    async loadMenus(force = false) {
      // 闃叉閲嶅鍔犺浇
      if (this.loaded && !force) {
        return this.menus;
      }

      // 闃叉骞跺彂鍔犺浇
      if (this.loading) {
        return this.menus;
      }

      try {
        this.loading = true;
        this.menus = await getUserMenu();
        this.loaded = true;
        return this.menus;
      } catch (error) {
        console.error('[Menu] 鍔犺浇鑿滃崟澶辫触:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    /**
     * 鏍规嵁璺緞鑾峰彇鑿滃崟
     * @param path - 鑿滃崟璺緞
     */
    getMenuByPath(path: string): MenuItem | undefined {
      return this.menuMap.get(path);
    },

    /**
     * 鏍规嵁 ID 鑾峰彇鑿滃崟
     * @param id - 鑿滃崟 ID
     */
    getMenuById(id: number): MenuItem | undefined {
      return this.flatMenus.find(menu => menu.id === id);
    },

    /**
     * 娓呴櫎鑿滃崟鏁版嵁
     * @description 鐢ㄤ簬鐧诲嚭鏃舵竻鐞嗙姸鎬?     */
    clearMenus() {
      this.menus = [];
      this.loaded = false;
    },

    setMenus(menus: MenuItem[] = []) {
      this.menus = menus;
      this.loaded = true;
    }
  }
});
