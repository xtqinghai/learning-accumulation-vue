<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px">
      <el-form ref="queryFormRef" :model="query" inline>
        <el-form-item label="参数键" prop="parameterKey">
          <el-input v-model="query.parameterKey" clearable placeholder="参数键" @keyup.enter="search" />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-input v-model="query.category" clearable placeholder="分类" @keyup.enter="search" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="query.status" clearable placeholder="全部" style="width: 110px">
            <el-option label="启用" :value="1" />
            <el-option label="停用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="search">查询</el-button>
          <el-button icon="Refresh" @click="resetQuery">重置</el-button>
          <el-button v-hasPerm="['system:parameter:add']" type="success" icon="Plus" @click="openCreate">新增</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table v-loading="loading" :data="records" border>
        <el-table-column prop="parameterKey" label="参数键" min-width="190" />
        <el-table-column prop="parameterName" label="参数名称" min-width="140" />
        <el-table-column prop="parameterValue" label="参数值" min-width="180" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="120" />
        <el-table-column label="敏感" width="90" align="center">
          <template #default="{ row }"><el-tag :type="row.sensitive === 1 ? 'warning' : 'info'">{{ row.sensitive === 1 ? '是' : '否' }}</el-tag></template>
        </el-table-column>
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }"><el-tag :type="row.status === 1 ? 'success' : 'info'">{{ row.status === 1 ? '启用' : '停用' }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="updater" label="更新人" width="120" />
        <el-table-column prop="updateTime" label="更新时间" width="180"><template #default="{ row }">{{ formatDate(row.updateTime) }}</template></el-table-column>
        <el-table-column fixed="right" label="操作" width="150" align="center">
          <template #default="{ row }">
            <el-button v-hasPerm="['system:parameter:edit']" type="primary" link icon="Edit" @click="openEdit(row.id)">编辑</el-button>
            <el-button v-hasPerm="['system:parameter:delete']" type="danger" link icon="Delete" @click="remove(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <Pagination v-model:page="query.pageNum" v-model:limit="query.pageSize" :total="total" @pagination="load" />
    </el-card>

    <el-dialog v-model="dialogVisible" :title="editingId ? '编辑参数' : '新增参数'" width="620px" @closed="resetForm">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="参数键" prop="parameterKey"><el-input v-model="form.parameterKey" :disabled="Boolean(editingId)" /></el-form-item>
        <el-form-item label="参数名称" prop="parameterName"><el-input v-model="form.parameterName" /></el-form-item>
        <el-form-item label="分类" prop="category"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="敏感参数" prop="sensitive"><el-switch v-model="form.sensitive" :active-value="1" :inactive-value="0" /></el-form-item>
        <el-form-item label="参数值" prop="parameterValue"><el-input v-model="form.parameterValue" :type="form.sensitive === 1 ? 'password' : 'text'" show-password :placeholder="form.sensitive === 1 && editingId ? '留空则保留原值' : ''" /></el-form-item>
        <el-form-item label="状态" prop="status"><el-switch v-model="form.status" :active-value="1" :inactive-value="0" /></el-form-item>
        <el-form-item label="备注" prop="remark"><el-input v-model="form.remark" type="textarea" :rows="3" maxlength="500" show-word-limit /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" :loading="saving" @click="submit">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import Pagination from '@/components/Pagination.vue';
import SystemParameterAPI, { type SystemParameter, type SystemParameterForm, type SystemParameterQuery } from '@/api/system/parameter-api';

defineOptions({ name: 'SystemParameter' });

const queryFormRef = ref<FormInstance>();
const formRef = ref<FormInstance>();
const loading = ref(false);
const saving = ref(false);
const dialogVisible = ref(false);
const editingId = ref<number>();
const total = ref(0);
const records = ref<SystemParameter[]>([]);
const query = reactive<SystemParameterQuery>({ pageNum: 1, pageSize: 10 });
const form = reactive<SystemParameterForm>({ parameterKey: '', parameterName: '', parameterValue: '', category: '', sensitive: 0, status: 1, remark: '' });
const rules: FormRules<SystemParameterForm> = {
  parameterKey: [{ required: true, message: '请输入参数键', trigger: 'blur' }],
  parameterName: [{ required: true, message: '请输入参数名称', trigger: 'blur' }],
  category: [{ required: true, message: '请输入分类', trigger: 'blur' }]
};

async function load() {
  loading.value = true;
  try {
    const data = await SystemParameterAPI.getPage(query);
    records.value = data.records || [];
    total.value = data.total || 0;
  } finally { loading.value = false; }
}
async function search() { query.pageNum = 1; await load(); }
async function resetQuery() { queryFormRef.value?.resetFields(); await search(); }
function openCreate() { editingId.value = undefined; dialogVisible.value = true; }
async function openEdit(id: number) {
  const data = await SystemParameterAPI.get(id);
  editingId.value = id;
  Object.assign(form, { parameterKey: data.parameterKey, parameterName: data.parameterName, parameterValue: data.sensitive === 1 ? undefined : data.parameterValue, category: data.category, sensitive: data.sensitive, status: data.status, remark: data.remark || '' });
  dialogVisible.value = true;
}
async function submit() {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) return;
  saving.value = true;
  try {
    if (editingId.value) await SystemParameterAPI.update(editingId.value, form);
    else await SystemParameterAPI.create(form);
    ElMessage.success('保存成功');
    dialogVisible.value = false;
    await load();
  } finally { saving.value = false; }
}
async function remove(row: SystemParameter) {
  await ElMessageBox.confirm(`确认删除参数“${row.parameterName}”吗？`, '提示', { type: 'warning' });
  await SystemParameterAPI.delete(row.id);
  ElMessage.success('已删除');
  await load();
}
function resetForm() { formRef.value?.resetFields(); Object.assign(form, { parameterKey: '', parameterName: '', parameterValue: '', category: '', sensitive: 0, status: 1, remark: '' }); }
function formatDate(value?: string) { return value ? new Date(value).toLocaleString('zh-CN', { hour12: false }) : '-'; }
onMounted(load);
</script>
