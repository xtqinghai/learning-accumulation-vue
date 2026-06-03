<script setup lang="ts">
import { ref } from 'vue'
import { addUser, getUser, updateUser } from '@/api/system/user'
import { ElMessage, ElTreeSelect } from 'element-plus'
import { getDeptTree } from '@/api/system/dept'
import PostAPI from '@/api/system/post'
import { getRolePage } from '@/api/system/role'

const emit = defineEmits(['refresh'])

const visible = ref(false)
const title = ref('')

const isEdit = ref(false)
const form = ref<UserForm>({
  id: '',
  username: '',
  password: '',
  nickname: '',
  mobile: '',
  email: '',
  status: 1,
  deptId: null,
})

const deptTree = ref([])
const queryOptions = ref([])
const queryRoleOptions = ref([])

const rules = ref({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  mobile: [{ required: false, message: '请输入手机号', trigger: 'blur' }],
  email: [{ required: false, message: '请输入邮箱', trigger: 'blur' }],
})

const formRef = ref()

const open = async (mode: 'add' | 'edit', id?: string) => {
  visible.value = true
  isEdit.value = mode === 'edit'
  title.value = isEdit.value ? '编辑用户' : '新增用户'
  deptTree.value = await getDeptTree()

  // if (form.value.deptId) {
    await queryPost()
  // }

  await queryRolePost()

  if (isEdit.value && id) {
    form.value = await getUser(id)
  } else {
    form.value = {
      id: '',
      username: '',
      password: '',
      nickname: '',
      mobile: '',
      status: 1,
      deptId: null,
      postId: null,
      email: '',
    }
  }
}
const queryPost = async () => {
  queryOptions.value = await PostAPI.getPage({ }).then((data) => {
    return data.records.map((item: any) => {
      return {
        id: item.id,
        name: item.postName,
        deptName: item.deptName,
      }
    })
  })
}
const queryRolePost = async () => {
  queryRoleOptions.value = await getRolePage({pageSize: 1000, pageNum:1 }).then((data) => {
    return data.records.map((item: any) => {
      return {
        id: item.id,
        name: item.name,
      }
    })
  })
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
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" />
      </el-form-item>

      <el-form-item label="部门" prop="deptId">
        <el-tree-select
          v-model="form.deptId"
          :data="deptTree"
          check-strictly
          placeholder="请选择机构"
          :props="{ label: 'name', children: 'children', value: 'id' }"
        />
      </el-form-item>

      <el-form-item label="岗位" prop="deptId">
        <el-select v-model="form.postId" placeholder="请选择">
          <el-option
            v-for="(item, key) in queryOptions"
            :key="key"
            :label="item.deptName + ' / ' +item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="角色" prop="roleId">
        <el-select v-model="form.roleId" placeholder="请选择">
          <el-option
            v-for="(item, key) in queryRoleOptions"
            :key="key"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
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
