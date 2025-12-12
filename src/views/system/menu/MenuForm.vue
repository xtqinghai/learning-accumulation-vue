<template>
  <el-dialog v-model="visible" :title="isEdit ? '编辑菜单' : '新增菜单'" width="600px">

    <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">

      <el-form-item label="上级菜单" prop="parentId">
        <el-tree-select
          v-model="form.parentId"
          :data="menuTree"
          check-strictly
          placeholder="请选择上级菜单"
          :props="{ label: 'menuName', children: 'children', value: 'id' }"
        />
      </el-form-item>

      <el-form-item label="菜单名称" prop="menuName">
        <el-input v-model="form.menuName" />
      </el-form-item>

      <el-form-item label="类型" prop="menuType">
        <el-radio-group v-model="form.menuType">
          <el-radio label="DIR">目录</el-radio>
          <el-radio label="MENU">菜单</el-radio>
          <el-radio label="BUTTON">按钮</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.menuType !== 'BUTTON'">
        <el-form-item label="路由路径" prop="path">
          <el-input v-model="form.path" />
        </el-form-item>

        <el-form-item label="组件路径" prop="component">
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

const visible = ref(false);
const isEdit = ref(false);
const formRef = ref();

const menuTree = ref([]);

const form = reactive({
  id: undefined,
  parentId: 0,
  menuName: "",
  menuType: "MENU",
  path: "",
  component: "",
  icon: "",
  sort: 0,
  status: 1
});

const rules = {
  menuName: [{ required: true, message: "请输入菜单名称", trigger: "blur" }],
  menuType: [{ required: true }],
  parentId: [{ required: true }]
};

async function open(id?: number) {
  visible.value = true;
  const treeData = await getMenuTree();
  menuTree.value = [{ id: 0, menuName: "顶级菜单", children: treeData.data }];

  if (id) {
    isEdit.value = true;
    const res = await getMenu(id);
    Object.assign(form, res.data);
  } else {
    isEdit.value = false;
    Object.assign(form, {
      id: undefined,
      parentId: 0,
      menuName: "",
      menuType: "MENU",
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
