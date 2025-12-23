<template>
  <div class="layout-container">
    <div class="sidebar">
      <Sidebar />
    </div>
    <div class="main-container">
      <Navbar />
      <div class="content-container">
        <router-view v-slot="{ Component, route }">
          <keep-alive :include="cachedViews">
            <component :is="Component" :key=routeKey />
          </keep-alive>
        </router-view>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();

const routeKey = computed(() => {
  return route.path + (route.query._t || '');
});
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden; /* 防止整体溢出 */
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.sidebar {
  width: 220px;
  height: 100vh;
  border-right: 1px solid var(--color-border);
  flex-shrink: 0;
  background-color: var(--color-background-soft);
}

.content-container {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  overflow-x: hidden;
  width: 100%;
  box-sizing: border-box;
}

/* 响应式优化 */
@media (max-width: 768px) {
  .sidebar {
    width: 60px;
  }
}
</style>
