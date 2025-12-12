<template>
  <div class="page-container">
    <el-card>

      <div class="toolbar">
        <el-button type="primary" @click="handleAdd">新增角色</el-button>
      </div>

      <el-table :data="tableData.records" border style="width: 100%">
        <el-table-column prop="name" label="角色名称" />
        <el-table-column prop="code" label="角色编码" />
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? "正常" : "禁用" }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="260">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button text type="primary" @click="handleAssign(row)">
              分配权限
            </el-button>
            <el-button text type="danger" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>

      </el-table>

      <el-pagination
        background
        layout="prev, pager, next"
        :total="tableData.total"
        :page-size="query.size"
        @current-change="(p:number)=>{query.page=p; loadData();}"
      />

    </el-card>

    <RoleForm ref="formRef" @success="loadData" />
    <RoleMenu ref="menuRef" @success="loadData" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { getRolePage, deleteRole } from "@/api/sys/role";
import RoleForm from "./RoleForm.vue";
import RoleMenu from "./RoleMenuForm.vue";

const formRef = ref();
const menuRef = ref();
interface Role {
  id: number;
  name: string;
  code: string;
  sort: number;
  status: number; // 1 表示正常，0 表示禁用
}

const query = reactive({
  pageNum: 1,
  pageSize: 10
});

const tableData = reactive({
  records: [],
  total: 0
});

async function loadData() {
  const res = await getRolePage(query);
  tableData.records = res.records;
  tableData.total = res.total;
}

function handleAdd() {
  formRef.value.open(null);
}

function handleEdit(row: Role) {
  formRef.value.open(row);
}

function handleAssign(row: Role) {
  menuRef.value.open(row.id);
}

async function handleDelete(row: Role) {
  await deleteRole(row.id);
  await loadData();
}

onMounted(loadData);
</script>

<style scoped>
.page-container {
  padding: 20px;
}
.toolbar {
  margin-bottom: 10px;
}
</style>
