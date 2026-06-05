<template>
  <el-dialog v-model="visible" title="导入用户" width="480px">
    <el-upload
      class="upload-demo"
      drag
      :http-request="uploadFile"
      accept=".xls,.xlsx"
    >
      <i class="el-icon-upload" />
      <div class="el-upload__text">将文件拖到此处或点击上传</div>
    </el-upload>

    <template #footer>
      <el-button @click="close">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { UploadRequestHandler } from 'element-plus'
import { addUser } from '@/api/system/user'
import type { UserRecord } from '@/api/system/user/types'

const props = defineProps<{
  visible: boolean
}>()
const emits = defineEmits<{
  'update:visible': [value: boolean]
  success: []
}>()

// eslint-disable-next-line vue/no-dupe-keys
const visible = ref(false)

watch(
  () => props.visible,
  (v) => (visible.value = v)
)

const importUser = (payload: FormData) => addUser(payload as unknown as UserRecord)

const uploadFile: UploadRequestHandler = async ({ file }) => {
  const formData = new FormData()
  formData.append('file', file)
  await importUser(formData)
  emits('success')
  close()
}

const close = () => {
  visible.value = false
  emits('update:visible', false)
}
</script>
