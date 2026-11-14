<template>
  <div class="p-2">
    <el-row :gutter="20">
      <el-col :lg="4" :xs="24">
        <el-card shadow="hover">
          <el-input v-model="categoryName" placeholder="请输入流程分类名称" prefix-icon="Search" clearable />
          <el-tree
            ref="categoryTreeRef"
            class="mt-2"
            node-key="id"
            :data="categoryOptions"
            :props="treeProps"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            highlight-current
            default-expand-all
            @node-click="handleNodeClick"
          />
        </el-card>
      </el-col>

      <el-col :lg="20" :xs="24">
        <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
          <div v-show="showSearch" class="mb-[10px]">
            <el-card shadow="hover">
              <el-form ref="queryFormRef" :model="queryParams" :inline="true">
                <el-form-item label="流程名称" prop="flowName">
                  <el-input v-model="queryParams.flowName" placeholder="请输入流程名称" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="流程编码" prop="flowCode">
                  <el-input v-model="queryParams.flowCode" placeholder="请输入流程编码" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
                  <el-button icon="Refresh" @click="resetQuery">重置</el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </div>
        </transition>

        <el-card shadow="hover">
          <template #header>
            <el-row :gutter="10" class="mb8">
              <el-col :span="1.5">
                <el-button type="primary" icon="Plus" @click="handleAdd">新增</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="success" icon="Edit" :disabled="single" @click="handleUpdate()">编辑</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="danger" icon="Delete" :disabled="multiple" @click="handleDelete()">删除</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="primary" icon="UploadFilled" @click="uploadDialog.visible = true">导入流程</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="warning" icon="Download" :disabled="single" @click="handleExportDef">导出</el-button>
              </el-col>
              <RightToolbar v-model:show-search="showSearch" @query-table="handleQuery" />
            </el-row>
          </template>

          <el-tabs v-model="activeName" @tab-click="handleTabClick">
            <el-tab-pane label="已发布" name="0" />
            <el-tab-pane label="未发布" name="1" />
          </el-tabs>

          <el-table
            v-loading="loading"
            border
            table-layout="fixed"
            :data="processDefinitionList"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column prop="flowName" label="流程名称" min-width="130" show-overflow-tooltip />
            <el-table-column prop="flowCode" label="流程编码" min-width="115" show-overflow-tooltip />
            <el-table-column prop="categoryName" label="流程分类" min-width="100" show-overflow-tooltip />
            <el-table-column label="版本" align="center" width="75">
              <template #default="{ row }">v{{ row.version }}.0</template>
            </el-table-column>
            <el-table-column label="激活状态" align="center" width="100">
              <template #default="{ row }">
                <el-switch
                  v-model="row.activityStatus"
                  :active-value="1"
                  :inactive-value="0"
                  :disabled="row.isPublish !== 1"
                  @change="(status) => handleProcessDefState(row, status)"
                />
              </template>
            </el-table-column>
            <el-table-column label="发布状态" align="center" width="90">
              <template #default="{ row }">
                <el-tag v-if="row.isPublish === 1" type="success">已发布</el-tag>
                <el-tag v-else-if="row.isPublish === 0" type="warning">未发布</el-tag>
                <el-tag v-else type="danger">已失效</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" width="250" fixed="right">
              <template #default="{ row }">
                <el-button v-if="row.activityStatus === 1" link type="primary" icon="View" @click="designView(row)">查看</el-button>
                <el-button v-else link type="primary" icon="Pointer" @click="design(row)">设计</el-button>
                <el-button v-if="row.activityStatus !== 1" link type="primary" icon="Edit" @click="handleUpdate(row)">编辑</el-button>
                <el-dropdown trigger="click" @command="(command) => handleOperationCommand(command, row)">
                  <el-button link type="primary">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="copy" icon="CopyDocument">复制</el-dropdown-item>
                      <el-dropdown-item v-if="row.isPublish !== 1" command="publish" icon="CircleCheck">发布</el-dropdown-item>
                      <el-dropdown-item v-if="row.isPublish === 1" command="unpublish" icon="SwitchButton">取消发布</el-dropdown-item>
                      <el-dropdown-item command="delete" icon="Delete" divided>删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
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
      </el-col>
    </el-row>

    <el-dialog v-if="uploadDialog.visible" v-model="uploadDialog.visible" :title="uploadDialog.title" width="520px" :close-on-click-modal="false">
      <div v-loading="uploadDialogLoading">
        <div class="mb-4">
          <el-text size="large"><span class="text-danger">*</span> 请选择导入分类</el-text>
          <el-tree-select
            v-model="selectCategory"
            class="mt-2 w-full"
            :data="categoryOptions"
            :props="{ value: 'id', label: 'label', children: 'children' }"
            value-key="id"
            filterable
            check-strictly
          />
        </div>
        <el-upload drag accept="application/json,text/plain" :before-upload="handlerBeforeUpload" :http-request="handlerImportDefinition">
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">点击或拖拽上传 JSON 流程文件</div>
          <template #tip>
            <div class="el-upload__tip">请导入 warm-flow 导出的 JSON 文件。</div>
          </template>
        </el-upload>
      </div>
    </el-dialog>

    <el-dialog v-model="modelDialog.visible" :title="modelDialog.title" width="680px" append-to-body :close-on-click-modal="false">
      <el-form ref="defFormRef" :model="form" :rules="rules" label-width="110px">
        <el-form-item label="流程分类" prop="category">
          <el-tree-select
            v-model="form.category"
            :data="categoryOptions"
            :props="{ value: 'id', label: 'label', children: 'children' }"
            filterable
            value-key="id"
            check-strictly
            class="w-full"
          />
        </el-form-item>
        <el-form-item label="流程编码" prop="flowCode">
          <el-input v-model="form.flowCode" maxlength="40" show-word-limit placeholder="请输入流程编码" />
        </el-form-item>
        <el-form-item label="流程名称" prop="flowName">
          <el-input v-model="form.flowName" maxlength="100" show-word-limit placeholder="请输入流程名称" />
        </el-form-item>
        <el-form-item label="设计器模式" prop="modelValue">
          <el-radio-group v-model="form.modelValue" :disabled="Boolean(form.id)">
            <el-radio value="CLASSICS" border>经典模式</el-radio>
            <el-radio value="MIMIC" border>仿钉钉模式</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="流程配置">
          <el-checkbox v-model="autoPass" label="下一节点办理人为当前办理人时自动通过" />
        </el-form-item>
        <el-form-item label="是否动态表单" prop="formCustom">
          <el-radio-group v-model="form.formCustom">
            <el-radio value="Y" border>是</el-radio>
            <el-radio value="N" border>否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="表单路径" prop="formPath">
          <el-select
            v-if="form.formCustom === 'Y'"
            v-model="form.formPath"
            filterable
            allow-create
            default-first-option
            placeholder="请选择已发布动态表单"
          >
            <el-option
              v-for="item in dynamicFormOptions"
              :key="item.id"
              :label="`${item.formName} (${item.formCode})`"
              :value="`form:${item.formCode}`"
            />
          </el-select>
          <el-input v-else v-model="form.formPath" maxlength="120" show-word-limit placeholder="例如：/workflow/leaveEdit/index" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modelDialog.visible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-drawer
      v-model="designer.visible"
      :title="designer.title"
      size="92%"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
      class="workflow-designer-drawer"
    >
      <iframe
        v-if="designer.visible && designer.url"
        :key="designer.url"
        :src="designer.url"
        frameborder="0"
        class="designer-frame"
        allowfullscreen
      />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { syncWarmFlowToken } from '@/utils/auth';
import { listDefinition, deleteDefinition, active, importDef, unPublishList, publish, unPublish, add, edit, getInfo, copy } from '@/api/workflow/definition';
import { categoryTree } from '@/api/workflow/category';
import { listForms } from '@/api/workflow/form';
import type { FlwFormVO } from '@/api/workflow/form/types';
import type { CategoryTreeVO } from '@/api/workflow/category/types';
import type { FlowDefinitionQuery, FlowDefinitionVo, FlowDefinitionForm } from '@/api/workflow/definition/types';
import type { UploadRequestOptions, TabsPaneContext, FormRules, TreeInstance, FormInstance } from 'element-plus';
import { ElMessageBox } from 'element-plus';

defineOptions({ name: 'WorkflowDefinitionList' });

const proxy = getCurrentInstance()!.proxy as any;

const treeProps = { label: 'label', children: 'children' };
const queryFormRef = ref<FormInstance>();
const defFormRef = ref<FormInstance>();
const categoryTreeRef = ref<TreeInstance>();

const loading = ref(false);
const showSearch = ref(true);
const total = ref(0);
const single = ref(true);
const multiple = ref(true);
const uploadDialogLoading = ref(false);
const processDefinitionList = ref<FlowDefinitionVo[]>([]);
const categoryOptions = ref<CategoryTreeVO[]>([]);
const categoryName = ref('');
const ids = ref<Array<string | number>>([]);
const selectedRows = ref<FlowDefinitionVo[]>([]);
const flowCodeList = ref<string[]>([]);
const autoPass = ref(false);
const selectCategory = ref<string | number>();
const activeName = ref('0');
const dynamicFormOptions = ref<FlwFormVO[]>([]);
const selectionHasActive = computed(() => selectedRows.value.some((item) => item.activityStatus === 1));
const selectionHasPublished = computed(() => selectedRows.value.some((item) => item.isPublish === 1));
const warmFlowBaseUrl = import.meta.env.VITE_WARM_FLOW_BASE || '/warm-flow-ui';
const designer = reactive({
  visible: false,
  title: '',
  url: ''
});

const uploadDialog = reactive<DialogOption>({
  visible: false,
  title: '导入流程'
});

const modelDialog = reactive<DialogOption>({
  visible: false,
  title: ''
});

const initFormData: FlowDefinitionForm = {
  id: undefined,
  flowName: '',
  flowCode: '',
  category: '',
  ext: '',
  formPath: '',
  formCustom: 'N',
  modelValue: 'CLASSICS',
  activityStatus: 0
};

const queryParams = ref<FlowDefinitionQuery>({
  pageNum: 1,
  pageSize: 10,
  flowName: undefined,
  flowCode: undefined,
  category: undefined
});

const form = ref<FlowDefinitionForm>({ ...initFormData });

const rules: FormRules = {
  formPath: [{ required: true, message: '请选择表单路径', trigger: 'change' }],
  category: [{ required: true, message: '请选择流程分类', trigger: 'change' }],
  flowName: [{ required: true, message: '请输入流程名称', trigger: 'blur' }],
  flowCode: [{ required: true, message: '请输入流程编码', trigger: 'blur' }],
  modelValue: [{ required: true, message: '请选择设计器模式', trigger: 'change' }],
  formCustom: [{ required: true, message: '请选择是否动态表单', trigger: 'change' }]
};

watch(
  categoryName,
  (value) => {
    categoryTreeRef.value?.filter(value);
  },
  { flush: 'post' }
);

const filterNode = (value: string, data: any) => {
  if (!value) {
    return true;
  }
  return String(data.label || '').includes(value);
};

const getTreeselect = async () => {
  const res = await categoryTree();
  categoryOptions.value = Array.isArray(res.data) ? res.data : [];
};

const handleNodeClick = (data: CategoryTreeVO) => {
  queryParams.value.category = data.id === '0' ? '' : data.id;
  handleQuery();
};

const handleSelectionChange = (selection: FlowDefinitionVo[]) => {
  selectedRows.value = selection;
  ids.value = selection.map((item) => item.id);
  flowCodeList.value = selection.map((item) => String(item.flowCode || ''));
  single.value = selection.length !== 1;
  multiple.value = selection.length === 0;
};

const getPublishedList = async () => {
  const resp = await listDefinition(queryParams.value);
  processDefinitionList.value = resp.rows;
  total.value = resp.total;
};

const getUnPublishList = async () => {
  const resp = await unPublishList(queryParams.value);
  processDefinitionList.value = resp.rows;
  total.value = resp.total;
};

const loadList = async () => {
  loading.value = true;
  try {
    if (activeName.value === '0') {
      await getPublishedList();
    } else {
      await getUnPublishList();
    }
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  loadList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  queryParams.value.category = '';
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  handleQuery();
};

const handleTabClick = (tab: TabsPaneContext) => {
  activeName.value = String(tab.paneName);
  handleQuery();
};

const reset = () => {
  form.value = { ...initFormData };
  defFormRef.value?.resetFields();
  autoPass.value = false;
};

const loadDynamicForms = async () => {
  const res = await listForms({ pageNum: 1, pageSize: 100, isPublish: 1 });
  dynamicFormOptions.value = res.rows || [];
};

const handleAdd = () => {
  reset();
  loadDynamicForms();
  form.value.category = queryParams.value.category || '';
  form.value.modelValue = 'CLASSICS';
  form.value.formCustom = 'N';
  modelDialog.visible = true;
  modelDialog.title = '新增流程';
};

const handleUpdate = async (row?: FlowDefinitionVo) => {
  const target = row || selectedRows.value[0];
  if (target?.activityStatus === 1) {
    proxy?.$modal.msgWarning('流程已激活，请先挂起后再编辑');
    return;
  }
  reset();
  loadDynamicForms();
  const id = row?.id || ids.value[0];
  const res = await getInfo(id);
  Object.assign(form.value, res.data || {});
  if (form.value.ext) {
    try {
      autoPass.value = Boolean(JSON.parse(String(form.value.ext)).autoPass);
    } catch {
      autoPass.value = false;
    }
  }
  modelDialog.visible = true;
  modelDialog.title = '编辑流程';
};

const handleSubmit = async () => {
  if (!defFormRef.value) {
    return;
  }
  await defFormRef.value.validate(async (valid: boolean) => {
    if (!valid) {
      return;
    }
    loading.value = true;
    try {
      form.value.ext = JSON.stringify({ autoPass: autoPass.value });
      if (form.value.id) {
        await edit(form.value);
      } else {
        await add(form.value);
        activeName.value = '1';
        queryParams.value.pageNum = 1;
      }
      proxy?.$modal.msgSuccess('操作成功');
      modelDialog.visible = false;
      await loadList();
    } finally {
      loading.value = false;
    }
  });
};

const handleDelete = async (row?: FlowDefinitionVo) => {
  if (row?.isPublish === 1 || (!row && selectionHasPublished.value)) {
    proxy?.$modal.msgWarning('已发布的流程不能删除，请先取消发布');
    return;
  }
  if (row?.activityStatus === 1 || (!row && selectionHasActive.value)) {
    proxy?.$modal.msgWarning('已激活的流程不能删除，请先挂起');
    return;
  }
  const targetIds = row ? [row.id] : ids.value;
  const targetCodes = row ? [row.flowCode] : flowCodeList.value;
  try {
    await proxy?.$modal.confirm(`确认删除流程 ${targetCodes.join('、')} 吗？`);
  } catch {
    return;
  }
  try {
    await deleteDefinition(targetIds as string[]);
  } catch {
    return;
  }
  proxy?.$modal.msgSuccess('删除成功');
  await loadList();
  if (processDefinitionList.value.length === 0 && total.value > 0 && queryParams.value.pageNum > 1) {
    queryParams.value.pageNum -= 1;
    await loadList();
  }
};

const handlePublish = async (row: FlowDefinitionVo) => {
  try {
    await proxy?.$modal.confirm(`确认发布流程 ${row.flowName || row.flowCode} v${row.version}.0 吗？`);
  } catch {
    return;
  }
  try {
    await publish(String(row.id));
  } catch {
    return;
  }
  activeName.value = '0';
  queryParams.value.pageNum = 1;
  proxy?.$modal.msgSuccess('发布成功');
  await loadList();
};

const handleUnPublish = async (row: FlowDefinitionVo) => {
  try {
    await proxy?.$modal.confirm(`确认取消发布流程 ${row.flowName || row.flowCode} v${row.version}.0 吗？`);
  } catch {
    return;
  }
  try {
    await unPublish(String(row.id));
  } catch {
    return;
  }
  activeName.value = '1';
  queryParams.value.pageNum = 1;
  proxy?.$modal.msgSuccess('取消发布成功，流程已回到可设计、可删除状态');
  await loadList();
};

const handleProcessDefState = async (row: FlowDefinitionVo, status: string | number | boolean) => {
  const nextActive = Boolean(status);
  const message = nextActive ? `确认激活流程 ${row.flowName || row.flowCode} 吗？` : `确认挂起流程 ${row.flowName || row.flowCode} 吗？`;
  try {
    await proxy?.$modal.confirm(message);
    await active(String(row.id), nextActive);
    proxy?.$modal.msgSuccess('操作成功');
    await loadList();
  } catch {
    row.activityStatus = nextActive ? 0 : 1;
  }
};

const handlerBeforeUpload = () => {
  if (!selectCategory.value || selectCategory.value === 'ALL') {
    proxy?.$modal.msgError('请选择有效的流程分类');
    return false;
  }
  return true;
};

const handlerImportDefinition = (options: UploadRequestOptions) => {
  const formData = new FormData();
  formData.append('file', options.file);
  formData.append('category', String(selectCategory.value));
  uploadDialogLoading.value = true;
  importDef(formData)
    .then(async () => {
      proxy?.$modal.msgSuccess('导入成功');
      uploadDialog.visible = false;
      activeName.value = '1';
      queryParams.value.pageNum = 1;
      await loadList();
    })
    .finally(() => {
      uploadDialogLoading.value = false;
    });
  return undefined as any;
};

const openDesigner = (row: FlowDefinitionVo, disabled = false) => {
  const bearerToken = syncWarmFlowToken();
  const params = new URLSearchParams({
    id: String(row.id ?? ''),
    onlyDesignShow: 'true',
    disabled: String(disabled),
    t: String(Date.now())
  });
  if (bearerToken) {
    params.set('Authorization', bearerToken);
  }
  if (import.meta.env.VITE_APP_CLIENT_ID) {
    params.set('clientid', import.meta.env.VITE_APP_CLIENT_ID);
  }

  designer.title = `${disabled ? '流程查看' : '流程设计'} - ${row.flowName || row.flowCode || row.id}`;
  designer.url = `${warmFlowBaseUrl}/index.html?${params.toString()}`;
  designer.visible = true;
};

const design = (row: FlowDefinitionVo) => {
  if (row.activityStatus === 1) {
    designView(row);
    return;
  }
  openDesigner(row, false);
};

const designView = (row: FlowDefinitionVo) => openDesigner(row, true);

const handleCopyDef = async (row: FlowDefinitionVo) => {
  await ElMessageBox.confirm(`确认复制流程 ${row.flowCode} v${row.version}.0 吗？`, '提示', {
    type: 'warning'
  });
  await copy(String(row.id));
  activeName.value = '1';
  queryParams.value.pageNum = 1;
  proxy?.$modal.msgSuccess('复制成功');
  await loadList();
};

const handleOperationCommand = (command: string, row: FlowDefinitionVo) => {
  if (command === 'copy') {
    handleCopyDef(row);
    return;
  }
  if (command === 'publish') {
    handlePublish(row);
    return;
  }
  if (command === 'unpublish') {
    handleUnPublish(row);
    return;
  }
  if (command === 'delete') {
    handleDelete(row);
  }
};

const handleExportDef = () => {
  proxy?.download(`/workflow/definition/exportDef/${ids.value[0]}`, {}, `${flowCodeList.value[0]}.json`);
};

onMounted(async () => {
  const query = proxy.$route.query;
  if (query.activeName) {
    activeName.value = String(query.activeName);
  }
  await getTreeselect();
  await loadList();
});
</script>

<style scoped>
.designer-frame {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: none;
  background: #fff;
}

:global(.workflow-designer-drawer .el-drawer__body) {
  padding: 0;
  overflow: hidden;
}
</style>
