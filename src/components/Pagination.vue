<template>
  <div class="pagination-wrapper">
    <el-pagination
      :current-page="currentPage"
      :page-size="pageSize"
      :page-sizes="[10, 20, 50, 100]"
      :total="totalCount"
      background
      layout="total, sizes, prev, pager, next, jumper"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

defineOptions({ name: 'AppPagination' });

interface Props {
  total: number | string;
  page: number | string;
  limit: number | string;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:page', 'update:limit', 'pagination']);

const currentPage = computed(() => Number(props.page) || 1);
const pageSize = computed(() => Number(props.limit) || 10);
const totalCount = computed(() => Number(props.total) || 0);

function emitPagination(page: number, limit: number) {
  emit('update:page', page);
  emit('update:limit', limit);
  emit('pagination');
}

function handleCurrentChange(currentPage: number) {
  emitPagination(currentPage, pageSize.value);
}

function handleSizeChange(pageSize: number) {
  emitPagination(1, pageSize);
}
</script>

<style scoped>
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  margin-top: 16px;
  overflow-x: auto;
}

.pagination-wrapper :deep(.el-pagination) {
  flex-wrap: wrap;
  justify-content: flex-end;
  row-gap: 10px;
  min-width: fit-content;
}

@media (max-width: 768px) {
  .pagination-wrapper {
    justify-content: center;
  }

  .pagination-wrapper :deep(.el-pagination) {
    justify-content: center;
  }
}
</style>
