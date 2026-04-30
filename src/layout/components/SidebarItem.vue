<template>
  <el-sub-menu v-if="hasChildren" :index="submenuIndex">
    <template #title>
      <el-icon>
        <component :is="resolvedIcon" />
      </el-icon>
      <span>{{ item.name }}</span>
    </template>

    <SidebarItem
      v-for="child in children"
      :key="child.id"
      :item="child"
    />
  </el-sub-menu>

  <el-menu-item v-else :index="item.path">
    <el-icon>
      <component :is="resolvedIcon" />
    </el-icon>
    <span>{{ item.name }}</span>
    <el-tag
      v-if="isExternalLink"
      class="external-tag"
      size="small"
      effect="plain"
    >
      外链
    </el-tag>
  </el-menu-item>
</template>

<script setup lang="ts">
import type { MenuItem } from '@/store/menu';

defineOptions({ name: 'SidebarItem' });

const props = defineProps<{
  item: MenuItem;
}>();

const children = (props.item.children || []).filter((child) => !child.hidden);
const hasChildren = children.length > 0 && props.item.type !== 3;
const isExternalLink = props.item.type === 3 && /^https?:\/\//.test(props.item.component || '');
const resolvedIcon = props.item.icon || 'Menu';
const submenuIndex = `menu-${props.item.id}`;
</script>

<style scoped>
.external-tag {
  margin-left: auto;
  border-color: rgba(191, 219, 254, 0.4);
  color: #bfdbfe;
  background: rgba(37, 99, 235, 0.16);
}
</style>
