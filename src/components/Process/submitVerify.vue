<template>
  <el-dialog v-model="dialog.visible" title="提交审批" width="860px" draggable :before-close="handleCancel" :close-on-click-modal="false">
    <el-form v-loading="loading" :model="form" label-width="110px">
      <el-form-item label="消息提醒">
        <el-checkbox-group v-model="form.messageType">
          <el-checkbox value="1" disabled>站内信</el-checkbox>
          <el-checkbox value="2">邮件</el-checkbox>
          <el-checkbox value="3">短信</el-checkbox>
        </el-checkbox-group>
      </el-form-item>

      <el-form-item v-if="buttonConfig.file" label="附件">
        <FileUpload v-model="form.fileId" :file-type="fileTypes" :file-size="20" />
      </el-form-item>

      <el-form-item v-if="buttonConfig.copy" label="抄送人">
        <el-button type="primary" icon="Plus" circle @click="openCopyUserSelect" />
        <el-tag v-for="user in selectedCopyUsers" :key="user.userId" class="ml-2" closable @close="removeCopyUser(user)">
          {{ user.userName }}
        </el-tag>
      </el-form-item>

      <el-form-item v-if="buttonConfig.pop && nextNodeList.length" label="下一步审批人">
        <div class="w-full">
          <div v-for="item in nextNodeList" :key="item.nodeCode" class="mb-3">
            <div class="mb-1 text-sm text-gray-600">{{ item.nodeName }}</div>
            <el-input v-model="selectedNodeNames[item.nodeCode]" readonly placeholder="请选择审批人">
              <template #append>
                <el-button @click="choosePeople(item)">选择</el-button>
              </template>
            </el-input>
          </div>
        </div>
      </el-form-item>

      <el-form-item v-if="task.flowStatus === 'waiting'" label="审批意见">
        <el-input v-model="form.message" type="textarea" :rows="4" resize="none" placeholder="请输入审批意见" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button :disabled="buttonDisabled" type="primary" @click="handleCompleteTask">提交</el-button>
      <el-button v-if="showDelegate" :disabled="buttonDisabled" type="primary" @click="openDelegateTask">委托</el-button>
      <el-button v-if="showTransfer" :disabled="buttonDisabled" type="primary" @click="openTransferTask">转办</el-button>
      <el-button v-if="showAddSign" :disabled="buttonDisabled" type="primary" @click="openMultiInstanceUser">加签</el-button>
      <el-button v-if="showSubSign" :disabled="buttonDisabled" type="primary" @click="handleTaskUser">减签</el-button>
      <el-button v-if="showTermination" :disabled="buttonDisabled" type="danger" @click="handleTerminationTask">终止</el-button>
      <el-button v-if="showBack" :disabled="buttonDisabled" type="danger" @click="handleBackProcessOpen">退回</el-button>
      <el-button :disabled="buttonDisabled" @click="handleCancel">取消</el-button>
    </template>

    <UserSelect ref="copyUserSelectRef" :multiple="true" :data="selectedCopyUserIds" @confirm-call-back="handleCopyUserSelect" />
    <UserSelect ref="transferTaskRef" :multiple="false" @confirm-call-back="handleTransferTask" />
    <UserSelect ref="delegateTaskRef" :multiple="false" @confirm-call-back="handleDelegateTask" />
    <UserSelect ref="multiInstanceUserRef" :multiple="true" @confirm-call-back="addMultiInstanceUser" />
    <UserSelect ref="popUserRef" :multiple="true" :user-ids="popUserIds" @confirm-call-back="handlePopUser" />

    <el-dialog v-model="backVisible" title="退回" width="560px" append-to-body :close-on-click-modal="false">
      <el-form v-loading="backLoading" :model="backForm" label-width="100px">
        <el-form-item label="退回节点">
          <el-select v-model="backForm.nodeCode" class="w-full" placeholder="请选择退回节点">
            <el-option v-for="item in backNodeList" :key="item.nodeCode" :label="item.nodeName" :value="item.nodeCode" />
          </el-select>
        </el-form-item>
        <el-form-item label="消息提醒">
          <el-checkbox-group v-model="backForm.messageType">
            <el-checkbox value="1" disabled>站内信</el-checkbox>
            <el-checkbox value="2">邮件</el-checkbox>
            <el-checkbox value="3">短信</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="附件">
          <FileUpload v-model="backForm.fileId" :file-type="fileTypes" :file-size="20" />
        </el-form-item>
        <el-form-item label="审批意见">
          <el-input v-model="backForm.message" type="textarea" :rows="4" resize="none" placeholder="请输入退回意见" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="backButtonDisabled" type="primary" @click="handleBackProcess">确定</el-button>
        <el-button :disabled="backButtonDisabled" @click="backVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="deleteSignatureVisible" title="减签人员" width="720px" append-to-body :close-on-click-modal="false">
      <el-table :data="deleteUserList" border>
        <el-table-column prop="nodeName" label="任务名称" />
        <el-table-column prop="nickName" label="办理人" />
        <el-table-column label="操作" width="120" align="center">
          <template #default="scope">
            <el-button type="danger" size="small" icon="Delete" @click="deleteMultiInstanceUser(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </el-dialog>
</template>

<script setup lang="ts">
import {
  completeTask,
  backProcess,
  getTask,
  taskOperation,
  terminationTask,
  getBackTaskNode,
  currentTaskAllUser,
  getNextNodeList
} from '@/api/workflow/task';
import type { ButtonList, FlowCopyVo, FlowTaskVO, TaskOperationBo } from '@/api/workflow/task/types';
import UserSelect from '@/components/UserSelect/index.vue';
import FileUpload from '@/components/FileUpload.vue';

const proxy = getCurrentInstance()!.proxy as any;

const props = defineProps({
  taskVariables: {
    type: Object as PropType<Record<string, any>>,
    default: () => ({})
  }
});

const emit = defineEmits<{
  submitCallback: [];
  cancelCallback: [];
}>();

const fileTypes = ['png', 'jpg', 'jpeg', 'doc', 'docx', 'xlsx', 'xls', 'ppt', 'txt', 'pdf'];

const copyUserSelectRef = ref<InstanceType<typeof UserSelect>>();
const transferTaskRef = ref<InstanceType<typeof UserSelect>>();
const delegateTaskRef = ref<InstanceType<typeof UserSelect>>();
const multiInstanceUserRef = ref<InstanceType<typeof UserSelect>>();
const popUserRef = ref<InstanceType<typeof UserSelect>>();

const dialog = reactive<DialogOption>({
  visible: false,
  title: '提交审批'
});

const loading = ref(false);
const buttonDisabled = ref(false);
const taskId = ref<string | number>('');
const nextNodeList = ref<any[]>([]);
const backNodeList = ref<any[]>([]);
const deleteUserList = ref<any[]>([]);
const selectedCopyUsers = ref<FlowCopyVo[]>([]);
const selectedCopyUserIds = ref<string>('');
const selectedNodeNames = ref<Record<string, string>>({});
const currentNodeCode = ref('');
const popUserIds = ref<any>([]);

const backVisible = ref(false);
const backLoading = ref(false);
const backButtonDisabled = ref(false);
const deleteSignatureVisible = ref(false);

const task = ref<FlowTaskVO>({
  id: '',
  flowStatus: '',
  buttonList: [],
  copyList: []
});

const form = ref<Record<string, any>>({
  taskId: '',
  message: '',
  assigneeMap: {},
  variables: {},
  messageType: ['1'],
  flowCopyList: [],
  fileId: undefined
});

const backForm = ref<Record<string, any>>({
  taskId: '',
  nodeCode: '',
  message: '',
  variables: {},
  messageType: ['1'],
  fileId: undefined
});

const buttonConfig = computed<Record<string, boolean>>(() => {
  const config: Record<string, boolean> = {
    pop: false,
    trust: false,
    transfer: false,
    addSign: false,
    subSign: false,
    termination: false,
    back: false,
    copy: false,
    file: false
  };
  (task.value.buttonList || []).forEach((item: ButtonList) => {
    config[item.code] = item.show;
  });
  return config;
});

const showDelegate = computed(() => task.value.flowStatus === 'waiting' && buttonConfig.value.trust);
const showTransfer = computed(() => task.value.flowStatus === 'waiting' && buttonConfig.value.transfer);
const showAddSign = computed(() => task.value.flowStatus === 'waiting' && Number(task.value.nodeRatio || 0) > 0 && buttonConfig.value.addSign);
const showSubSign = computed(() => task.value.flowStatus === 'waiting' && Number(task.value.nodeRatio || 0) > 0 && buttonConfig.value.subSign);
const showTermination = computed(() => task.value.flowStatus === 'waiting' && buttonConfig.value.termination);
const showBack = computed(() => task.value.flowStatus === 'waiting' && buttonConfig.value.back);

const reset = () => {
  form.value = {
    taskId: '',
    message: '',
    assigneeMap: {},
    variables: {},
    messageType: ['1'],
    flowCopyList: [],
    fileId: undefined
  };
  backForm.value = {
    taskId: '',
    nodeCode: '',
    message: '',
    variables: {},
    messageType: ['1'],
    fileId: undefined
  };
  nextNodeList.value = [];
  backNodeList.value = [];
  deleteUserList.value = [];
  selectedCopyUsers.value = [];
  selectedCopyUserIds.value = '';
  selectedNodeNames.value = {};
  currentNodeCode.value = '';
  popUserIds.value = [];
};

const openDialog = async (id?: string | number) => {
  reset();
  taskId.value = id || '';
  dialog.visible = true;
  loading.value = true;
  buttonDisabled.value = true;
  try {
    const response: any = await getTask(String(taskId.value));
    task.value = response.data || { id: taskId.value, flowStatus: '' };
    selectedCopyUsers.value = task.value.copyList || [];
    selectedCopyUserIds.value = selectedCopyUsers.value.map((item) => item.userId).join(',');

    const nextResp: any = await getNextNodeList({
      taskId: taskId.value,
      variables: props.taskVariables
    });
    nextNodeList.value = nextResp.data || [];
  } finally {
    loading.value = false;
    buttonDisabled.value = false;
  }
};

const finishAndClose = async (runner: () => Promise<unknown>) => {
  loading.value = true;
  buttonDisabled.value = true;
  try {
    await runner();
    dialog.visible = false;
    emit('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
  } finally {
    loading.value = false;
    buttonDisabled.value = false;
  }
};

const buildCopyUsers = () =>
  selectedCopyUsers.value.map((item) => ({
    userId: item.userId,
    userName: item.userName
  }));

const verifyNextAssignee = () => {
  if (!buttonConfig.value.pop || !nextNodeList.value.length) {
    return true;
  }
  return nextNodeList.value.every((item) => Boolean(form.value.assigneeMap[item.nodeCode]));
};

const handleCompleteTask = async () => {
  if (!verifyNextAssignee()) {
    proxy?.$modal.msgWarning('请选择下一步审批人');
    return;
  }
  form.value.taskId = taskId.value;
  form.value.variables = props.taskVariables;
  form.value.flowCopyList = buildCopyUsers();

  await proxy?.$modal.confirm('确认提交当前审批吗？');
  await finishAndClose(() => completeTask(form.value));
};

const handleCancel = () => {
  dialog.visible = false;
  buttonDisabled.value = false;
  emit('cancelCallback');
};

const openCopyUserSelect = () => {
  copyUserSelectRef.value?.open();
};

const handleCopyUserSelect = (users: FlowCopyVo[]) => {
  selectedCopyUsers.value = users || [];
  selectedCopyUserIds.value = selectedCopyUsers.value.map((item) => item.userId).join(',');
};

const removeCopyUser = (user: FlowCopyVo) => {
  selectedCopyUsers.value = selectedCopyUsers.value.filter((item) => item.userId !== user.userId);
  selectedCopyUserIds.value = selectedCopyUsers.value.map((item) => item.userId).join(',');
};

const choosePeople = (item: any) => {
  if (!item.permissionFlag) {
    proxy?.$modal.msgError('当前节点没有可选审批人，请联系管理员检查流程配置');
    return;
  }
  currentNodeCode.value = item.nodeCode;
  popUserIds.value = item.permissionFlag;
  popUserRef.value?.open();
};

const handlePopUser = (userList: any[]) => {
  form.value.assigneeMap[currentNodeCode.value] = userList.map((item) => item.userId).join(',');
  selectedNodeNames.value[currentNodeCode.value] = userList.map((item) => item.nickName || item.userName).join('、');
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
    taskId: taskId.value,
    message: form.value.message,
    messageType: [...form.value.messageType]
  };
  await finishAndClose(() => taskOperation(payload, 'transferTask'));
};

const openDelegateTask = () => {
  delegateTaskRef.value?.open();
};

const handleDelegateTask = async (users: any[]) => {
  if (!users?.length) {
    proxy?.$modal.msgWarning('请选择用户');
    return;
  }
  await proxy?.$modal.confirm('确认委托当前任务吗？');
  const payload: TaskOperationBo = {
    userId: users[0].userId,
    taskId: taskId.value,
    message: form.value.message,
    messageType: [...form.value.messageType]
  };
  await finishAndClose(() => taskOperation(payload, 'delegateTask'));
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
    taskId: taskId.value,
    message: form.value.message,
    messageType: [...form.value.messageType]
  };
  await finishAndClose(() => taskOperation(payload, 'addSignature'));
};

const handleTaskUser = async () => {
  const data = await currentTaskAllUser(taskId.value);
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
    taskId: taskId.value,
    message: form.value.message,
    messageType: [...form.value.messageType]
  };
  deleteSignatureVisible.value = false;
  await finishAndClose(() => taskOperation(payload, 'reductionSignature'));
};

const handleTerminationTask = async () => {
  await proxy?.$modal.confirm('确认终止当前任务吗？');
  await finishAndClose(() =>
    terminationTask({
      taskId: taskId.value,
      comment: form.value.message
    })
  );
};

const handleBackProcessOpen = async () => {
  backVisible.value = true;
  backLoading.value = true;
  backButtonDisabled.value = true;
  try {
    const data: any = await getBackTaskNode(task.value.id, String(task.value.nodeCode || ''));
    backNodeList.value = data.data || [];
    backForm.value.nodeCode = backNodeList.value[0]?.nodeCode || '';
  } finally {
    backLoading.value = false;
    backButtonDisabled.value = false;
  }
};

const handleBackProcess = async () => {
  backForm.value.taskId = taskId.value;
  await proxy?.$modal.confirm('确认退回当前流程吗？');
  backLoading.value = true;
  backButtonDisabled.value = true;
  try {
    await backProcess(backForm.value);
    backVisible.value = false;
    dialog.visible = false;
    emit('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
  } finally {
    backLoading.value = false;
    backButtonDisabled.value = false;
  }
};

defineExpose({
  openDialog
});
</script>
