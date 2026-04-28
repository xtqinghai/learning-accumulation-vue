<template>
  <div class="right-toolbar">
    <el-tooltip content="刷新" placement="top">
      <el-button circle icon="Refresh" @click="emit('queryTable')" />
    </el-tooltip>
    <el-tooltip :content="showSearch ? '隐藏搜索' : '显示搜索'" placement="top">
      <el-button circle icon="Search" @click="toggleSearch" />
    </el-tooltip>
  </div>
</template>

<script setup lang="ts">
interface Props {
  showSearch?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showSearch: true
});

const emit = defineEmits(['update:showSearch', 'queryTable']);

function toggleSearch() {
  emit('update:showSearch', !props.showSearch);
}
</script>

<style scoped>
.right-toolbar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
</style>
