<template>
  <div class="sidebar-container">
    <!-- ========== Logo 区域 ========== -->
    <div class="logo-section">
      <div class="logo-wrapper">
        <el-image :src="logoSvg" class="logo-image" fit="contain" />
        <span v-show="!isCollapsed" class="logo-title">h-admin</span>
      </div>
    </div>

    <!-- ========== 菜单导航区域 ========== -->
    <el-scrollbar class="menu-scrollbar">
      <el-menu
        :default-active="activePath"
        :collapse="isCollapsed"
        :collapse-transition="false"
        unique-opened
        class="sidebar-menu"
        @select="handleSelect"
      >
        <template v-for="item in menus" :key="item.id">
          <!-- 有子菜单的父级菜单 -->
          <el-sub-menu v-if="hasChildren(item)" :index="item.path">
            <template #title>
              <el-icon v-if="item.icon">
                <component :is="item.icon" />
              </el-icon>
              <span>{{ item.name }}</span>
            </template>

            <!-- 子菜单项 -->
            <el-menu-item
              v-for="child in item.children"
              :key="child.id"
              :index="child.path"
            >
              <el-icon v-if="child.icon">
                <component :is="child.icon" />
              </el-icon>
              <template #title>
                <span>{{ child.name }}</span>
              </template>
            </el-menu-item>
          </el-sub-menu>

          <!-- 无子菜单的单级菜单 -->
          <el-menu-item v-else :index="item.path">
            <el-icon v-if="item.icon">
              <component :is="item.icon" />
            </el-icon>
            <template #title>
              <span>{{ item.name }}</span>
            </template>
          </el-menu-item>
        </template>
      </el-menu>
    </el-scrollbar>

    <!-- ========== 底部折叠按钮 ========== -->
    <div class="collapse-btn" @click="toggleCollapse">
      <el-icon :size="18">
        <component :is="isCollapsed ? Expand : Fold" />
      </el-icon>
    </div>
  </div>
</template>

<script lang="ts" setup>
/**
 * @description 侧边栏导航组件
 * @features 多级菜单、折叠展开、外链支持、路由导航
 */
import { computed } from 'vue';
import { useMenuStore } from '@/store/menu';
import type { MenuItem } from '@/store/menu';
import { useAppStore } from '@/store/app';
import { useRoute, useRouter } from 'vue-router';
import logoSvg from '@/assets/logo.svg';
import { Expand, Fold } from '@element-plus/icons-vue';

defineOptions({ name: 'SidebarMenu' });

// ==================== Store & Router ====================
const menuStore = useMenuStore();
const appStore = useAppStore();
const route = useRoute();
const router = useRouter();

// ==================== 响应式状态 ====================
/** 侧边栏折叠状态 */
const isCollapsed = computed(() => appStore.sidebarCollapsed);

// ==================== 计算属性 ====================
/** 菜单数据源 */
const menus = computed(() => menuStore.menus);

/** 当前激活的菜单路径 */
const activePath = computed(() => route.path);

// ==================== 工具函数 ====================
/**
 * 判断菜单项是否有子菜单
 * @param item - 菜单项
 */
const hasChildren = (
  item: MenuItem
): item is MenuItem & { children: MenuItem[] } => {
  return Array.isArray(item.children) && item.children.length > 0;
};

/**
 * 扁平化菜单数据
 * @description 将树形菜单转为 Map 结构，便于通过 path 快速查找
 * @param list - 菜单列表
 * @param map - 存储结果的 Map
 */
function flattenMenus(
  list: MenuItem[],
  map = new Map<string, MenuItem>()
): Map<string, MenuItem> {
  list.forEach(menu => {
    map.set(menu.path, menu);
    if (hasChildren(menu)) {
      flattenMenus(menu.children, map);
    }
  });
  return map;
}

/** 扁平化后的菜单映射表 */
const menuMap = computed(() => flattenMenus(menus.value));

// ==================== 事件处理 ====================
/**
 * 菜单选择处理
 * @param path - 选中的菜单路径
 */
function handleSelect(path: string) {
  const menu = menuMap.value.get(path);
  if (!menu) return;

  // 外链菜单 - 新窗口打开
  if (menu.type === 3 && menu.component?.startsWith('http')) {
    window.open(menu.component, '_blank');
    return;
  }

  // 普通路由 - 内部跳转
  router.push(path);
}

/** 切换侧边栏折叠状态 */
function toggleCollapse() {
  appStore.toggleSidebar();
}
</script>

<style scoped>
/* ==================== 侧边栏容器 ==================== */
.sidebar-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  overflow: hidden;
  contain: layout paint;
}

/* ==================== Logo 区域 ==================== */
.logo-section {
  flex-shrink: 0;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
}

.logo-image {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}

.logo-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  letter-spacing: 0.5px;
}

/* ==================== 菜单滚动区域 ==================== */
.menu-scrollbar {
  flex: 1;
  overflow: hidden;
}

/* ==================== 菜单样式 ==================== */
.sidebar-menu {
  border: none;
  background: transparent;
  --el-menu-bg-color: transparent;
  --el-menu-text-color: rgba(255, 255, 255, 0.7);
  --el-menu-hover-bg-color: rgba(255, 255, 255, 0.08);
  --el-menu-active-color: #fff;
  --el-menu-item-height: 48px;
  --el-menu-sub-item-height: 44px;
  --el-transition-duration: 0s;
  --el-transition-duration-fast: 0s;
}

/* 菜单项样式 */
:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  margin: 4px 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background: rgba(255, 255, 255, 0.08) !important;
}

/* 激活状态 */
:deep(.el-menu-item.is-active) {
  background: linear-gradient(90deg, #409eff 0%, #5b8def 100%) !important;
  color: #fff !important;
  font-weight: 500;
}

/* 子菜单展开状态 */
:deep(.el-sub-menu.is-opened > .el-sub-menu__title) {
  color: #fff;
}

/* 子菜单图标旋转 */
:deep(.el-sub-menu__icon-arrow) {
  color: rgba(255, 255, 255, 0.5);
  transition: none;
}

:deep(.el-sub-menu.is-opened > .el-sub-menu__title .el-sub-menu__icon-arrow) {
  color: #fff;
}

/* 菜单图标样式 */
:deep(.el-menu-item .el-icon),
:deep(.el-sub-menu__title .el-icon) {
  font-size: 18px;
  margin-right: 10px;
}

/* 折叠状态下的菜单 */
:deep(.el-menu--collapse) {
  width: 64px;
}

:deep(.el-menu--collapse .el-menu-item),
:deep(.el-menu--collapse .el-sub-menu__title) {
  margin: 4px;
  padding: 0 !important;
  justify-content: center;
}

:deep(.el-menu--collapse .el-icon) {
  margin-right: 0;
}

/* ==================== 折叠按钮 ==================== */
.collapse-btn {
  flex-shrink: 0;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.6);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.collapse-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}
</style>
