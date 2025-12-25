<template>
  <div class="navbar">
    <!-- 面包屑区域 -->
    <div class="breadcrumb">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="index">
          {{ item }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 标签页区域 -->
    <div class="tabs-container">
      <el-tabs
        v-model="activeTab"
        type="card"
        @tab-click="handleTabClick"
        @tab-remove="handleTabRemove"
        @contextmenu.prevent="handleRightClick"
        class="custom-tabs"
      >
        <!-- 固定首页标签（不可关闭） -->
        <el-tab-pane label="首页" name="/" :closable="false" />

        <!-- 动态标签页（过滤首页） -->
        <el-tab-pane
          v-for="tab in visitedTabs"
          :key="tab.path"
          :name="tab.path"
          :label="tab.title"
          :closable="true"
        />
      </el-tabs>
    </div>

    <!-- 用户操作区域 -->
    <div class="right-tools">
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          {{ userStore.userInfo?.username || '用户' }}
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>

  <!-- 右键菜单（官方虚拟触发） -->
  <el-dropdown
    ref="contextMenuRef"
    trigger="manual"
    :virtual-ref="virtualTrigger"
    virtual-triggering
    @command="handleContextCommand"
  >
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="refresh">刷新</el-dropdown-item>
        <el-dropdown-item command="close">关闭</el-dropdown-item>
        <el-dropdown-item command="close-others">关闭其他</el-dropdown-item>
        <el-dropdown-item divided command="close-all">关闭所有</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>

</template>

<script lang="ts" setup>
import { ref, computed, watch, onMounted , } from 'vue';
import { useUserStore } from '@/store/user';
import { useRouter, useRoute, type RouteLocationNormalized } from 'vue-router';
import type { DropdownInstance } from 'element-plus';

defineOptions({
  name: "NavbarBar"
});

const userStore = useUserStore();
const router = useRouter();
const route = useRoute();

const contextMenuRef = ref<DropdownInstance>();
const currentContextTab = ref<{ path: string; title: string }>({
  path: '/',
  title: '首页'
});

//虚拟触发对象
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

// 已访问标签（严格排除首页）
const visitedTabs = ref<Array<{ path: string; title: string }>>([]);
const activeTab = ref(route.path || '/');

// 面包屑计算
const breadcrumbs = computed(() => {
  const matched = route.matched.filter(item => item.meta?.title);
  return matched.length ? matched.map(item => item.meta.title as string) : ['首页'];
});

// 添加标签：严格过滤首页（解决重复）
const addTab = (route: RouteLocationNormalized) => {
  const { path, meta } = route;
  // 核心：首页路径（/）和首页标题（首页）都过滤
  if (path === '/' || meta.title === '首页' || !meta.title) return;
  // 去重
  if (!visitedTabs.value.some(tab => tab.path === path)) {
    visitedTabs.value.push({ path, title: meta.title as string });
  }
};

// 处理标签关闭
const handleTabRemove = (tabPath: string) => {
  if (tabPath === '/') return;
  visitedTabs.value = visitedTabs.value.filter(tab => tab.path !== tabPath);
  if (activeTab.value === tabPath) {
    const target = visitedTabs.value.at(-1) || { path: '/' };
    activeTab.value = target.path;
    router.push(target.path);
  }
};

// 标签点击切换路由
const handleTabClick = (tab: { name: string }) => {
  if (tab.name !== route.path) router.push(tab.name as string);
};

// 右键菜单（修复文字颜色）
const handleRightClick = (event: MouseEvent) => {
  const tabNode = (event.target as HTMLElement).closest('.el-tabs__item');
  if (!tabNode) return;

  const tabPath =
    tabNode.getAttribute('aria-controls')?.replace('pane-', '') || '/';

  currentContextTab.value =
    visitedTabs.value.find(t => t.path === tabPath) || {
      path: '/',
      title: '首页'
    };

  // 设置虚拟触发位置（鼠标点）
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
};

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


// 处理退出登录
const handleCommand = (command: string) => {
  if (command === 'logout') {
    userStore.logout();
    router.push('/login');
  }
};
const refreshCurrentTab = () => {
  const { path, query } = router.currentRoute.value;
  router.replace({
    path,
    query: {
      ...query,
      _t: Date.now() // 强制改变 key
    }
  });
};
// 监听路由变化（彻底排除首页）
watch(
  () => route.path,
  (newPath) => {
    activeTab.value = newPath;
    // 仅非首页+非首页标题的路由才添加
    if (newPath !== '/' && route.meta.title !== '首页') addTab(route);
  },
  { immediate: true }
);

// 初始化（排除首页）
onMounted(() => {
  if (route.path !== '/' && route.meta.title !== '首页') addTab(route);
});
</script>

<style scoped>
.navbar {
  height: 55px;
  border-bottom: 1px solid #dcdfe6;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  gap: 20px;
  box-sizing: border-box;
  background: #000;
}

.breadcrumb {
  font-size: 14px;
  font-weight: 500;
  min-width: 200px;
  color: #fff;
  background: rgba(120, 114, 114, 0.1);
}

.tabs-container {
  flex: 1;
  overflow-x: auto;
  max-width: calc(100% - 240px);
  padding: 4px 0;
}

:deep(.custom-tabs .el-tabs__item) {
  color: #333;
  background: #f5f7fa;
  min-width: 80px;
  padding: 0 14px;
  margin-right: 6px;
  margin-top: 10px;

  /* 关键 */
  border-radius: 8px;
  border: none !important;
}

:deep(.custom-tabs .el-tabs__item.is-active) {
  background: #fff;
  color: #409eff;
  border-radius: 8px;
}

:deep(.custom-tabs .el-tabs__item:hover) {
  background: #eef2f7;
}

.right-tools {
  cursor: pointer;
  min-width: 80px;
  text-align: right;
  color: #fff;
}

/* 右键菜单样式（文字黑色） */
:deep(.right-click-menu) {
  user-select: none;
  color: #333 !important; /* 强制黑色文字 */
}

:deep(.right-click-menu .menu-item) {
  //padding: 8px 12px;
  cursor: pointer;
  font-size: 14px;
  //border-bottom: 1px solid #eee;
  color: #333; /* 继承黑色 */
}

:deep(.right-click-menu .menu-item:last-child) {
  border-bottom: none;
}

:deep(.right-click-menu .menu-item:hover) {
  background: #09f3c5;
}

:deep .el-tabs--card>.el-tabs__header .el-tabs__nav {
  border: 0 !important;
  border-bottom: none;
  border-radius: 4px 4px 0 0;
  box-sizing: border-box;
}

:deep .el-tabs--card>.el-tabs__header {
  border: 0 !important;
  box-sizing: border-box;
  height: var(--el-tabs-header-height);
}
:deep .el-tabs--card>.el-tabs__header {
   border: 0 !important;
   box-sizing: border-box;
   height: var(--el-tabs-header-height);
 }

:deep(.el-tabs--card > .el-tabs__header .el-tabs__item::before),
:deep(.el-tabs--card > .el-tabs__header .el-tabs__item::after) {
  display: none !important;
}

:deep(.el-dropdown-menu__item) {
  font-size: 14px;
}



:deep (.el-breadcrumb__item) {
  color: var(--el-text-color-regular);
}
</style>
