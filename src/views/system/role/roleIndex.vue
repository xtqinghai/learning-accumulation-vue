<template>
  <div class="page-container">
      <!-- 搜索区域 -->
      <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
        <el-form :inline="true" :model="queryParams">

          <el-form-item label="角色名称">
            <el-input v-model="queryParams.name" placeholder="角色名称" />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
            <el-button type="success" @click="handleAdd">新增角色</el-button>
          </el-form-item>

        </el-form>
      </el-card>
    <el-card>
      <el-table :data="tableData.records" border style="width: 100%" max-height="calc(100vh - 235px)">
        <el-table-column type="index" width="50" />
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
        v-model:total="tableData.total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :size="queryParams.pageSize"
        :disabled="disabled"
        :background="background"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="(val)=>{queryParams.pageSize=val;loadData();}"
        @current-change="(val)=>{queryParams.pageNum=val;loadData();}"
      />

    </el-card>

    <RoleForm ref="formRef" @refresh="loadData" />
    <RoleMenu ref="menuRef" @refresh="loadData" />
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, reactive, onMounted } from "vue";
import { getRolePage, deleteRole } from "@/api/system/role";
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
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  name: '',
})

const tableData = reactive({
  records: [],
  total: 0
});
const handleSearch = () => {
  queryParams.value.pageNum = 1
  loadData()
}
async function loadData() {
  const res = await getRolePage(queryParams.value);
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
  padding: 0;
}
.toolbar {
  margin-bottom: 10px;
}
</style>
