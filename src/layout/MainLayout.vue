<template>
  <div class="layout-container">

    <div class="sidebar">
      <Sidebar />
    </div>
    <div class="main-container">
      <Navbar />

      <div class="content-container">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw; /* 确保布局容器占满整个视窗宽度 */
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 允许主容器收缩 */
}

.content-container {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  width: 100%; /* 确保内容容器占满可用宽度 */
  box-sizing: border-box; /* 包含padding在内计算宽度 */
}

.sidebar {
  width: 220px;
  height: 100vh;
  border-right: 1px solid #dcdfe6;
  flex-shrink: 0; /* 防止侧边栏在空间不足时收缩 */
}

/* 响应式优化 */
@media (max-width: 768px) {
  .sidebar {
    width: 60px; /* 移动端折叠侧边栏 */
  }
}
</style>
