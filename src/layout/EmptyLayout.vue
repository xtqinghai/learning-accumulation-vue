<template>
  <div class="empty-layout">
    <router-view v-slot="{ Component }">
      <component :is="Component" v-if="Component" />

      <div v-else class="empty-placeholder">
        <el-icon class="placeholder-icon" :size="46">
          <FolderOpened />
        </el-icon>
        <p class="placeholder-title">请选择左侧菜单中的功能项</p>
        <span class="placeholder-text">当前目录仅作为分组容器，进入子菜单后即可查看具体内容。</span>
      </div>
    </router-view>
  </div>
</template>

<script lang="ts" setup>
import { FolderOpened } from '@element-plus/icons-vue';

defineOptions({ name: 'EmptyLayout' });
</script>

<style scoped>
.empty-layout {
  min-height: 100%;
}

.empty-placeholder {
  min-height: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
  border: 1px dashed var(--app-border-strong);
  border-radius: var(--app-radius-md);
  color: var(--app-text-secondary);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(248, 250, 252, 0.96));
}

.placeholder-icon {
  color: var(--app-primary);
}

.placeholder-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--app-text);
}

.placeholder-text {
  max-width: 420px;
  text-align: center;
  font-size: 13px;
  line-height: 1.7;
}
</style>
