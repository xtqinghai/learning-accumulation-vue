<template>
  <el-dialog v-model="visible" title="选择用户" width="900px" append-to-body>
    <el-card shadow="never" class="mb-2">
      <el-form :model="queryParams" inline>
        <el-form-item label="用户名">
          <el-input v-model="queryParams.username" clearable placeholder="请输入用户名" @keyup.enter="loadList" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="queryParams.mobile" clearable placeholder="请输入手机号" @keyup.enter="loadList" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <template v-if="multiple && selectedUsers.length" #header>
        <el-tag v-for="item in selectedUsers" :key="item.userId" closable style="margin-right: 8px" @close="removeTag(item.userId)">
          {{ item.nickName }}
        </el-tag>
      </template>

      <el-table
        v-loading="loading"
        :data="userList"
        border
        row-key="userId"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column v-if="multiple" type="selection" width="55" />
        <el-table-column prop="userName" label="用户名" min-width="140" />
        <el-table-column prop="nickName" label="昵称" min-width="120" />
        <el-table-column prop="deptName" label="部门" min-width="140" />
        <el-table-column prop="phonenumber" label="手机号" min-width="140" />
        <el-table-column label="状态" min-width="100">
          <template #default="{ row }">
            <DictLabel :model-value="normalizeStatus(row.status)" code="sys_normal_disable" />
          </template>
        </el-table-column>
      </el-table>

      <Pagination
        v-show="total > 0"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :total="total"
        @pagination="loadList"
      />
    </el-card>

    <template #footer>
      <el-button @click="close">取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue';
import type { TableInstance } from 'element-plus';
import { listUser } from '@/api/system/user';
import type { UserQuery, UserRecord, UserVO } from '@/api/system/user/types';
import DictLabel from '@/components/dict/DictLabel.vue';

defineOptions({ name: 'UserSelectDialog' });

interface Props {
  multiple?: boolean;
  data?: string | number | Array<string | number>;
  userIds?: string | number | Array<string | number>;
}

const props = withDefaults(defineProps<Props>(), {
  multiple: true,
  data: undefined,
  userIds: undefined
});

const emit = defineEmits<{
  confirmCallBack: [users: UserVO[]]
}>();

const visible = ref(false);
const loading = ref(false);
const total = ref(0);
const userList = ref<UserVO[]>([]);
const selectedUsers = ref<UserVO[]>([]);
const tableRef = ref<TableInstance>();

const queryParams = reactive<UserQuery>({
  pageNum: 1,
  pageSize: 10,
  username: '',
  mobile: ''
});

function normalizeUser(row: Partial<UserRecord> & Partial<UserVO>): UserVO {
  return {
    userId: row.userId ?? row.id,
    userName: row.userName ?? row.username ?? '',
    nickName: row.nickName ?? row.nickname ?? row.userName ?? row.username ?? '',
    deptName: row.deptName,
    phonenumber: row.phonenumber ?? row.mobile,
    status: row.status,
    email: row.email
  };
}

function normalizeStatus(status: UserVO['status']) {
  if (status === 1 || status === '1') {
    return '1';
  }
  if (status === 0 || status === '0') {
    return '0';
  }
  return String(status ?? '');
}

function toIdList(source: Props['data'] | Props['userIds']) {
  if (source === undefined || source === null || source === '') {
    return [] as string[];
  }
  if (Array.isArray(source)) {
    return source.map((item) => String(item));
  }
  return String(source).split(',').filter(Boolean);
}

function syncSelection(rows: UserVO[]) {
  nextTick(() => {
    rows.forEach((row) => {
      tableRef.value?.toggleRowSelection(row, true);
    });
  });
}

async function loadList() {
  loading.value = true;
  try {
    const res = await listUser({
      pageNum: queryParams.pageNum,
      pageSize: queryParams.pageSize,
      username: queryParams.username,
      mobile: queryParams.mobile
    });
    const records = Array.isArray(res.records) ? res.records : [];
    const allowIds = toIdList(props.userIds);
    const normalized = records.map(normalizeUser);
    userList.value = allowIds.length ? normalized.filter((item) => allowIds.includes(String(item.userId))) : normalized;
    total.value = allowIds.length ? userList.value.length : Number(res.total ?? 0);

    const selectedIds = new Set(selectedUsers.value.map((item) => String(item.userId)));
    syncSelection(userList.value.filter((item) => selectedIds.has(String(item.userId))));
  } finally {
    loading.value = false;
  }
}

async function initSelectedUsers() {
  const selectedIds = toIdList(props.data);
  if (!selectedIds.length) {
    selectedUsers.value = [];
    return;
  }

  const res = await listUser({
    pageNum: 1,
    pageSize: 1000
  });
  const records = Array.isArray(res.records) ? res.records : [];
  selectedUsers.value = records
    .map(normalizeUser)
    .filter((item) => selectedIds.includes(String(item.userId)));
}

function handleSelectionChange(selection: UserVO[]) {
  if (!props.multiple) {
    selectedUsers.value = selection.slice(-1);
    return;
  }

  const currentPageIds = new Set(userList.value.map((item) => String(item.userId)));
  const retained = selectedUsers.value.filter((item) => !currentPageIds.has(String(item.userId)));
  selectedUsers.value = [...retained, ...selection];
}

function handleRowClick(row: UserVO) {
  if (props.multiple) {
    tableRef.value?.toggleRowSelection(row);
    return;
  }
  selectedUsers.value = [row];
}

function removeTag(userId: string | number) {
  selectedUsers.value = selectedUsers.value.filter((item) => String(item.userId) !== String(userId));
  const row = userList.value.find((item) => String(item.userId) === String(userId));
  if (row) {
    tableRef.value?.toggleRowSelection(row, false);
  }
}

function handleSearch() {
  queryParams.pageNum = 1;
  loadList();
}

function handleReset() {
  queryParams.pageNum = 1;
  queryParams.pageSize = 10;
  queryParams.username = '';
  queryParams.mobile = '';
  loadList();
}

function confirm() {
  emit('confirmCallBack', selectedUsers.value);
  close();
}

function close() {
  visible.value = false;
}

async function open() {
  visible.value = true;
  await initSelectedUsers();
  await loadList();
}

defineExpose({
  open,
  close
});
</script>
