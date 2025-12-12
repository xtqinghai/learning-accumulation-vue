<template>
  <el-dialog title="分配权限" v-model="visible" width="500px">
    <el-tree
      ref="treeRef"
      :data="menuTree"
      node-key="id"
      show-checkbox
      default-expand-all
      :props="{ label: 'menuName', children: 'children' }"
    />

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submitMenus">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { getRoleMenuIds, saveRoleMenus } from "@/api/sys/role";
import { getMenuTree } from "@/api/sys/menu";

const visible = ref(false);
const treeRef = ref();

const roleId = ref(0);
const menuTree = ref([]);
const checkedKeys = ref<number[]>([]);

async function open(id: number) {
  visible.value = true;
  roleId.value = id;

  const menuRes = await getMenuTree();
  menuTree.value = menuRes.data;

  const roleMenuRes = await getRoleMenuIds(id);
  checkedKeys.value = roleMenuRes.data;

  treeRef.value.setCheckedKeys(checkedKeys.value);
}

async function submitMenus() {
  const keys = treeRef.value.getCheckedKeys();
  await saveRoleMenus(roleId.value, keys);
  visible.value = false;
  emit("success");
}

defineExpose({ open });
</script>
