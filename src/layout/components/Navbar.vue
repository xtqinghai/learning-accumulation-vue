<template>
  <div class="navbar">
    <div class="navbar-top">
      <div class="navbar-left">
        <button
          type="button"
          class="nav-toggle"
          :aria-label="appStore.isMobile ? '打开左侧菜单' : '切换左侧菜单折叠状态'"
          @click="appStore.toggleSidebar()"
        >
          <el-icon :size="18">
            <component :is="appStore.isMobile ? Expand : Fold" />
          </el-icon>
        </button>

        <div class="route-meta">
          <div class="route-line">
            <h2 class="route-title">{{ currentTitle }}</h2>
            <span class="route-hint">当前所在功能页面</span>
            <el-breadcrumb separator="/">
              <el-breadcrumb-item
                v-for="(item, index) in breadcrumbs"
                :key="`${item}-${index}`"
              >
                {{ item }}
              </el-breadcrumb-item>
            </el-breadcrumb>
          </div>
        </div>
      </div>

      <div class="navbar-right">
        <el-tooltip content="刷新当前页面" placement="bottom">
          <button type="button" class="quick-action" @click="refreshCurrentTab">
            <el-icon><RefreshRight /></el-icon>
          </button>
        </el-tooltip>

        <el-tooltip :content="isFullscreen ? '退出全屏' : '进入全屏'" placement="bottom">
          <button type="button" class="quick-action" @click="toggleFullscreen">
            <el-icon><FullScreen /></el-icon>
          </button>
        </el-tooltip>

        <el-dropdown trigger="click" @command="handleCommand">
          <div class="user-info" role="button" tabindex="0" aria-label="用户操作菜单">
            <el-avatar :size="32" class="user-avatar">
              {{ userInitial }}
            </el-avatar>
            <div class="user-meta">
              <strong>{{ displayName }}</strong>
              <span>已登录</span>
            </div>
            <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
          </div>

          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="refresh">
                <el-icon><RefreshRight /></el-icon>
                刷新当前页
              </el-dropdown-item>
              <el-dropdown-item command="fullscreen">
                <el-icon><FullScreen /></el-icon>
                {{ isFullscreen ? '退出全屏' : '进入全屏' }}
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <div class="tabs-wrapper">
      <el-tabs
        v-model="activeTab"
        type="card"
        class="nav-tabs"
        @tab-click="handleTabClick"
        @tab-remove="handleTabRemove"
        @contextmenu.prevent="handleRightClick"
      >
        <el-tab-pane label="首页" name="/" :closable="false" />
        <el-tab-pane
          v-for="tab in visitedTabs"
          :key="tab.key"
          :name="tab.key"
          :label="tab.title"
          :closable="true"
        />
      </el-tabs>
    </div>
  </div>

  <el-dropdown
    ref="contextMenuRef"
    trigger="manual"
    :virtual-ref="virtualTrigger"
    virtual-triggering
    @command="handleContextCommand"
  >
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="refresh">
          <el-icon><RefreshRight /></el-icon>
          刷新页面
        </el-dropdown-item>
        <el-dropdown-item command="close">
          <el-icon><Close /></el-icon>
          关闭当前
        </el-dropdown-item>
        <el-dropdown-item command="close-others">
          <el-icon><FolderRemove /></el-icon>
          关闭其他
        </el-dropdown-item>
        <el-dropdown-item divided command="close-all">
          <el-icon><FolderDelete /></el-icon>
          关闭全部
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter, type RouteLocationNormalized, type RouteLocationRaw } from 'vue-router';
import { ElMessageBox } from 'element-plus';
import type { DropdownInstance } from 'element-plus';
import {
  ArrowDown,
  Close,
  Expand,
  Fold,
  FolderDelete,
  FolderRemove,
  FullScreen,
  RefreshRight,
  SwitchButton
} from '@element-plus/icons-vue';
import { useAppStore } from '@/store/app';
import { useUserStore } from '@/store/user';
import { buildTabFullPath, TAB_CLOSE_EVENT } from '@/utils/tab';

defineOptions({ name: 'NavbarBar' });

type TabItem = {
  key: string;
  fullPath: string;
  title: string;
};

type CloseTabDetail = {
  fullPath?: string;
  fallback?: RouteLocationRaw;
};

const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();

const contextMenuRef = ref<DropdownInstance>();
const currentContextTab = ref<TabItem>({
  key: '/',
  fullPath: '/',
  title: '首页'
});
const virtualTrigger = ref({
  getBoundingClientRect: () => ({
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0
  })
});
const visitedTabs = ref<TabItem[]>([]);
const activeTab = ref(buildTabFullPath(route));
const isFullscreen = ref(Boolean(document.fullscreenElement));

const breadcrumbs = computed(() => {
  const titles = route.matched
    .filter((item) => item.meta?.title)
    .map((item) => String(item.meta.title));

  const deduped: string[] = [];
  titles.forEach((title) => {
    if (deduped.at(-1) !== title) {
      deduped.push(title);
    }
  });

  return deduped.length ? deduped : ['首页'];
});

const currentTitle = computed(() => breadcrumbs.value.at(-1) || '首页');
const displayName = computed(() => userStore.userInfo?.nickname || userStore.userInfo?.username || '系统用户');
const userInitial = computed(() => displayName.value.charAt(0).toUpperCase() || 'U');

function addTab(currentRoute: RouteLocationNormalized) {
  const { path, meta, query } = currentRoute;
  const key = buildTabFullPath(currentRoute);
  const title = query.tabTitle ? String(query.tabTitle) : meta?.title ? String(meta.title) : '';

  if (path === '/' || title === '首页' || !title) {
    return;
  }

  const existingTab = visitedTabs.value.find((tab) => tab.key === key);
  if (existingTab) {
    existingTab.fullPath = currentRoute.fullPath;
    existingTab.title = title;
    return;
  }

  visitedTabs.value.push({
    key,
    fullPath: currentRoute.fullPath,
    title
  });
}

function handleTabRemove(tabKey: string) {
  if (tabKey === '/') {
    return;
  }

  const nextTabs = visitedTabs.value.filter((tab) => tab.key !== tabKey);
  const currentIndex = visitedTabs.value.findIndex((tab) => tab.key === tabKey);
  const fallbackTab = nextTabs[currentIndex - 1] || nextTabs[currentIndex] || nextTabs.at(-1);

  visitedTabs.value = nextTabs;
  if (activeTab.value === tabKey) {
    const target = fallbackTab?.fullPath || '/';
    activeTab.value = fallbackTab?.key || '/';
    router.push(target);
  }
}

function handleTabClick(tab: { props: { name: string } }) {
  const target = visitedTabs.value.find((item) => item.key === tab.props.name);
  router.push(target?.fullPath || tab.props.name);
}

function handleRightClick(event: MouseEvent) {
  const tabNode = (event.target as HTMLElement).closest('.el-tabs__item');
  if (!tabNode) {
    return;
  }

  const tabKey = tabNode.getAttribute('aria-controls')?.replace('pane-', '') || '/';
  currentContextTab.value =
    visitedTabs.value.find((tab) => tab.key === tabKey) || { key: '/', fullPath: '/', title: '首页' };

  virtualTrigger.value.getBoundingClientRect = () => ({
    x: event.clientX,
    y: event.clientY,
    top: event.clientY,
    left: event.clientX,
    right: event.clientX,
    bottom: event.clientY,
    width: 0,
    height: 0
  });

  contextMenuRef.value?.handleOpen();
}

function handleContextCommand(command: string) {
  const { key, fullPath } = currentContextTab.value;

  switch (command) {
    case 'refresh':
      refreshCurrentTab();
      break;
    case 'close':
      handleTabRemove(key);
      break;
    case 'close-others':
      visitedTabs.value = visitedTabs.value.filter((tab) => tab.key === key);
      activeTab.value = key;
      router.push(fullPath);
      break;
    case 'close-all':
      visitedTabs.value = [];
      activeTab.value = '/';
      router.push('/');
      break;
  }
}

function handleProgrammaticClose(event: Event) {
  const detail = (event as CustomEvent<CloseTabDetail>).detail || {};
  const tabKey = detail.fullPath || buildTabFullPath(router.currentRoute.value);
  if (tabKey === '/') {
    return;
  }

  visitedTabs.value = visitedTabs.value.filter((tab) => tab.key !== tabKey);
  if (activeTab.value === tabKey && detail.fallback) {
    router.push(detail.fallback);
  }
}

async function handleCommand(command: string) {
  if (command === 'refresh') {
    refreshCurrentTab();
    return;
  }

  if (command === 'fullscreen') {
    toggleFullscreen();
    return;
  }

  if (command === 'logout') {
    try {
      await ElMessageBox.confirm('确认退出当前登录状态吗？', '系统提示', {
        confirmButtonText: '退出登录',
        cancelButtonText: '取消',
        type: 'warning'
      });
      userStore.logout();
    } catch {
      // 用户取消退出时无需额外处理。
    }
  }
}

function refreshCurrentTab() {
  const { path, query } = router.currentRoute.value;
  router.replace({
    path,
    query: { ...query, _t: Date.now() }
  });
}

async function toggleFullscreen() {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen?.();
    return;
  }
  await document.exitFullscreen?.();
}

function handleFullscreenChange() {
  isFullscreen.value = Boolean(document.fullscreenElement);
}

watch(
  () => route.fullPath,
  () => {
    activeTab.value = buildTabFullPath(route);
    addTab(route);
  },
  { immediate: true }
);

onMounted(() => {
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  window.addEventListener(TAB_CLOSE_EVENT, handleProgrammaticClose as EventListener);
});

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
  window.removeEventListener(TAB_CLOSE_EVENT, handleProgrammaticClose as EventListener);
});
</script>

<style scoped>
.navbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: var(--header-height);
  padding: 12px 18px 10px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(219, 228, 240, 0.92);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.05);
}

.navbar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.navbar-left,
.navbar-right {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.route-meta {
  min-width: 0;
}

.route-line {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex-wrap: wrap;
}

.route-title {
  margin: 0;
  color: var(--app-text);
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
}

.route-hint {
  padding: 3px 8px;
  border-radius: 999px;
  color: var(--app-primary);
  background: var(--app-primary-soft);
  font-size: 12px;
  white-space: nowrap;
}

.nav-toggle,
.quick-action,
.user-info {
  border: 1px solid transparent;
  background: transparent;
}

.nav-toggle,
.quick-action {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: var(--app-text-secondary);
  background: var(--app-surface-soft);
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-toggle:hover,
.quick-action:hover {
  color: var(--app-primary);
  background: #eff6ff;
  border-color: rgba(37, 99, 235, 0.16);
}

:deep(.el-breadcrumb) {
  min-width: 0;
}

:deep(.el-breadcrumb__item) {
  float: none;
}

:deep(.el-breadcrumb__inner) {
  color: var(--app-text-secondary);
  font-weight: 400;
}

:deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
  color: var(--app-text);
  font-weight: 600;
}

.tabs-wrapper {
  min-width: 0;
  overflow: hidden;
  padding: 8px 10px;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(239, 244, 255, 0.92) 0%, rgba(245, 248, 252, 0.9) 100%);
  border: 1px solid rgba(219, 228, 240, 0.88);
}

:deep(.nav-tabs) {
  --el-tabs-header-height: 36px;
}

:deep(.nav-tabs .el-tabs__header) {
  margin: 0;
  border: none;
}

:deep(.nav-tabs .el-tabs__nav) {
  border: none;
}

:deep(.nav-tabs .el-tabs__item) {
  height: 34px;
  line-height: 34px;
  padding: 0 14px;
  margin-right: 8px;
  color: var(--app-text-secondary);
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid transparent !important;
  border-radius: 10px;
  transition: all 0.2s ease;
}

:deep(.nav-tabs .el-tabs__item:hover) {
  color: var(--app-primary);
  background: #eff6ff;
}

:deep(.nav-tabs .el-tabs__item.is-active) {
  color: var(--app-primary);
  background: #eef4ff;
  border-color: rgba(37, 99, 235, 0.18) !important;
  font-weight: 600;
}

:deep(.nav-tabs .el-tabs__item::before),
:deep(.nav-tabs .el-tabs__item::after) {
  display: none !important;
}

:deep(.nav-tabs .el-tabs__item .el-icon-close) {
  margin-left: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
}

:deep(.nav-tabs .el-tabs__item .el-icon-close:hover) {
  color: #ffffff;
  background: var(--app-danger);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 6px 4px 4px;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.user-info:hover {
  background: rgba(37, 99, 235, 0.06);
}

.user-avatar {
  color: #ffffff;
  background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%);
}

.user-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.25;
}

.user-meta strong {
  max-width: 120px;
  color: var(--app-text);
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-meta span,
.dropdown-icon {
  color: var(--app-text-placeholder);
  font-size: 12px;
}

:deep(.el-dropdown-menu__item) {
  min-width: 132px;
}

@media (max-width: 992px) {
  .navbar {
    padding: 12px 14px 10px;
  }

  .route-title {
    font-size: 18px;
  }

  .route-hint,
  .user-meta span {
    display: none;
  }
}

@media (max-width: 768px) {
  .navbar {
    gap: 10px;
  }

  .navbar-top {
    align-items: flex-start;
    flex-direction: column;
  }

  .navbar-left,
  .navbar-right {
    width: 100%;
    justify-content: space-between;
  }

  .route-line {
    gap: 8px;
  }

  .route-title {
    font-size: 17px;
  }

  .user-meta {
    display: none;
  }

  .tabs-wrapper {
    padding: 6px 8px;
  }
}
</style>
