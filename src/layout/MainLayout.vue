<template>
  <div class="layout-container">
    <!-- ========== 侧边栏 ========== -->
    <aside class="layout-sidebar" :class="{ 'is-collapsed': isCollapsed }">
      <Sidebar />
    </aside>

    <!-- ========== 主内容区域 ========== -->
    <main class="layout-main">
      <!-- 顶部导航栏 -->
      <header class="layout-header">
        <Navbar />
      </header>

      <!-- 内容容器 -->
      <section class="layout-content">
        <!--
          路由视图渲染
          关键点：
          1. 使用 slot 提供的 Component 和 route
          2. key 使用 currentRoute.fullPath 确保路由变化时组件重新渲染
          3. 暂时移除 keep-alive 和 transition 以确保稳定性
        -->
        <router-view v-slot="{ Component, route: currentRoute }">
          <component
            :is="Component"
            v-if="Component"
            :key="currentRoute.fullPath"
          />
        </router-view>
      </section>
    </main>
  </div>
</template>

<script lang="ts" setup>
/**
 * @description 主布局组件
 * @features 响应式侧边栏、页面缓存、路由过渡动画
 */
import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';
import { computed } from 'vue';
import { useAppStore } from '@/store/app';

defineOptions({ name: 'MainLayout' });

const appStore = useAppStore();
const isCollapsed = computed(() => appStore.sidebarCollapsed);
</script>

<style scoped>
/* ==================== 布局容器 ==================== */
.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background: #f0f2f5;
  contain: layout paint;
}

/* ==================== 侧边栏 ==================== */
.layout-sidebar {
  width: 220px;
  height: 100vh;
  flex-shrink: 0;
  transition: width 0.18s ease-out;
  will-change: width;
  contain: layout paint;
  z-index: 100;
}

.layout-sidebar.is-collapsed {
  width: 64px;
}

/* ==================== 主内容区 ==================== */
.layout-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}

/* ==================== 顶部导航栏 ==================== */
.layout-header {
  flex-shrink: 0;
  z-index: 99;
}

/* ==================== 内容区域 ==================== */
.layout-content {
  flex: 1;
  padding: 0 20px;
  overflow: auto;
  background: #f0f2f5;
}

/* 内容区域内的页面卡片样式（可选，建议在各页面组件中自行实现） */
.layout-content > :deep(.page-container) {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

/* ==================== 路由过渡动画 ==================== */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 992px) {
  .layout-sidebar {
    width: 64px;
  }

  .layout-content {
    padding: 16px;
  }
}

@media (max-width: 768px) {
  .layout-sidebar {
    position: fixed;
    left: 0;
    top: 0;
    transform: translateX(-100%);
  }

  .layout-sidebar.is-visible {
    transform: translateX(0);
  }

  .layout-content {
    padding: 12px;
  }
}
</style>
