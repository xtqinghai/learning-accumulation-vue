<template>
  <div class="page-container">

    <el-card>
      <div class="toolbar">
        <el-button type="primary" @click="handleAdd">新增机构</el-button>
      </div>

      <el-table :data="deptTree" row-key="id" border default-expand-all>
        <el-table-column prop="name" label="机构名称" min-width="220" />
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? "正常" : "禁用" }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" text @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" text @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <DeptForm ref="formRef" @success="loadTree" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getDeptTree, deleteDept } from "@/api/sys/dept";
import DeptForm from "./DeptForm.vue";
// 定义部门数据结构类型
interface DeptItem {
  id: number;
  name: string;
  sort: number;
  status: number;
  // 可根据实际返回字段添加更多属性
  children?: DeptItem[];
}
const deptTree = ref([]);
const formRef = ref();

async function loadTree() {
  const res = await getDeptTree();
  deptTree.value = res;
}

function handleAdd() {
  formRef.value.open(null, deptTree.value);
}

function handleEdit(row: DeptItem) {
  formRef.value.open(row, deptTree.value);
}

async function handleDelete(row: DeptItem) {
  await deleteDept(row.id);
  await loadTree();
}

onMounted(loadTree);
</script>

<style scoped>
.page-container {
  padding: 20px;
}
.toolbar {
  margin-bottom: 10px;
}
</style>
