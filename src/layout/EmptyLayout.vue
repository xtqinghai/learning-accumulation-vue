<!-- EmptyLayout.vue -->
<template>
  <div v-if="$route.matched.length === 1" class="empty-tip">
    请选择左侧子菜单
  </div>
  <router-view v-else />
</template>

<style scoped>
.empty-tip {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #999;
}
</style>
