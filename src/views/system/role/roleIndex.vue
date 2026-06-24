<template>
  <div class="page-container">
    <el-card class="mb-2" style="margin-bottom: 6px; height: 70px">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="角色名称">
          <el-input v-model="queryParams.name" placeholder="请输入角色名称" />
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
              {{ row.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="260">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button text type="primary" @click="handleAssign(row)">分配权限</el-button>
            <el-button text type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:total="tableData.total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        size="default"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handlePageSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>

    <RoleForm ref="formRef" @refresh="loadData" />
    <RoleMenu ref="menuRef" @refresh="loadData" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { deleteRole, getRolePage, type RolePageParams, type RolePageRecord } from '@/api/system/role';
import RoleForm from './RoleForm.vue';
import RoleMenu from './RoleMenuForm.vue';

interface RoleFormExpose {
  open: (role: RolePageRecord | null) => void;
}

interface RoleMenuExpose {
  open: (id: number) => void;
}

const formRef = ref<RoleFormExpose>();
const menuRef = ref<RoleMenuExpose>();

const queryParams = reactive<Required<Pick<RolePageParams, 'pageNum' | 'pageSize'>> & Pick<RolePageParams, 'name'>>({
  pageNum: 1,
  pageSize: 10,
  name: ''
});

const tableData = reactive<{
  records: RolePageRecord[];
  total: number;
}>({
  records: [],
  total: 0
});

function handleSearch() {
  queryParams.pageNum = 1;
  void loadData();
}

function handleReset() {
  queryParams.pageNum = 1;
  queryParams.pageSize = 10;
  queryParams.name = '';
  void loadData();
}

async function loadData() {
  const res = await getRolePage(queryParams);
  tableData.records = res.records;
  tableData.total = res.total;
}

function handleAdd() {
  formRef.value?.open(null);
}

function handleEdit(row: RolePageRecord) {
  formRef.value?.open(row);
}

function handleAssign(row: RolePageRecord) {
  menuRef.value?.open(row.id);
}

async function handleDelete(row: RolePageRecord) {
  await deleteRole(row.id);
  await loadData();
}

function handlePageSizeChange(value: number) {
  queryParams.pageSize = value;
  void loadData();
}

function handleCurrentChange(value: number) {
  queryParams.pageNum = value;
  void loadData();
}

onMounted(() => {
  void loadData();
});
</script>

<style scoped>
.page-container {
  padding: 0;
}
</style>
