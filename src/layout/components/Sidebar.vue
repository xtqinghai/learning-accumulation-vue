<template>
  <div class="sidebar-container">
    <div class="logo-section">
      <div class="logo-badge">
        <el-image :src="logoUrl" class="logo-image" fit="contain" />
      </div>
      <div v-show="!isCollapsed" class="logo-text">
        <strong>h-boot Lab</strong>
        <span>组件 · 流程 · AI 集成</span>
      </div>
    </div>

    <div v-if="!isCollapsed" class="menu-section-title">导航菜单</div>

    <div class="menu-scroll-area">
      <el-menu
        :default-active="activePath"
        :default-openeds="openedMenus"
        :collapse="isCollapsed"
        :collapse-transition="false"
        :show-timeout="0"
        :hide-timeout="0"
        unique-opened
        class="sidebar-menu"
        @select="handleSelect"
      >
        <SidebarItem
          v-for="item in menus"
          :key="item.id"
          :item="item"
        />
      </el-menu>
    </div>

    <button
      v-if="!appStore.isMobile"
      type="button"
      class="collapse-btn"
      :aria-label="isCollapsed ? '展开左侧菜单' : '收起左侧菜单'"
      @click="toggleCollapse"
    >
      <el-icon :size="18">
        <component :is="isCollapsed ? Expand : Fold" />
      </el-icon>
      <span v-show="!isCollapsed">{{ isCollapsed ? '展开菜单' : '收起菜单' }}</span>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Expand, Fold } from '@element-plus/icons-vue';
import logoSvg from '@/assets/logo.svg';
import SidebarItem from './SidebarItem.vue';
import { useAppStore } from '@/store/app';
import { useMenuStore, type MenuItem } from '@/store/menu';

defineOptions({ name: 'SidebarMenu' });

const appStore = useAppStore();
const menuStore = useMenuStore();
const route = useRoute();
const router = useRouter();
const logoUrl = logoSvg;

const isCollapsed = computed(() => !appStore.isMobile && appStore.sidebarCollapsed);
const menus = computed(() => menuStore.visibleMenus);
const activePath = computed(() => route.path);
const menuMap = computed(() => menuStore.menuMap);
const openedMenus = computed(() => resolveOpenedMenus(menus.value, route.path));

function handleSelect(path: string) {
  const menu = menuMap.value.get(path);
  if (!menu) {
    return;
  }

  if (isExternalLink(menu)) {
    window.open(menu.component, '_blank', 'noopener,noreferrer');
    if (appStore.isMobile) {
      appStore.closeSidebar();
    }
    return;
  }

  router.push(path);
  if (appStore.isMobile) {
    appStore.closeSidebar();
  }
}

function toggleCollapse() {
  appStore.toggleSidebar();
}

function isExternalLink(menu: MenuItem) {
  return menu.type === 3 && /^https?:\/\//.test(menu.component || '');
}

/**
 * 根据当前路由递归查找需要展开的父级菜单。
 * 目录菜单使用独立索引，避免与真实路由路径冲突。
 */
function resolveOpenedMenus(menuItems: MenuItem[], currentPath: string, parentIndexes: string[] = []): string[] {
  for (const menu of menuItems) {
    if (menu.hidden) {
      continue;
    }

    const hasVisibleChildren = Boolean(menu.children?.some((child) => !child.hidden));
    const currentIndexes = hasVisibleChildren ? [...parentIndexes, `menu-${menu.id}`] : parentIndexes;

    if (menu.path === currentPath) {
      return hasVisibleChildren ? currentIndexes : parentIndexes;
    }

    if (menu.children?.length) {
      const matchedIndexes = resolveOpenedMenus(menu.children, currentPath, currentIndexes);
      if (matchedIndexes.length) {
        return matchedIndexes;
      }
    }
  }

  return [];
}
</script>

<style scoped>
.sidebar-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: var(--sidebar-text);
  contain: layout paint style;
  transform: translateZ(0);
  background:
    linear-gradient(180deg, rgba(30, 41, 59, 0.98) 0%, rgba(15, 23, 42, 1) 100%);
  overflow: hidden;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 72px;
  padding: 16px 18px 14px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
}

.logo-badge {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.24), rgba(59, 130, 246, 0.36));
  box-shadow: inset 0 0 0 1px rgba(191, 219, 254, 0.12);
}

.logo-image {
  width: 24px;
  height: 24px;
}

.logo-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.logo-text strong {
  color: var(--app-text-inverse);
  font-size: 16px;
  line-height: 1.2;
  font-weight: 700;
}

.logo-text span {
  margin-top: 3px;
  color: rgba(226, 232, 240, 0.72);
  font-size: 12px;
  white-space: nowrap;
}

.menu-section-title {
  padding: 12px 20px 6px;
  font-size: 12px;
  letter-spacing: 0.12em;
  color: rgba(148, 163, 184, 0.68);
}

.menu-scroll-area {
  flex: 1;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  contain: layout paint;
  padding-bottom: 10px;
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
}

.menu-scroll-area::-webkit-scrollbar {
  width: 6px;
}

.menu-scroll-area::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.32);
}

.menu-scroll-area::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-menu {
  border: none;
  background: transparent;
  --el-menu-bg-color: transparent;
  --el-menu-hover-bg-color: transparent;
  --el-menu-text-color: var(--sidebar-text);
  --el-menu-active-color: var(--sidebar-text-active);
  --el-menu-item-height: 46px;
  --el-menu-sub-item-height: 42px;
  --el-transition-duration: 0.16s;
  --el-transition-duration-fast: 0.12s;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  margin: 4px 10px;
  border-radius: 12px;
  transition: none !important;
  transform: translateZ(0);
}

:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background: var(--sidebar-hover) !important;
  color: var(--sidebar-text-active);
}

:deep(.el-menu-item.is-active) {
  color: var(--sidebar-text-active) !important;
  background: var(--sidebar-active) !important;
  box-shadow: inset 0 0 0 1px rgba(191, 219, 254, 0.18);
}

:deep(.el-sub-menu.is-opened > .el-sub-menu__title) {
  color: var(--sidebar-text-active);
}

:deep(.el-menu-item .el-icon),
:deep(.el-sub-menu__title .el-icon) {
  font-size: 18px;
  margin-right: 12px;
}

:deep(.el-menu-item span),
:deep(.el-sub-menu__title span) {
  font-size: 14px;
}

:deep(.el-sub-menu__icon-arrow) {
  color: rgba(203, 213, 225, 0.72);
  transition: none !important;
}

:deep(.el-collapse-transition-enter-active),
:deep(.el-collapse-transition-leave-active),
:deep(.collapse-transition) {
  transition-duration: 0.01s !important;
  transition-timing-function: linear !important;
}

:deep(.el-menu),
:deep(.el-menu--inline) {
  transition: none !important;
  animation: none !important;
}

:deep(.el-menu--collapse) {
  width: var(--sidebar-collapsed-width);
}

:deep(.el-menu--collapse .el-menu-item),
:deep(.el-menu--collapse .el-sub-menu__title) {
  margin-left: 8px;
  margin-right: 8px;
  padding: 0 !important;
  justify-content: center;
}

:deep(.el-menu--collapse .el-icon) {
  margin-right: 0;
}

.collapse-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  width: 100%;
  border: none;
  color: rgba(226, 232, 240, 0.82);
  background: rgba(15, 23, 42, 0.88);
  border-top: 1px solid rgba(148, 163, 184, 0.12);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.collapse-btn:hover {
  color: #ffffff;
  background: rgba(30, 41, 59, 0.92);
}

@media (max-width: 992px) {
  .logo-section {
    min-height: 64px;
    padding: 14px 16px 12px;
  }
}
</style>
