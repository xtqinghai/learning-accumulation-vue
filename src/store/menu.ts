import { defineStore } from 'pinia'
import { getUserMenu } from '@/api/menu'

export const useMenuStore = defineStore('menu', {
  state: () => ({
    menus: [] as MenuItem[],
  }),

  actions: {
    async loadMenus() {
      this.menus = await getUserMenu()
    },
  },
})
