<template>
  <div class="dictionary-page">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <div class="header">
            <span>字典类型</span>
            <el-button type="primary" size="small" @click="openTypeDialog()">新增</el-button>
          </div>

          <el-table
            :data="dictTypeList"
            max-height="calc(100vh - 155px)"
            highlight-current-row
            @current-change="onTypeSelect"
          >
            <el-table-column prop="dictName" label="名称" />
            <el-table-column prop="dictType" label="编码" width="120" />
            <el-table-column label="操作" width="120">
              <template #default="{ row }">
                <el-button link type="primary" @click="openTypeDialog(row)">编辑</el-button>
                <el-button link type="danger" @click="deleteType(row.id!)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <el-col :span="18">
        <el-card>
          <template #header>
            <div class="header">
              <span>字典数据（{{ currentType?.dictName || '未选择字典类型' }}）</span>
              <el-button type="primary" size="small" :disabled="!currentType" @click="openDataDialog()">
                新增
              </el-button>
            </div>
          </template>

          <el-table :data="dictDataList" max-height="calc(100vh - 190px)">
            <el-table-column prop="label" label="名称" width="200" />
            <el-table-column prop="value" label="值" width="160" />
            <el-table-column prop="sort" label="排序" width="80" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag type="success" v-if="row.status === 1">启用</el-tag>
                <el-tag type="danger" v-else>禁用</el-tag>
              </template>
            </el-table-column>

            <el-table-column label="操作" width="160">
              <template #default="{ row }">
                <el-button link type="primary" @click="openDataDialog(row)">编辑</el-button>
                <el-button link type="danger" @click="deleteData(row.id!)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="typeDialog.visible" title="字典类型" width="480px">
      <el-form :model="typeDialog.form" label-width="80px" :rules="rules">
        <el-form-item label="名称" prop="dictName">
          <el-input v-model="typeDialog.form.dictName" />
        </el-form-item>
        <el-form-item label="编码" prop="dictType">
          <el-input v-model="typeDialog.form.dictType" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="typeDialog.form.remark" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="typeDialog.visible = false">取消</el-button>
        <el-button type="primary" @click="saveType()">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="dataDialog.visible" title="字典数据" width="480px">
      <el-form :model="dataDialog.form" label-width="80px" :rules="itemRules">
        <el-form-item label="名称" prop="label">
          <el-input v-model="dataDialog.form.label" />
        </el-form-item>
        <el-form-item label="值" prop="value">
          <el-input v-model="dataDialog.form.value" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="dataDialog.form.sort" :min="0" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="dataDialog.form.status" :active-value="1" :inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dataDialog.visible = false">取消</el-button>
        <el-button type="primary" @click="saveData()">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { FormRules } from 'element-plus';
import {
  deleteDictData,
  deleteDictType,
  listDictData,
  listDictType,
  saveDictData,
  saveDictType,
  type DictDataRecord,
  type DictTypeRecord
} from '@/api/system/dict';

interface TypeDialogState {
  visible: boolean;
  form: DictTypeRecord;
}

interface DataDialogState {
  visible: boolean;
  form: DictDataRecord;
}

const dictTypeList = ref<DictTypeRecord[]>([]);
const dictDataList = ref<DictDataRecord[]>([]);
const currentType = ref<DictTypeRecord | null>(null);

const createTypeForm = (): DictTypeRecord => ({
  dictType: '',
  dictName: '',
  remark: '',
  status: 1
});

const createDataForm = (dictType = ''): DictDataRecord => ({
  dictType,
  label: '',
  value: '',
  sort: 0,
  status: 1
});

const typeDialog = ref<TypeDialogState>({
  visible: false,
  form: createTypeForm()
});

const dataDialog = ref<DataDialogState>({
  visible: false,
  form: createDataForm()
});

const loadTypes = async () => {
  dictTypeList.value = await listDictType();
};

const onTypeSelect = async (row: DictTypeRecord | null) => {
  if (row === null) {
    currentType.value = null;
    dictDataList.value = [];
    return;
  }

  currentType.value = row;
  dictDataList.value = await listDictData(row.dictType);
};

const openTypeDialog = (row?: DictTypeRecord) => {
  typeDialog.value.visible = true;
  typeDialog.value.form = row ? { ...row } : createTypeForm();
};

const saveType = async () => {
  await saveDictType(typeDialog.value.form);
  typeDialog.value.visible = false;
  await loadTypes();
};

const deleteType = async (id: number) => {
  await deleteDictType(id);
  await loadTypes();
  await onTypeSelect(null);
};

const openDataDialog = (row?: DictDataRecord) => {
  dataDialog.value.visible = true;
  dataDialog.value.form = row
    ? { ...row }
    : createDataForm(currentType.value?.dictType ?? '');
};

const saveData = async () => {
  dataDialog.value.form.dictType = currentType.value?.dictType ?? '';
  await saveDictData(dataDialog.value.form);
  dataDialog.value.visible = false;
  await onTypeSelect(currentType.value);
};

const deleteData = async (id: number) => {
  await deleteDictData(id);
  await onTypeSelect(currentType.value);
};

const rules = reactive<FormRules<DictTypeRecord>>({
  dictName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  dictType: [{ required: true, message: '请输入编码', trigger: 'blur' }]
});

const itemRules = reactive<FormRules<DictDataRecord>>({
  label: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  value: [{ required: true, message: '请输入值', trigger: 'blur' }]
});

void loadTypes();
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
