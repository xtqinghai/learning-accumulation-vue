<script setup lang="ts">
import { ref } from 'vue'
import { addUser, updateUser, getUser } from '@/api/sys/user'
import { ElMessage } from 'element-plus'

const visible = ref(false)
const title = ref('')

const isEdit = ref(false)
const form = ref<UserForm>({
  id: '',
  username: '',
  password: '',
  nickname: '',
  mobile: '',
  status: 1,
  deptId: null
})

const rules = ref({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  mobile: [{ required: true, message: '请输入手机号', trigger: 'blur' }]
})

const formRef = ref()

const open = async (mode: 'add' | 'edit', id?: string) => {
  visible.value = true
  isEdit.value = mode === 'edit'
  title.value = isEdit.value ? '编辑用户' : '新增用户'

  if (isEdit.value && id) {
    const { data } = await getUser(id)
    form.value = data
  } else {
    form.value = {
      id: '',
      username: '',
      password: '',
      nickname: '',
      mobile: '',
      status: 1,
      deptId: null
    }
  }
}

const submit = () => {
  formRef.value.validate(async (valid: boolean) => {
    if (!valid) return

    if (isEdit.value) {
      await updateUser(form.value)
      ElMessage.success('修改成功')
    } else {
      await addUser(form.value)
      ElMessage.success('新增成功')
    }

    visible.value = false
    emit('refresh')
  })
}

const emit = defineEmits(['refresh'])

defineExpose({ open })
</script>

<template>
  <el-dialog v-model="visible" :title="title" width="500px">

    <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">

      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" />
      </el-form-item>

      <el-form-item v-if="!isEdit" label="密码" prop="password">
        <el-input type="password" v-model="form.password" />
      </el-form-item>

      <el-form-item label="昵称" prop="nickname">
        <el-input v-model="form.nickname" />
      </el-form-item>

      <el-form-item label="手机号" prop="mobile">
        <el-input v-model="form.mobile" />
      </el-form-item>

      <el-form-item label="部门" prop="deptId">
        <el-input v-model="form.deptId" placeholder="部门ID（后续换成部门树）" />
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-select v-model="form.status">
          <el-option label="正常" :value="1" />
          <el-option label="禁用" :value="0" />
        </el-select>
      </el-form-item>

    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </template>

  </el-dialog>
</template>
