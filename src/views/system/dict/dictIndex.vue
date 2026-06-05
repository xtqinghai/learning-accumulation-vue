<template>
  <div class="dictionary-page">
    <el-row :gutter="20">
      <!-- 左侧：字典类型 -->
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
              <template #default="scope">
                <el-button link type="primary" @click="openTypeDialog(scope.row)">编辑</el-button>
                <el-button link type="danger" @click="deleteType(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <!-- 右侧：字典数据 -->
      <el-col :span="18">
        <el-card>
          <template #header>
            <div class="header">
              <span>字典数据（{{ currentType?.dictName || '未选择字典类型' }}）</span>
              <el-button
                type="primary"
                size="small"
                :disabled="!currentType"
                @click="openDataDialog()"
              >
                新增
              </el-button>
            </div>
          </template>

          <el-table :data="dictDataList" max-height="calc(100vh - 190px)">
            <el-table-column prop="label" label="名称" width="200" />
            <el-table-column prop="value" label="值" width="160" />
            <el-table-column prop="sort" label="排序" width="80" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-tag type="success" v-if="scope.row.status === 1">启用</el-tag>
                <el-tag type="danger" v-else>禁用</el-tag>
              </template>
            </el-table-column>

            <el-table-column label="操作" width="160">
              <template #default="scope">
                <el-button link type="primary" @click="openDataDialog(scope.row)">编辑</el-button>
                <el-button link type="danger" @click="deleteData(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <!-- 字典类型 Dialog -->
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

    <!-- 字典数据 Dialog -->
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
// @ts-nocheck
import { reactive,ref } from 'vue'
import type { FormRules } from 'element-plus'
import {
  deleteDictData,
  deleteDictType,
  listDictData,
  listDictType,
  saveDictData,
  saveDictType,
} from '@/api/system/dict'

// 数据
const dictTypeList = ref([])
const dictDataList = ref([])
const currentType = ref(null)

// Dialog 状态
const typeDialog = ref({
  visible: false,
  form: {},
})

const dataDialog = ref({
  visible: false,
  form: {},
})

/* 加载字典类型 */
const loadTypes = async () => {
  const res = await listDictType()
  dictTypeList.value = res
}

/* 切换类型，加载字典数据 */
const onTypeSelect = async (row) => {
  if(row=== null){
    currentType.value = null
    dictDataList.value = []
  }else {
    currentType.value = row
    dictDataList.value = await listDictData(row.dictType)
  }
}

/* 类型：新增/编辑 */
const openTypeDialog = (row) => {
  typeDialog.value.visible = true
  typeDialog.value.form = row ? { ...row } : { name: '', code: '', remark: '' }
}

/* 保存类型 */
const saveType = async () => {
  await saveDictType(typeDialog.value.form)
  typeDialog.value.visible = false
  loadTypes()
}

/* 删除类型 */
const deleteType = async (id) => {
  await deleteDictType(id)
  loadTypes()
  onTypeSelect(null)
}

/* 数据：新增/编辑 */
const openDataDialog = (row) => {
  dataDialog.value.visible = true
  dataDialog.value.form = row
    ? { ...row }
    : { typeCode: currentType.value.code, label: '', value: '', sort: 0, status: 1 }
}

/* 保存数据 */
const saveData = async () => {
  dataDialog.value.form.dictType = currentType.value.dictType
  await saveDictData(dataDialog.value.form)
  dataDialog.value.visible = false
  onTypeSelect(currentType.value)
}

/* 删除 */
const deleteData = async (id) => {
  await deleteDictData(id)
  onTypeSelect(currentType.value)
}

//rules
const rules = reactive<FormRules>({
  dictName: [
    { required: true, message: '请输入名称', trigger: 'blur' }
  ],
  dictType: [
    { required: true, message: '请输入编码', trigger: 'blur' }
  ]
})

//itemRules
const itemRules = reactive<FormRules>({
  label: [
    { required: true, message: '请输入名称', trigger: 'blur' }
  ],
  value: [
    { required: true, message: '请输入值', trigger: 'blur' }
  ],
})

/* 初始化加载 */
loadTypes()
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
