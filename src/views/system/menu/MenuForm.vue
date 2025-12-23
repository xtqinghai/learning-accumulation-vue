<template>
  <el-dialog v-model="visible" :title="isEdit ? '编辑菜单' : '新增菜单'" width="600px">

    <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">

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
        <el-input v-model="form.name" />
      </el-form-item>

      <el-form-item label="类型" prop="type">
        <el-radio-group v-model="form.type">
          <el-radio :label="0">目录</el-radio>
          <el-radio :label="1">菜单</el-radio>
          <el-radio :label="2">按钮</el-radio>
          <el-radio :label="3">链接(iframe)</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.type !== 2">
        <el-form-item label="路由路径" prop="path">
          <el-input v-model="form.path" />
        </el-form-item>

        <el-form-item label="组件路径" prop="component" v-if="form.type !== 0">
          <el-input v-model="form.component" />
        </el-form-item>

        <el-form-item label="图标">
          <el-input v-model="form.icon" placeholder="示例: ep:setting" />
        </el-form-item>
      </template>

      <el-form-item label="排序" prop="sort">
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
      <el-button type="primary" @click="submit">确定</el-button>
    </template>

  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { getMenuTree, addMenu, updateMenu, getMenu } from "@/api/sys/menu";

// 添加这一行来声明自定义事件
const emit = defineEmits(['success']); // 👈 添加这行

const visible = ref(false);
const isEdit = ref(false);
const formRef = ref();

const menuTree = ref([]);

const form = reactive({
  id: undefined,
  parentId: 0,
  name: "",
  type: 1,
  path: "",
  component: "",
  icon: "",
  sort: 0,
  status: 1
});

const rules = {
  name: [{ required: true, message: "请输入菜单名称", trigger: "blur" }],
  type: [{ required: true }],
  parentId: [{ required: true }]
};

async function open(id?: number) {
  visible.value = true;
  const treeData = await getMenuTree();
  menuTree.value = [{ id: 0, name: "顶级菜单", children: treeData }];

  if (id) {
    isEdit.value = true;
    Object.assign(form, await getMenu(id));
  } else {
    isEdit.value = false;
    Object.assign(form, {
      id: undefined,
      parentId: 0,
      name: "",
      type: 1,
      path: "",
      component: "",
      icon: "",
      sort: 0,
      status: 1
    });
  }
}

async function submit() {
  await formRef.value.validate();
  if (isEdit.value) {
    await updateMenu(form);
  } else {
    await addMenu(form);
  }
  visible.value = false;
  emit("success");
}

defineExpose({ open });
</script>
