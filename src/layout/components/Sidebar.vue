<template>
  <div style="border-bottom: 1px solid #dcdfe6;border-right: 1px solid #dcdfe6">
    <el-image :src="logoSvg" class="logo" fit="contain" />
    <span class="title">h-admin</span>
  </div>

  <el-menu
    :default-active="activePath"
    unique-opened
    class="sidebar"
    @select="handleSelect"
  >
    <template v-for="item in menus" :key="item.id">
      <el-sub-menu v-if="item.children?.length" :index="item.path">
        <template #title>
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.name }}</span>
        </template>

        <el-menu-item
          v-for="child in item.children"
          :key="child.id"
          :index="child.path"
        >
          <el-icon><component :is="child.icon" /></el-icon>
          <span>{{ child.name }}</span>
        </el-menu-item>
      </el-sub-menu>

      <el-menu-item v-else :index="item.path">
        <el-icon><component :is="item.icon" /></el-icon>
        <span>{{ item.name }}</span>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useMenuStore } from '@/store/menu';
import { useRoute, useRouter } from 'vue-router';
import logoSvg from '@/assets/logo.svg';

defineOptions({ name: 'SidebarMenu' });

const menuStore = useMenuStore();
const route = useRoute();
const router = useRouter();

const menus = computed(() => menuStore.menus);
const activePath = computed(() => route.path);

/**
 * 扁平化菜单，方便通过 path 找 menu
 */
function flattenMenus(list: any[], map = new Map()) {
  list.forEach(m => {
    map.set(m.path, m);
    if (m.children?.length) {
      flattenMenus(m.children, map);
    }
  });
  return map;
}

const menuMap = computed(() => flattenMenus(menus.value));

/**
 * 菜单点击统一入口
 */
function handleSelect(path: string) {
  const menu = menuMap.value.get(path);
  if (!menu) return;

  // 外链菜单
  if (menu.type === 3 && menu.component?.startsWith('http')) {
    window.open(menu.component, '_blank');
    return;
  }

  // 普通路由
  router.push(path);
}
</script>

<style scoped>
.sidebar {
  width: 220px;
  height: 100vh;
  border-right: 1px solid #dcdfe6;
}

.logo {
  width: 70px;
  height: 35px;
  margin: 10px;
}

.title {
  float: right;
  margin-top: -45px;
  margin-right: 50px;
  font-size: 20px;
}
</style>
