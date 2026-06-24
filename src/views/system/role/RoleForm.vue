<template>
  <el-dialog v-model="visible" :title="isEdit ? '编辑角色' : '新增角色'" width="500px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="角色名称" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>

      <el-form-item label="角色编码" prop="code">
        <el-input v-model="form.code" />
      </el-form-item>

      <el-form-item label="排序">
        <el-input-number v-model="form.sort" :min="0" />
      </el-form-item>

      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :value="1">正常</el-radio>
          <el-radio :value="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submitForm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { addRole, updateRole, type Role, type RolePageRecord } from '@/api/system/role';

const emit = defineEmits<{ refresh: [] }>();

const visible = ref(false);
const isEdit = ref(false);
const formRef = ref<FormInstance>();

const createDefaultRole = (): Role => ({
  id: undefined,
  name: '',
  code: '',
  sort: 0,
  status: 1
});

const form = reactive<Role>(createDefaultRole());

const rules: FormRules<Role> = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色编码', trigger: 'blur' }]
};

function open(role: RolePageRecord | null) {
  visible.value = true;

  if (role) {
    isEdit.value = true;
    Object.assign(form, createDefaultRole(), role);
  } else {
    isEdit.value = false;
    Object.assign(form, createDefaultRole());
  }
}

async function submitForm() {
  await formRef.value?.validate();
  if (isEdit.value) {
    await updateRole(form);
  } else {
    await addRole(form);
  }
  visible.value = false;
  emit('refresh');
}

defineExpose({ open });
</script>
