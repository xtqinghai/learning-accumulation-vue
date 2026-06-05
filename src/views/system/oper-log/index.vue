<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px; min-height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="模块名称" prop="module">
          <el-input
            v-model="queryParams.module"
            placeholder="请输入模块名称"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="方法名称" prop="method">
          <el-input
            v-model="queryParams.method"
            placeholder="请输入方法名称"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="请求方式" prop="requestMethod">
          <el-input
            v-model="queryParams.requestMethod"
            placeholder="请输入请求方式"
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
        <el-table-column prop="module" label="模块名称" min-width="140" align="center" />
        <el-table-column prop="type" label="操作类型" min-width="120" align="center" />
        <el-table-column prop="method" label="方法名称" min-width="220" align="center" show-overflow-tooltip />
        <el-table-column prop="requestMethod" label="请求方式" min-width="100" align="center" />
        <el-table-column prop="operName" label="操作人" min-width="100" align="center" />
        <el-table-column prop="operIp" label="操作 IP" min-width="140" align="center" show-overflow-tooltip />
        <el-table-column prop="operUrl" label="请求 URL" min-width="220" align="center" show-overflow-tooltip />
        <el-table-column prop="operParam" label="请求参数" min-width="220" align="center" show-overflow-tooltip />
        <el-table-column prop="jsonResult" label="返回结果" min-width="220" align="center" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="errorMsg" label="错误信息" min-width="180" align="center" show-overflow-tooltip />
        <el-table-column prop="operTime" label="操作时间" min-width="180" align="center" />
        <el-table-column prop="executionTime" label="执行耗时(ms)" min-width="120" align="center" />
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
import OperLogAPI, { type OperLogPageQuery, type OperLogPageVO } from '@/api/system/oper-log-api';

defineOptions({
  name: 'OperLog',
  inheritAttrs: false
});

const queryFormRef = ref<FormInstance>();
const loading = ref(false);
const total = ref(0);

const queryParams = reactive<OperLogPageQuery>({
  pageNum: 1,
  pageSize: 10,
  module: '',
  method: '',
  requestMethod: ''
});

const pageData = ref<OperLogPageVO[]>([]);

async function loadData() {
  loading.value = true;
  try {
    const data = await OperLogAPI.getPage(queryParams);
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
