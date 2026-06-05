<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px; min-height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="queryParams.username"
            placeholder="请输入用户名"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
          <el-button icon="Refresh" @click="handleResetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table v-loading="loading" :data="pageData" border max-height="calc(100vh - 235px)">
        <el-table-column prop="username" label="用户名" min-width="140" align="center" />
        <el-table-column prop="ip" label="登录 IP" min-width="140" align="center" />
        <el-table-column prop="location" label="IP 归属地" min-width="160" align="center" />
        <el-table-column prop="browser" label="浏览器" min-width="160" align="center" />
        <el-table-column prop="os" label="操作系统" min-width="160" align="center" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="msg" label="提示信息" min-width="180" align="center" show-overflow-tooltip />
        <el-table-column prop="loginTime" label="登录时间" min-width="180" align="center" />
      </el-table>

      <el-pagination
        v-model:total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handlePageSizeChange"
        @current-change="handlePageChange"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import type { FormInstance } from 'element-plus';
import LoginLogAPI, { type LoginLogPageQuery, type LoginLogPageVO } from '@/api/system/login-log-api';

defineOptions({
  name: 'LoginLog',
  inheritAttrs: false
});

const queryFormRef = ref<FormInstance>();
const loading = ref(false);
const total = ref(0);

const queryParams = reactive<LoginLogPageQuery>({
  pageNum: 1,
  pageSize: 10,
  username: ''
});

const pageData = ref<LoginLogPageVO[]>([]);

async function loadData() {
  loading.value = true;
  try {
    const data = await LoginLogAPI.getPage(queryParams);
    pageData.value = data.records || [];
    total.value = data.total || 0;
  } finally {
    loading.value = false;
  }
}

async function handleQuery() {
  queryParams.pageNum = 1;
  await loadData();
}

async function handleResetQuery() {
  queryFormRef.value?.resetFields();
  queryParams.pageNum = 1;
  queryParams.pageSize = 10;
  await loadData();
}

async function handlePageSizeChange(pageSize: number) {
  queryParams.pageSize = pageSize;
  queryParams.pageNum = 1;
  await loadData();
}

async function handlePageChange(pageNum: number) {
  queryParams.pageNum = pageNum;
  await loadData();
}

onMounted(loadData);
</script>
