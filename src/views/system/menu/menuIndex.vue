<template>
  <div class="page-container">
    <el-card>
      <div class="toolbar">
        <el-button type="primary" @click="handleAdd">新增菜单</el-button>
      </div>

      <el-table
        :data="menuData"
        row-key="id"
        border
        default-expand-all
        :tree-props="{ children: 'children' }"
      >
        <el-table-column type="index" width="50" />
        <el-table-column prop="name" label="菜单名称" />
        <el-table-column label="类型" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.type === 0" type="info">目录</el-tag>
            <el-tag v-else-if="row.type === 1" type="success">菜单</el-tag>
            <el-tag v-else-if="row.type === 2" type="warning">按钮</el-tag>
            <el-tag v-else type="primary">外链</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="path" label="路由路径" />
        <el-table-column prop="component" label="组件路径" />
        <el-table-column prop="sort" label="排序" width="80" />

        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button text type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <MenuForm ref="formRef" @success="loadData" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { deleteMenu, getMenuTree } from '@/api/system/menu';
import type { SysMenu } from '@/types/auth';
import MenuForm from './MenuForm.vue';

interface MenuFormExpose {
  open: (id?: number) => Promise<void> | void;
}

const formRef = ref<MenuFormExpose>();
const menuData = ref<SysMenu[]>([]);

function handleEdit(row: SysMenu) {
  void formRef.value?.open(row.id);
}

async function loadData() {
  menuData.value = await getMenuTree();
}

function handleAdd() {
  void formRef.value?.open();
}

async function handleDelete(row: SysMenu) {
  await deleteMenu(row.id);
  await loadData();
}

onMounted(() => {
  void loadData();
});
</script>

<style scoped>
.page-container {
  padding: 0;
}

.toolbar {
  margin-bottom: 15px;
}
</style>
