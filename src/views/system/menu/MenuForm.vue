<template>
  <el-dialog v-model="visible" :title="isEdit ? '编辑菜单' : '新增菜单'" width="600px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="上级菜单" prop="parentId">
        <el-tree-select
          v-model="form.parentId"
          :data="menuTree"
          check-strictly
          placeholder="请选择上级菜单"
          :props="{ label: 'name', children: 'children', value: 'id' }"
        />
      </el-form-item>

      <el-form-item label="菜单名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入菜单名称" />
      </el-form-item>

      <el-form-item label="类型" prop="type">
        <el-radio-group v-model="form.type">
          <el-radio :value="0">目录</el-radio>
          <el-radio :value="1">菜单</el-radio>
          <el-radio :value="2">按钮</el-radio>
          <el-radio :value="3">外链</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.type !== 2">
        <el-form-item label="路由路径" prop="path">
          <el-input v-model="form.path" placeholder="请输入路由路径" />
        </el-form-item>

        <el-form-item v-if="form.type !== 0" label="组件路径" prop="component">
          <el-input v-model="form.component" placeholder="请输入组件路径" />
        </el-form-item>

        <el-form-item label="图标" prop="icon">
          <el-input v-model="form.icon" clearable placeholder="请选择或输入图标名称">
            <template v-if="form.icon" #prefix>
              <el-icon><component :is="form.icon" /></el-icon>
            </template>
            <template #append>
              <el-button icon="Grid" @click="openIconPicker">选择图标</el-button>
            </template>
          </el-input>
        </el-form-item>
      </template>

      <el-form-item label="排序" prop="sort">
        <el-input-number v-model="form.sort" :min="0" controls-position="right" style="width: 100%" />
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio :value="1">正常</el-radio>
          <el-radio :value="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>

    <IconPicker ref="iconPickerRef" @select="selectIcon" />

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { FormInstance, FormItemRule, FormRules } from 'element-plus';
import { addMenu, getMenu, getMenuTree, updateMenu, type MenuFormData } from '@/api/system/menu';
import IconPicker from '@/components/IconPicker/index.vue';
import type { SysMenu } from '@/types/auth';

defineOptions({
  name: 'MenuForm'
});

type MenuTreeOption = Pick<SysMenu, 'id' | 'name'> & {
  children?: MenuTreeOption[];
};

const emit = defineEmits<{
  success: [];
}>();

const visible = ref(false);
const isEdit = ref(false);
const formRef = ref<FormInstance>();
const iconPickerRef = ref<InstanceType<typeof IconPicker>>();
const menuTree = ref<MenuTreeOption[]>([]);

const createDefaultForm = (): MenuFormData => ({
  id: undefined,
  parentId: 0,
  name: '',
  type: 1,
  path: '',
  component: '',
  icon: '',
  sort: 0,
  status: 1
});

const form = reactive<MenuFormData>(createDefaultForm());

const pathValidator: FormItemRule['validator'] = (_rule, value, callback) => {
  if (form.type !== 2 && !value) {
    callback(new Error('请输入路由路径'));
    return;
  }
  callback();
};

const componentValidator: FormItemRule['validator'] = (_rule, value, callback) => {
  if (form.type === 1 && !value) {
    callback(new Error('请输入组件路径'));
    return;
  }
  callback();
};

const rules: FormRules<MenuFormData> = {
  name: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择菜单类型', trigger: 'change' }],
  parentId: [{ required: true, message: '请选择上级菜单', trigger: 'change' }],
  path: [{ validator: pathValidator, trigger: 'blur' }],
  component: [{ validator: componentValidator, trigger: 'blur' }]
};

function openIconPicker() {
  iconPickerRef.value?.open(form.icon);
}

function selectIcon(icon: string) {
  form.icon = icon;
}

function resetForm() {
  Object.assign(form, createDefaultForm());
  formRef.value?.resetFields();
  formRef.value?.clearValidate();
}

async function open(id?: number) {
  visible.value = true;
  menuTree.value = [{ id: 0, name: '顶级菜单', children: await getMenuTree() }];

  if (id) {
    isEdit.value = true;
    Object.assign(form, createDefaultForm(), await getMenu(id));
  } else {
    isEdit.value = false;
    resetForm();
  }
}

async function submit() {
  await formRef.value?.validate();
  if (isEdit.value) {
    await updateMenu(form);
  } else {
    await addMenu(form);
  }
  visible.value = false;
  emit('success');
}

defineExpose({ open });
</script>
