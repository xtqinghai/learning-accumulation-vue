<template>
  <div class="navbar">
    <!-- ========== 面包屑导航区域 ========== -->
    <div class="breadcrumb-wrapper">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="index">
          {{ item }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- ========== 标签页导航区域 ========== -->
    <div class="tabs-wrapper">
      <el-tabs
        v-model="activeTab"
        type="card"
        class="nav-tabs"
        @tab-click="handleTabClick"
        @tab-remove="handleTabRemove"
        @contextmenu.prevent="handleRightClick"
      >
        <!-- 固定首页标签（不可关闭） -->
        <el-tab-pane label="首页" name="/" :closable="false" />

        <!-- 动态标签页（排除首页） -->
        <el-tab-pane
          v-for="tab in visitedTabs"
          :key="tab.path"
          :name="tab.path"
          :label="tab.title"
          :closable="true"
        />
      </el-tabs>
    </div>

    <!-- ========== 用户操作区域 ========== -->
    <div class="user-actions">
      <el-dropdown @command="handleCommand" trigger="click">
        <div class="user-info">
          <el-avatar :size="28" class="user-avatar">
            {{ userStore.userInfo?.username?.charAt(0)?.toUpperCase() || 'U' }}
          </el-avatar>
          <span class="username">{{ userStore.userInfo?.username || '用户' }}</span>
          <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <el-icon><User /></el-icon>个人中心
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon><Setting /></el-icon>系统设置
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><SwitchButton /></el-icon>退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>

  <!-- ========== 右键上下文菜单（虚拟触发） ========== -->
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
          <el-icon><Refresh /></el-icon>刷新页面
        </el-dropdown-item>
        <el-dropdown-item command="close">
          <el-icon><Close /></el-icon>关闭标签
        </el-dropdown-item>
        <el-dropdown-item command="close-others">
          <el-icon><FolderRemove /></el-icon>关闭其他
        </el-dropdown-item>
        <el-dropdown-item divided command="close-all">
          <el-icon><FolderDelete /></el-icon>关闭所有
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script lang="ts" setup>
/**
 * @description 顶部导航栏组件
 * @features 面包屑导航、多标签页管理、用户操作菜单、右键上下文菜单
 */
import { ref, computed, watch, onMounted } from 'vue';
import { useUserStore } from '@/store/user';
import { useRouter, useRoute, type RouteLocationNormalized } from 'vue-router';
import type { DropdownInstance } from 'element-plus';
import {
  ArrowDown, User, Setting, SwitchButton,
  Refresh, Close, FolderRemove, FolderDelete
} from '@element-plus/icons-vue';

defineOptions({ name: 'NavbarBar' });

// ==================== Store & Router ====================
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();

// ==================== 右键菜单相关 ====================
const contextMenuRef = ref<DropdownInstance>();

/** 当前右键选中的标签信息 */
const currentContextTab = ref<{ path: string; title: string }>({
  path: '/',
  title: '首页'
});

/** 虚拟触发器 - 用于定位右键菜单弹出位置 */
const virtualTrigger = ref({
  getBoundingClientRect: () => ({
    x: 0, y: 0,
    top: 0, left: 0, right: 0, bottom: 0,
    width: 0, height: 0
  })
});

// ==================== 标签页状态 ====================
/** 已访问的标签列表（不含首页） */
const visitedTabs = ref<Array<{ path: string; title: string }>>([]);

/** 当前激活的标签路径 */
const activeTab = ref(route.path || '/');

// ==================== 计算属性 ====================
/** 面包屑数据 - 从路由匹配信息中提取 */
const breadcrumbs = computed(() => {
  const matched = route.matched.filter(item => item.meta?.title);
  return matched.length
    ? matched.map(item => item.meta.title as string)
    : ['首页'];
});

// ==================== 标签页操作 ====================
/**
 * 添加新标签页
 * @param route - 路由对象
 * @description 过滤首页和无标题路由，防止重复添加
 */
const addTab = (route: RouteLocationNormalized) => {
  const { path, meta } = route;

  // 跳过首页和无标题的路由
  if (path === '/' || meta.title === '首页' || !meta.title) return;

  // 去重检查
  if (!visitedTabs.value.some(tab => tab.path === path)) {
    visitedTabs.value.push({ path, title: meta.title as string });
  }
};

/**
 * 关闭指定标签页
 * @param tabPath - 标签路径
 */
const handleTabRemove = (tabPath: string) => {
  // 首页不可关闭
  if (tabPath === '/') return;

  visitedTabs.value = visitedTabs.value.filter(tab => tab.path !== tabPath);

  // 如果关闭的是当前标签，跳转到最后一个或首页
  if (activeTab.value === tabPath) {
    const target = visitedTabs.value.at(-1) || { path: '/' };
    activeTab.value = target.path;
    router.push(target.path);
  }
};

/** 标签点击切换路由 */
const handleTabClick = (tab: { props: { name: string } }) => {
  router.push(tab.props.name);
};

// ==================== 右键菜单操作 ====================
/**
 * 处理右键点击事件
 * @param event - 鼠标事件
 */
const handleRightClick = (event: MouseEvent) => {
  const tabNode = (event.target as HTMLElement).closest('.el-tabs__item');
  if (!tabNode) return;

  // 从 aria-controls 属性提取标签路径
  const tabPath = tabNode.getAttribute('aria-controls')?.replace('pane-', '') || '/';

  currentContextTab.value = visitedTabs.value.find(t => t.path === tabPath)
    || { path: '/', title: '首页' };

  // 更新虚拟触发器位置为鼠标点击处
  virtualTrigger.value.getBoundingClientRect = () => ({
    x: event.clientX, y: event.clientY,
    top: event.clientY, left: event.clientX,
    right: event.clientX, bottom: event.clientY,
    width: 0, height: 0
  });

  contextMenuRef.value?.handleOpen();
};

/**
 * 处理右键菜单命令
 * @param command - 命令类型
 */
const handleContextCommand = (command: string) => {
  const { path } = currentContextTab.value;

  switch (command) {
    case 'refresh':
      refreshCurrentTab();
      break;
    case 'close':
      handleTabRemove(path);
      break;
    case 'close-others':
      visitedTabs.value = visitedTabs.value.filter(t => t.path === path);
      activeTab.value = path;
      router.push(path);
      break;
    case 'close-all':
      visitedTabs.value = [];
      activeTab.value = '/';
      router.push('/');
      break;
  }
};

// ==================== 用户操作 ====================
/**
 * 处理用户下拉菜单命令
 * @param command - 命令类型
 */
const handleCommand = (command: string) => {
  switch (command) {
    case 'logout':
      userStore.logout();
      router.push('/login');
      break;
    case 'profile':
      router.push('/profile');
      break;
    case 'settings':
      router.push('/settings');
      break;
  }
};

/** 刷新当前标签页 - 通过改变 query 参数强制重新渲染 */
const refreshCurrentTab = () => {
  const { path, query } = router.currentRoute.value;
  router.replace({
    path,
    query: { ...query, _t: Date.now() }
  });
};

// ==================== 生命周期 & 监听 ====================
/** 监听路由变化，同步更新标签状态 */
watch(
  () => route.path,
  (newPath) => {
    activeTab.value = newPath;
    if (newPath !== '/' && route.meta.title !== '首页') {
      addTab(route);
    }
  },
  { immediate: true }
);

/** 组件挂载时初始化当前路由的标签 */
onMounted(() => {
  if (route.path !== '/' && route.meta.title !== '首页') {
    addTab(route);
  }
});
</script>

<style scoped>
/* ==================== 导航栏容器 ==================== */
.navbar {
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 24px;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

/* ==================== 面包屑区域 ==================== */
.breadcrumb-wrapper {
  flex-shrink: 0;
  min-width: 180px;
}

:deep(.el-breadcrumb__item) {
  font-size: 14px;
}

:deep(.el-breadcrumb__inner) {
  color: #606266;
  font-weight: 400;
}

:deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
  color: #303133;
  font-weight: 500;
}

/* ==================== 标签页区域 ==================== */
.tabs-wrapper {
  flex: 1;
  overflow: hidden;
  min-width: 0;
}

/* 标签页整体样式 */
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

/* 标签项样式 */
:deep(.nav-tabs .el-tabs__item) {
  height: 32px;
  line-height: 32px;
  padding: 0 16px;
  margin-right: 6px;
  font-size: 13px;
  color: #606266;
  background: #f4f4f5;
  border: none !important;
  border-radius: 6px;
  transition: all 0.2s ease;
}

:deep(.nav-tabs .el-tabs__item:hover) {
  color: #409eff;
  background: #ecf5ff;
}

:deep(.nav-tabs .el-tabs__item.is-active) {
  color: #409eff;
  background: #ecf5ff;
  font-weight: 500;
}

/* 移除标签页默认的分隔线 */
:deep(.nav-tabs .el-tabs__item::before),
:deep(.nav-tabs .el-tabs__item::after) {
  display: none !important;
}

/* 关闭按钮样式 */
:deep(.nav-tabs .el-tabs__item .el-icon-close) {
  margin-left: 6px;
  font-size: 12px;
  border-radius: 50%;
  transition: all 0.2s;
}

:deep(.nav-tabs .el-tabs__item .el-icon-close:hover) {
  background: #c0c4cc;
  color: #fff;
}

/* ==================== 用户操作区域 ==================== */
.user-actions {
  flex-shrink: 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  cursor: pointer;
  border-radius: 8px;
  transition: background 0.2s;
}

.user-info:hover {
  background: #f5f7fa;
}

.user-avatar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.username {
  font-size: 14px;
  color: #303133;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown-icon {
  font-size: 12px;
  color: #909399;
  transition: transform 0.2s;
}

.user-info:hover .dropdown-icon {
  transform: rotate(180deg);
}

/* ==================== 下拉菜单样式 ==================== */
:deep(.el-dropdown-menu__item) {
  font-size: 14px;
  padding: 8px 16px;
}

:deep(.el-dropdown-menu__item .el-icon) {
  margin-right: 8px;
}
</style>
