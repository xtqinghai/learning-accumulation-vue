<template>
  <div class="p-2">
    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div v-show="showSearch" class="mb-[10px]">
        <el-card shadow="hover">
          <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="表单名称" prop="formName">
              <el-input v-model="queryParams.formName" placeholder="请输入表单名称" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="表单编码" prop="formCode">
              <el-input v-model="queryParams.formCode" placeholder="请输入表单编码" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="状态" prop="isPublish">
              <el-select v-model="queryParams.isPublish" placeholder="请选择状态" clearable style="width: 160px">
                <el-option label="未发布" :value="0" />
                <el-option label="已发布" :value="1" />
              </el-select>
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
            <el-button type="primary" plain icon="Plus" @click="handleAdd">新增</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate()">编辑</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete()">删除</el-button>
          </el-col>
          <RightToolbar v-model:show-search="showSearch" @query-table="getList" />
        </el-row>
      </template>

      <el-table v-loading="loading" border :data="formList" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="表单名称" prop="formName" min-width="160" show-overflow-tooltip />
        <el-table-column label="表单编码" prop="formCode" min-width="160" show-overflow-tooltip />
        <el-table-column label="版本" prop="version" width="80" align="center" />
        <el-table-column label="类型" width="100" align="center">
          <template #default="{ row }">{{ row.formType === 1 ? '外挂表单' : '内置表单' }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.isPublish === 1 ? 'success' : 'info'">
              {{ row.isPublish === 1 ? '已发布' : '未发布' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="更新时间" prop="updateTime" width="170" align="center" />
        <el-table-column label="操作" width="250" fixed="right" align="center">
          <template #default="{ row }">
            <el-button link type="primary" :icon="row.isPublish === 1 ? 'View' : 'EditPen'" @click="handleDesign(row)">
              {{ row.isPublish === 1 ? '查看' : '设计' }}
            </el-button>
            <el-button v-if="row.formType !== 1" link type="primary" icon="View" @click="handlePreview(row)">预览</el-button>
            <el-button v-if="row.isPublish !== 1" link type="success" icon="Promotion" @click="handlePublish(row)">发布</el-button>
            <el-button v-else link type="warning" icon="SwitchButton" @click="handleUnPublish(row)">取消发布</el-button>
            <el-button link type="primary" icon="CopyDocument" @click="handleCopy(row)">复制</el-button>
          </template>
        </el-table-column>
      </el-table>

      <Pagination v-model:limit="queryParams.pageSize" v-model:page="queryParams.pageNum" :total="total" @pagination="getList" />
    </el-card>

    <el-dialog v-model="dialog.visible" :title="dialog.title" width="720px" append-to-body>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="表单名称" prop="formName">
              <el-input v-model="form.formName" placeholder="请输入表单名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="表单编码" prop="formCode">
              <el-input v-model="form.formCode" :disabled="Boolean(form.id)" placeholder="例如：LEAVE_DYNAMIC" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="版本" prop="version">
              <el-input v-model="form.version" placeholder="默认1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="表单类型" prop="formType">
              <el-radio-group v-model="form.formType">
                <el-radio :value="0">内置表单</el-radio>
                <el-radio :value="1">外挂表单</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col v-if="form.formType === 1" :span="24">
            <el-form-item label="表单路径" prop="formPath">
              <el-input v-model="form.formPath" placeholder="例如：form:LEAVE_DYNAMIC 或业务路由" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="表单内容" prop="formContent">
              <el-input
                v-model="form.formContent"
                type="textarea"
                :rows="10"
                :disabled="form.formType === 1"
                placeholder='{"rule":[],"option":{"submitBtn":false}}'
              />
              <div class="form-tip">内置表单保存后可点击“设计”进入可视化编辑器。</div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button :loading="buttonLoading" type="primary" @click="submitForm">确定</el-button>
        <el-button @click="cancel">取消</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="previewVisible" :title="previewForm?.formName || '表单预览'" width="760px" append-to-body>
      <DynamicForm :rule="previewRule" :option="previewOption" disabled />
    </el-dialog>

    <el-drawer
      v-model="designer.visible"
      size="90%"
      append-to-body
      destroy-on-close
      :with-header="false"
      :close-on-click-modal="false"
      class="workflow-form-designer-drawer"
    >
      <FormDesigner
        v-if="designer.formId"
        :form-id="designer.formId"
        :readonly="designer.readonly"
        @saved="handleDesignerSaved"
        @close="designer.visible = false"
      />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { listForms, getForm, addForm, updateForm, delForms, publishForm, unPublishForm, copyForm } from '@/api/workflow/form';
import type { FlwFormQuery, FlwFormVO, FlwFormForm } from '@/api/workflow/form/types';
import type { FormInstance } from 'element-plus';
import DynamicForm from '@/components/Process/DynamicForm.vue';
import FormDesigner from '@/views/workflow/form/FormDesigner.vue';

defineOptions({ name: 'WorkflowFormList' });

const proxy = getCurrentInstance()?.proxy as any;
const formList = ref<FlwFormVO[]>([]);
const loading = ref(false);
const buttonLoading = ref(false);
const showSearch = ref(true);
const ids = ref<Array<string | number>>([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const previewVisible = ref(false);
const previewForm = ref<FlwFormVO>();

const queryFormRef = ref<FormInstance>();
const formRef = ref<FormInstance>();

const dialog = reactive<DialogOption>({ visible: false, title: '' });
const designer = reactive({
  visible: false,
  readonly: false,
  formId: '' as string | number
});

const initFormData: FlwFormForm = {
  id: undefined,
  formCode: '',
  formName: '',
  version: '1',
  isPublish: 0,
  formType: 0,
  formPath: undefined,
  formContent: '{"rule":[],"option":{"submitBtn":false}}',
  ext: undefined
};

const data = reactive<PageData<FlwFormForm, FlwFormQuery>>({
  form: { ...initFormData },
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    formName: undefined,
    formCode: undefined,
    isPublish: undefined
  },
  rules: {
    formName: [{ required: true, message: '表单名称不能为空', trigger: 'blur' }],
    formCode: [
      { required: true, message: '表单编码不能为空', trigger: 'blur' },
      { pattern: /^[A-Za-z][A-Za-z0-9_]*$/, message: '编码只能包含字母、数字和下划线', trigger: 'blur' }
    ],
    formContent: [{ required: true, message: '表单内容不能为空', trigger: 'blur' }],
    formPath: [{ required: true, message: '外挂表单路径不能为空', trigger: 'blur' }]
  }
});

const { queryParams, form, rules } = toRefs(data);

const previewRule = computed(() => parseContent(previewForm.value?.formContent).rule);
const previewOption = computed(() => parseContent(previewForm.value?.formContent).option);

const parseContent = (content?: string) => {
  if (!content) {
    return { rule: [], option: {} };
  }
  try {
    const parsed = JSON.parse(content);
    return {
      rule: Array.isArray(parsed.rule) ? parsed.rule : [],
      option: parsed.option || {}
    };
  } catch {
    return { rule: [], option: {} };
  }
};

const getList = async () => {
  loading.value = true;
  try {
    const res = await listForms(queryParams.value);
    formList.value = res.rows;
    total.value = res.total;
  } finally {
    loading.value = false;
  }
};

const reset = () => {
  form.value = { ...initFormData };
  formRef.value?.resetFields();
};

const cancel = () => {
  dialog.visible = false;
  reset();
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  handleQuery();
};

const handleSelectionChange = (selection: FlwFormVO[]) => {
  ids.value = selection.map((item) => item.id);
  single.value = selection.length !== 1;
  multiple.value = selection.length === 0;
};

const handleAdd = () => {
  reset();
  dialog.visible = true;
  dialog.title = '新增动态表单';
};

const handleUpdate = async (row?: FlwFormVO) => {
  const id = row?.id || ids.value[0];
  if (!id) {
    return;
  }
  reset();
  const res = await getForm(id);
  form.value = { ...initFormData, ...(res.data || {}) };
  dialog.visible = true;
  dialog.title = '编辑动态表单';
};

const submitForm = () => {
  formRef.value?.validate(async (valid: boolean) => {
    if (!valid) {
      return;
    }
    if (form.value.formType !== 1) {
      form.value.formPath = undefined;
      try {
        JSON.parse(form.value.formContent || '');
      } catch {
        proxy?.$modal.msgError('表单内容必须是合法 JSON');
        return;
      }
    }
    buttonLoading.value = true;
    try {
      if (form.value.id) {
        await updateForm(form.value);
      } else {
        await addForm(form.value);
      }
      proxy?.$modal.msgSuccess('保存成功');
      dialog.visible = false;
      await getList();
    } finally {
      buttonLoading.value = false;
    }
  });
};

const handleDelete = async (row?: FlwFormVO) => {
  const deleteIds = row?.id || ids.value;
  await proxy?.$modal.confirm(`是否确认删除表单编号为“${Array.isArray(deleteIds) ? deleteIds.join(',') : deleteIds}”的数据项？`);
  await delForms(deleteIds);
  await getList();
  proxy?.$modal.msgSuccess('删除成功');
};

const handleDesign = (row: FlwFormVO) => {
  if (row.formType === 1) {
    proxy?.$modal.msgWarning('外挂表单没有内置设计器');
    return;
  }
  designer.formId = row.id;
  designer.readonly = row.isPublish === 1;
  designer.visible = true;
};

const handleDesignerSaved = async () => {
  await getList();
};

const handlePreview = (row: FlwFormVO) => {
  previewForm.value = row;
  previewVisible.value = true;
};

const handlePublish = async (row: FlwFormVO) => {
  await proxy?.$modal.confirm(`是否确认发布表单“${row.formName}”？`);
  await publishForm(row.id);
  await getList();
  proxy?.$modal.msgSuccess('发布成功');
};

const handleUnPublish = async (row: FlwFormVO) => {
  await proxy?.$modal.confirm(`是否确认取消发布表单“${row.formName}”？`);
  await unPublishForm(row.id);
  await getList();
  proxy?.$modal.msgSuccess('操作成功');
};

const handleCopy = async (row: FlwFormVO) => {
  await proxy?.$modal.confirm(`是否确认复制表单“${row.formName}”？`);
  await copyForm(row.id);
  await getList();
  proxy?.$modal.msgSuccess('复制成功');
};

onMounted(getList);
</script>

<style scoped>
:global(.workflow-form-designer-drawer .el-drawer__body) {
  padding: 0;
  overflow: hidden;
}

.form-tip {
  width: 100%;
  margin-top: 4px;
  color: var(--el-text-color-secondary);
  font-size: 12px;
}
</style>
