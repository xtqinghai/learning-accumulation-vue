<template>
  <el-dialog v-model="visible" title="分配权限" width="500px">
    <el-tree
      ref="treeRef"
      :data="menuTree"
      node-key="id"
      show-checkbox
      default-expand-all
      :props="treeProps"
    />

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submitMenus">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { getRoleMenuIds, saveRoleMenus } from '@/api/system/role';
import { getMenuTree } from '@/api/system/menu';
import type { SysMenu } from '@/types/auth';

type TreeNode = Pick<SysMenu, 'id' | 'name'> & {
  children?: TreeNode[];
};

interface TreeInstanceLike {
  setCheckedKeys: (keys: number[]) => void;
  getCheckedKeys: () => number[];
  getHalfCheckedKeys: () => number[];
}

const visible = ref(false);
const roleId = ref<number>();
const menuTree = ref<TreeNode[]>([]);
const treeRef = ref<TreeInstanceLike>();

const treeProps = {
  label: 'name',
  children: 'children'
} as const;

const emit = defineEmits<{ refresh: [] }>();

function getLeafIds(tree: TreeNode[], checkedIds: number[]) {
  const result: number[] = [];

  const dfs = (nodes: TreeNode[]) => {
    nodes.forEach((node) => {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      if (checkedIds.includes(node.id) && !hasChildren) {
        result.push(node.id);
      }
      if (hasChildren) {
        dfs(node.children!);
      }
    });
  };

  dfs(tree);
  return result;
}

async function open(id: number) {
  visible.value = true;
  roleId.value = id;

  menuTree.value = await getMenuTree();
  const checkedIds = await getRoleMenuIds(id);

  await nextTick();
  const leafIds = getLeafIds(menuTree.value, checkedIds);
  treeRef.value?.setCheckedKeys(leafIds);
}

async function submitMenus() {
  const checkedKeys = treeRef.value?.getCheckedKeys() ?? [];
  const halfCheckedKeys = treeRef.value?.getHalfCheckedKeys() ?? [];
  const menuIds = [...checkedKeys, ...halfCheckedKeys];

  await saveRoleMenus(roleId.value!, menuIds);

  ElMessage.success('保存成功');
  visible.value = false;
  emit('refresh');
}

defineExpose({ open });
</script>
