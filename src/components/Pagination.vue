<template>
  <div class="pagination-wrapper">
    <el-pagination
      :current-page="page"
      :page-size="limit"
      :page-sizes="[10, 20, 50, 100]"
      :total="total"
      background
      layout="total, sizes, prev, pager, next, jumper"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  total: number;
  page: number;
  limit: number;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:page', 'update:limit', 'pagination']);

function emitPagination(page: number, limit: number) {
  emit('update:page', page);
  emit('update:limit', limit);
  emit('pagination');
}

function handleCurrentChange(currentPage: number) {
  emitPagination(currentPage, props.limit);
}

function handleSizeChange(pageSize: number) {
  emitPagination(1, pageSize);
}
</script>

<style scoped>
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
