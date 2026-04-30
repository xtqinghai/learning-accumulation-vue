import { defineStore } from 'pinia';

interface AppState {
  sidebarCollapsed: boolean;
  sidebarOpened: boolean;
  isMobile: boolean;
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    sidebarCollapsed: false,
    sidebarOpened: false,
    isMobile: false
  }),
  actions: {
    toggleSidebar() {
      if (this.isMobile) {
        this.sidebarOpened = !this.sidebarOpened;
        return;
      }
      this.sidebarCollapsed = !this.sidebarCollapsed;
    },
    setSidebarCollapsed(collapsed: boolean) {
      this.sidebarCollapsed = collapsed;
    },
    setSidebarOpened(opened: boolean) {
      this.sidebarOpened = opened;
    },
    openSidebar() {
      this.sidebarOpened = true;
    },
    closeSidebar() {
      this.sidebarOpened = false;
    },
    setMobile(isMobile: boolean) {
      this.isMobile = isMobile;
      if (!isMobile) {
        this.sidebarOpened = false;
      }
    }
  }
});
