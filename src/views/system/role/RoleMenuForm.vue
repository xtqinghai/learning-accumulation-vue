<template>
  <el-dialog title="分配权限" v-model="visible" width="500px">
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
import { ref, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { getRoleMenuIds, saveRoleMenus } from '@/api/system/role'
import { getMenuTree } from '@/api/system/menu'

/* =========================
   state
========================= */
const visible = ref(false)
const roleId = ref<number>()
const menuTree = ref<any[]>([])
const treeRef = ref()

const treeProps = {
  label: 'name',
  children: 'children'
}

const emit = defineEmits(['refresh'])

/* =========================
   工具方法：只取叶子节点
========================= */
function getLeafIds(tree: any[], checkedIds: number[]) {
  const result: number[] = []

  const dfs = (nodes: any[]) => {
    nodes.forEach(node => {
      const hasChildren = node.children && node.children.length > 0
      if (checkedIds.includes(node.id) && !hasChildren) {
        result.push(node.id)
      }
      if (hasChildren) {
        dfs(node.children)
      }
    })
  }

  dfs(tree)
  return result
}

/* =========================
   打开弹窗 & 回显
========================= */
async function open(id: number) {
  visible.value = true
  roleId.value = id

  // 1. 获取菜单树
  menuTree.value = await getMenuTree()

  // 2. 获取角色已有权限
  const checkedIds = await getRoleMenuIds(id)

  // 3. 等待 Tree 渲染完成
  await nextTick()

  // 4. 只勾选叶子节点，避免“全选”
  const leafIds = getLeafIds(menuTree.value, checkedIds)
  treeRef.value.setCheckedKeys(leafIds)
}

/* =========================
   保存权限
========================= */
async function submitMenus() {
  const checkedKeys = treeRef.value.getCheckedKeys()
  const halfCheckedKeys = treeRef.value.getHalfCheckedKeys()

  // 全量权限（父 + 子）
  const menuIds = [...checkedKeys, ...halfCheckedKeys]

  await saveRoleMenus(roleId.value!, menuIds)

  ElMessage.success('保存成功')
  visible.value = false
  emit('refresh')
}

/* =========================
   对外暴露
========================= */
defineExpose({ open })
</script>
