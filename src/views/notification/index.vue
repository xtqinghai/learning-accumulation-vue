<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="消息状态" prop="readStatus">
          <el-select v-model="queryParams.readStatus" clearable placeholder="全部消息" style="width: 150px">
            <el-option label="未读" :value="0" />
            <el-option label="已读" :value="1" />
          </el-select>
        </el-form-item>
        <el-form-item label="消息类型" prop="type">
          <el-select v-model="queryParams.type" clearable placeholder="全部类型" style="width: 150px">
            <el-option label="工作流" value="WORKFLOW" />
            <el-option label="系统" value="SYSTEM" />
          </el-select>
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
          <el-button icon="Refresh" @click="handleResetQuery">重置</el-button>
          <el-button :disabled="unreadCount === 0" type="success" icon="Check" @click="handleMarkAllRead">
            全部标记已读（{{ unreadCount }}）
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table v-loading="loading" :data="pageData" border row-key="id" :row-class-name="rowClassName">
        <el-table-column label="状态" width="86" align="center">
          <template #default="{ row }">
            <el-tag :type="row.readStatus === 0 ? 'danger' : 'info'">
              {{ row.readStatus === 0 ? '未读' : '已读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="100" align="center">
          <template #default="{ row }">
            {{ typeLabel(row.type) }}
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">{{ row.title }}</el-button>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="内容" min-width="360" show-overflow-tooltip />
        <el-table-column prop="createTime" label="接收时间" width="180" align="center">
          <template #default="{ row }">{{ formatDate(row.createTime) }}</template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" width="210" align="center">
          <template #default="{ row }">
            <el-button v-if="row.readStatus === 0" type="primary" link icon="Check" @click="handleMarkRead(row)">
              标记已读
            </el-button>
            <el-button v-if="row.actionUrl" type="success" link icon="Position" @click="handleGo(row)">
              去处理
            </el-button>
            <el-button type="danger" link icon="Delete" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <Pagination
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :total="total"
        @pagination="loadData"
      />
    </el-card>

    <el-dialog v-model="detailVisible" :title="selectedNotification?.title || '消息详情'" width="620px">
      <div class="notification-detail">{{ selectedNotification?.content }}</div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
        <el-button v-if="selectedNotification?.actionUrl" type="primary" @click="handleGo(selectedNotification)">
          去处理
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance } from 'element-plus';
import { useRouter } from 'vue-router';
import NotificationAPI, {
  type NotificationPageQuery,
  type NotificationPageVO
} from '@/api/notification';
import Pagination from '@/components/Pagination.vue';

defineOptions({
  name: 'Notification',
  inheritAttrs: false
});

const router = useRouter();
const queryFormRef = ref<FormInstance>();
const loading = ref(false);
const total = ref(0);
const unreadCount = ref(0);
const pageData = ref<NotificationPageVO[]>([]);
const detailVisible = ref(false);
const selectedNotification = ref<NotificationPageVO>();
const queryParams = reactive<NotificationPageQuery>({
  pageNum: 1,
  pageSize: 10
});

async function loadData() {
  loading.value = true;
  try {
    const [page, unread] = await Promise.all([NotificationAPI.getPage(queryParams), NotificationAPI.getUnreadCount()]);
    pageData.value = page.records || [];
    total.value = page.total || 0;
    unreadCount.value = unread.unreadCount || 0;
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

async function markRead(row: NotificationPageVO) {
  if (row.readStatus === 1) {
    return;
  }
  await NotificationAPI.markRead(row.id);
  row.readStatus = 1;
  unreadCount.value = Math.max(0, unreadCount.value - 1);
}

async function handleMarkRead(row: NotificationPageVO) {
  await markRead(row);
  ElMessage.success('已标记为已读');
}

async function handleMarkAllRead() {
  await NotificationAPI.markAllRead();
  pageData.value.forEach((item) => {
    item.readStatus = 1;
  });
  unreadCount.value = 0;
  ElMessage.success('全部消息已标记为已读');
}

async function handleView(row: NotificationPageVO) {
  await markRead(row);
  selectedNotification.value = row;
  detailVisible.value = true;
}

async function handleGo(row: NotificationPageVO) {
  await markRead(row);
  detailVisible.value = false;
  await router.push(row.actionUrl || '/notification');
}

async function handleDelete(row: NotificationPageVO) {
  await ElMessageBox.confirm('确认删除这条消息吗？', '提示', {
    type: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  });
  await NotificationAPI.delete(row.id);
  ElMessage.success('删除成功');
  await loadData();
}

function rowClassName({ row }: { row: NotificationPageVO }) {
  return row.readStatus === 0 ? 'notification-unread' : '';
}

function typeLabel(type: string) {
  return type === 'WORKFLOW' ? '工作流' : type === 'SYSTEM' ? '系统' : type || '-';
}

function formatDate(value?: string) {
  if (!value) {
    return '-';
  }
  return new Date(value.replace(' ', 'T')).toLocaleString('zh-CN', {
    hour12: false
  });
}

onMounted(loadData);
</script>

<style scoped>
.notification-detail {
  white-space: pre-wrap;
  line-height: 1.8;
  color: var(--el-text-color-regular);
}

:deep(.notification-unread td) {
  background: var(--el-color-primary-light-9);
}
</style>
