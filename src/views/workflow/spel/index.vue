<template>
  <div class="p-2">
    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div v-show="showSearch" class="mb-[10px]">
        <el-card shadow="hover">
          <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="组件名称" prop="componentName">
              <el-input v-model="queryParams.componentName" placeholder="请输入组件名称" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="方法名称" prop="methodName">
              <el-input v-model="queryParams.methodName" placeholder="请输入方法名称" clearable @keyup.enter="handleQuery" />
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

      <el-table v-loading="loading" border :data="spelList" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="序号" type="index" width="60" align="center">
          <template #default="scope">
            <span>{{ (queryParams.pageNum - 1) * queryParams.pageSize + scope.$index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column label="组件名称" prop="componentName" align="center" min-width="140" />
        <el-table-column label="方法名称" prop="methodName" align="center" min-width="140" />
        <el-table-column label="方法参数" prop="methodParams" align="center" min-width="160" />
        <el-table-column label="SPEL 表达式" prop="viewSpel" align="center" min-width="220" show-overflow-tooltip />
        <el-table-column label="状态" prop="status" align="center" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '0' ? 'success' : 'info'">
              {{ row.status === '0' ? '正常' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="remark" align="center" min-width="180" show-overflow-tooltip />
        <el-table-column label="操作" align="center" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" icon="Edit" @click="handleUpdate(row)">编辑</el-button>
            <el-button link type="danger" icon="Delete" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <Pagination v-show="total > 0" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" :total="total" @pagination="getList" />
    </el-card>

    <el-dialog v-model="dialog.visible" :title="dialog.title" width="560px" append-to-body :close-on-click-modal="false">
      <el-form ref="spelFormRef" :model="form" :rules="rules" label-width="110px">
        <el-form-item label="组件名称" prop="componentName">
          <el-input v-model="form.componentName" placeholder="例如：spelRuleComponent" @input="updateViewSpel" />
        </el-form-item>
        <el-form-item label="方法名称" prop="methodName">
          <el-input v-model="form.methodName" placeholder="例如：selectDeptLeaderById" @input="updateViewSpel" />
        </el-form-item>
        <el-form-item label="方法参数" prop="methodParams">
          <el-input v-model="form.methodParams" placeholder="多个参数使用英文逗号分隔" @input="updateViewSpel" />
        </el-form-item>
        <el-form-item label="SPEL 预览">
          <div class="preview-box">{{ form.viewSpel || '例如：#{@spelRuleComponent.selectDeptLeaderById(#deptId)}' }}</div>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio v-for="dict in sys_normal_disable" :key="dict.value" :value="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :loading="buttonLoading" type="primary" @click="submitForm">确定</el-button>
        <el-button @click="cancel">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { listSpel, getSpel, delSpel, addSpel, updateSpel } from '@/api/workflow/spel';
import type { SpelVO, SpelQuery, SpelForm } from '@/api/workflow/spel/types';
import type { FormInstance } from 'element-plus';

defineOptions({ name: 'WorkflowSpelList' });

const proxy = getCurrentInstance()!.proxy as any;
const { sys_normal_disable } = toRefs<any>(proxy?.useDict('sys_normal_disable'));

const spelList = ref<SpelVO[]>([]);
const loading = ref(false);
const buttonLoading = ref(false);
const showSearch = ref(true);
const ids = ref<Array<string | number>>([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);

const queryFormRef = ref<FormInstance>();
const spelFormRef = ref<FormInstance>();

const dialog = reactive<DialogOption>({
  visible: false,
  title: ''
});

const initFormData: SpelForm = {
  id: undefined,
  componentName: '',
  methodName: '',
  methodParams: '',
  viewSpel: '',
  status: '0',
  remark: ''
};

const data = reactive<PageData<SpelForm, SpelQuery>>({
  form: { ...initFormData },
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    componentName: undefined,
    methodName: undefined
  },
  rules: {
    componentName: [{ required: true, message: '请输入组件名称', trigger: 'blur' }],
    methodName: [{ required: true, message: '请输入方法名称', trigger: 'blur' }],
    status: [{ required: true, message: '请选择状态', trigger: 'change' }]
  }
});

const { queryParams, form, rules } = toRefs(data);

const getList = async () => {
  loading.value = true;
  try {
    const res = await listSpel(queryParams.value);
    spelList.value = res.rows;
    total.value = res.total;
  } finally {
    loading.value = false;
  }
};

const reset = () => {
  form.value = { ...initFormData };
  spelFormRef.value?.resetFields();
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

const handleSelectionChange = (selection: SpelVO[]) => {
  ids.value = selection.map((item) => item.id);
  single.value = selection.length !== 1;
  multiple.value = selection.length === 0;
};

const handleAdd = () => {
  reset();
  dialog.visible = true;
  dialog.title = '新增流程表达式';
};

const handleUpdate = async (row?: SpelVO) => {
  reset();
  const id = row?.id || ids.value[0];
  const res = await getSpel(id);
  Object.assign(form.value, res.data || {});
  dialog.visible = true;
  dialog.title = '编辑流程表达式';
};

const submitForm = async () => {
  if (!spelFormRef.value) {
    return;
  }
  await spelFormRef.value.validate(async (valid: boolean) => {
    if (!valid) {
      return;
    }
    buttonLoading.value = true;
    try {
      if (form.value.id) {
        await updateSpel(form.value);
      } else {
        await addSpel(form.value);
      }
      proxy?.$modal.msgSuccess('操作成功');
      dialog.visible = false;
      await getList();
    } finally {
      buttonLoading.value = false;
    }
  });
};

const handleDelete = async (row?: SpelVO) => {
  const targetIds = row?.id || ids.value;
  await proxy?.$modal.confirm('确认删除选中的流程表达式吗？');
  await delSpel(targetIds);
  proxy?.$modal.msgSuccess('删除成功');
  await getList();
};

const updateViewSpel = () => {
  const componentName = String(form.value.componentName || '').trim();
  const methodName = String(form.value.methodName || '').trim();
  const methodParams = String(form.value.methodParams || '').trim();

  if (!componentName && !methodName && !methodParams) {
    form.value.viewSpel = '';
    return;
  }

  if (!componentName && !methodName && methodParams) {
    const params = methodParams.split(',').map((item) => item.trim()).filter(Boolean);
    form.value.viewSpel = params.length === 1 ? `\${${params[0]}}` : '';
    return;
  }

  if (!componentName || !methodName) {
    form.value.viewSpel = '请继续补全组件名称和方法名称';
    return;
  }

  const params = methodParams
    ? methodParams.split(',').map((item) => item.trim()).filter(Boolean).map((item) => `#${item}`).join(',')
    : '';
  form.value.viewSpel = `#{@${componentName}.${methodName}(${params})}`;
};

watch(
  () => [form.value.componentName, form.value.methodName, form.value.methodParams],
  () => updateViewSpel()
);

onMounted(() => {
  getList();
});
</script>

<style scoped>
.preview-box {
  width: 100%;
  min-height: 40px;
  padding: 10px 12px;
  border-radius: 4px;
  background: #f5f7fa;
  color: #303133;
  line-height: 1.5;
  font-family: Consolas, Monaco, monospace;
  word-break: break-all;
}
</style>
