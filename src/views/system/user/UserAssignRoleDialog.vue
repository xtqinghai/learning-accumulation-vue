<template>
  <el-dialog v-model="visible" title="分配角色" width="500px">
    <el-transfer
      v-model="selectedRoleIds"
      :data="roleOptions"
      filterable
      :props="{ key: 'id', label: 'name' }"
    />

    <template #footer>
      <el-button @click="close">取消</el-button>
      <el-button type="primary" @click="saveAssign">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  getRoleList as listRole,
  saveRoleMenus as assignUserRoles,
  getRoleMenuIds as getUserRoleIds
} from '@/api/system/role'

const props = defineProps({
  visible: Boolean,
  userId: Number
})
const emits = defineEmits(['update:visible', 'success'])

// eslint-disable-next-line vue/no-dupe-keys
const visible = ref(false)
const roleOptions = ref([])
const selectedRoleIds = ref([])

watch(
  () => props.visible,
  async (v) => {
    visible.value = v
    if (v) {
      roleOptions.value = (await listRole()).data
      selectedRoleIds.value = (await getUserRoleIds(props.userId)).data
    }
  }
)

const saveAssign = async () => {
  await assignUserRoles(props.userId, selectedRoleIds.value)
  emits('success')
  close()
}

const close = () => {
  visible.value = false
  emits('update:visible', false)
}
</script>
