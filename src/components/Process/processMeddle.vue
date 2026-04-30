<template>
  <el-dialog v-model="visible" title="流程干预" width="760px" draggable :close-on-click-modal="false">
    <el-descriptions v-loading="loading" :column="2" border>
      <el-descriptions-item label="流程名称">{{ task.flowName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="流程编码">{{ task.flowCode || '-' }}</el-descriptions-item>
      <el-descriptions-item label="任务名称">{{ task.nodeName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="节点编码">{{ task.nodeCode || '-' }}</el-descriptions-item>
      <el-descriptions-item label="流程实例ID">{{ task.instanceId || '-' }}</el-descriptions-item>
      <el-descriptions-item label="业务ID">{{ task.businessId || '-' }}</el-descriptions-item>
      <el-descriptions-item label="版本">{{ task.version ? `v${task.version}.0` : '-' }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{ task.createTime || '-' }}</el-descriptions-item>
    </el-descriptions>

    <template #footer>
      <el-button v-if="canOperate" :disabled="buttonDisabled" type="primary" @click="openTransferTask">转办</el-button>
      <el-button v-if="canOperate && hasMultiInstance" :disabled="buttonDisabled" type="primary" @click="openMultiInstanceUser">加签</el-button>
      <el-button v-if="canOperate && hasMultiInstance" :disabled="buttonDisabled" type="primary" @click="handleTaskUser">减签</el-button>
      <el-button v-if="canOperate" :disabled="buttonDisabled" type="danger" @click="handleTerminationTask">终止</el-button>
    </template>

    <UserSelect ref="transferTaskRef" :multiple="false" @confirm-call-back="handleTransferTask" />
    <UserSelect ref="multiInstanceUserRef" :multiple="true" @confirm-call-back="addMultiInstanceUser" />

    <el-dialog v-model="deleteSignatureVisible" title="减签人员" width="720px" append-to-body :close-on-click-modal="false">
      <el-table :data="deleteUserList" border>
        <el-table-column prop="nodeName" label="任务名称" />
        <el-table-column prop="nickName" label="办理人" />
        <el-table-column label="操作" align="center" width="120">
          <template #default="scope">
            <el-button type="danger" size="small" icon="Delete" @click="deleteMultiInstanceUser(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </el-dialog>
</template>

<script setup lang="ts">
import { getTask, taskOperation, currentTaskAllUser, terminationTask } from '@/api/workflow/task';
import type { FlowTaskVO, TaskOperationBo } from '@/api/workflow/task/types';
import UserSelect from '@/components/UserSelect/index.vue';

const { proxy } = getCurrentInstance() as ComponentInternalInstance;

const emit = defineEmits<{
  submitCallback: [];
}>();

const transferTaskRef = ref<InstanceType<typeof UserSelect>>();
const multiInstanceUserRef = ref<InstanceType<typeof UserSelect>>();

const visible = ref(false);
const loading = ref(false);
const buttonDisabled = ref(false);
const deleteSignatureVisible = ref(false);
const deleteUserList = ref<any[]>([]);

const task = ref<FlowTaskVO>({
  id: '',
  flowStatus: '',
  buttonList: []
});

const canOperate = computed(() => task.value.flowStatus === 'waiting');
const hasMultiInstance = computed(() => Number(task.value.nodeRatio || 0) > 0);

const open = async (taskId: string | number) => {
  visible.value = true;
  loading.value = true;
  buttonDisabled.value = true;
  try {
    const response = await getTask(String(taskId));
    task.value = response.data || { id: taskId };
  } finally {
    loading.value = false;
    buttonDisabled.value = false;
  }
};

const finishAndRefresh = async (runner: () => Promise<unknown>) => {
  loading.value = true;
  buttonDisabled.value = true;
  try {
    await runner();
    visible.value = false;
    emit('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
  } finally {
    loading.value = false;
    buttonDisabled.value = false;
  }
};

const openTransferTask = () => {
  transferTaskRef.value?.open();
};

const handleTransferTask = async (users: any[]) => {
  if (!users?.length) {
    proxy?.$modal.msgWarning('请选择用户');
    return;
  }
  await proxy?.$modal.confirm('确认转办当前任务吗？');
  const payload: TaskOperationBo = {
    userId: users[0].userId,
    taskId: task.value.id,
    message: '',
    messageType: ['1']
  };
  await finishAndRefresh(() => taskOperation(payload, 'transferTask'));
};

const openMultiInstanceUser = () => {
  multiInstanceUserRef.value?.open();
};

const addMultiInstanceUser = async (users: any[]) => {
  if (!users?.length) {
    proxy?.$modal.msgWarning('请选择用户');
    return;
  }
  await proxy?.$modal.confirm('确认加签当前任务吗？');
  const payload: TaskOperationBo = {
    userIds: users.map((item) => item.userId),
    taskId: task.value.id,
    message: '',
    messageType: ['1']
  };
  await finishAndRefresh(() => taskOperation(payload, 'addSignature'));
};

const handleTaskUser = async () => {
  const data = await currentTaskAllUser(task.value.id);
  deleteUserList.value = (data.data || []).map((item: any) => ({
    ...item,
    nodeName: task.value.nodeName
  }));
  deleteSignatureVisible.value = true;
};

const deleteMultiInstanceUser = async (row: any) => {
  await proxy?.$modal.confirm('确认减签当前办理人吗？');
  const payload: TaskOperationBo = {
    userIds: [row.userId],
    taskId: task.value.id,
    message: '',
    messageType: ['1']
  };
  deleteSignatureVisible.value = false;
  await finishAndRefresh(() => taskOperation(payload, 'reductionSignature'));
};

const handleTerminationTask = async () => {
  await proxy?.$modal.confirm('确认终止当前任务吗？');
  await finishAndRefresh(() =>
    terminationTask({
      taskId: task.value.id,
      comment: ''
    })
  );
};

defineExpose({
  open
});
</script>
