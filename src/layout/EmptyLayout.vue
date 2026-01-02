<template>
  <!--
    空布局容器组件
    @description 用于目录级菜单的占位，作为子路由的容器
   -->
  <div class="empty-layout">
    <!--
      使用 v-slot 检查是否有子组件需要渲染
      这比检查 matched.length 更准确
    -->
    <router-view v-slot="{ Component }">
      <component :is="Component" v-if="Component" />
      <div v-else class="empty-placeholder">
        <el-icon class="placeholder-icon" :size="48">
          <FolderOpened />
        </el-icon>
        <p class="placeholder-text">请选择左侧子菜单</p>
      </div>
    </router-view>
  </div>
</template>

<script lang="ts" setup>
/**
 * @description 空布局组件 - 目录级菜单容器
 * @usage 用于有子菜单的目录路由，当直接访问目录时显示提示
 */
import { FolderOpened } from '@element-plus/icons-vue';

defineOptions({ name: 'EmptyLayout' });
</script>

<style scoped>
.empty-layout {
  height: 100%;
  min-height: 200px;
}

.empty-placeholder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 300px;
  color: #909399;
}

.placeholder-icon {
  color: #c0c4cc;
  margin-bottom: 16px;
}

.placeholder-text {
  font-size: 14px;
  margin: 0;
}
</style>
