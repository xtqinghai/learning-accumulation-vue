<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.el-menu--popup {
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
}

.el-menu-item:hover,
.el-submenu__title:hover {
  background-color: var(--color-background-soft);
}

.el-table th {
  background-color: var(--color-background-soft);
  color: var(--color-text);
}

/* 在 App.vue 或全局样式中 */
body {
  color: var(--color-text-light);
}
</style>
