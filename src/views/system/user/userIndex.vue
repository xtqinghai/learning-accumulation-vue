<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { listUser, deleteUser, resetPwd } from '@/api/sys/user'
import UserForm from './UserForm.vue'
import { ElMessageBox, ElMessage } from 'element-plus'

const loading = ref(false)// 在 script setup 中添加以下接口定义
interface UserItem {
  id: number
  username: string
  nickname: string
  mobile: string
  email: string
  deptName: string
  status: number
  // 可根据实际返回字段补充更多属性
}

const tableData = ref<UserItem[]>([])
const total = ref(0)

const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  username: '',
  mobile: '',
  email: '',
  status: ''
})

const formRef = ref()

const getList = async () => {
  loading.value = true
  try {
    const data = await listUser(queryParams.value)
    console.log("data")
    console.log(data)
    tableData.value = data.records
    total.value = data.total
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  queryParams.value.pageNum = 1
  getList()
}

const handleReset = () => {
  queryParams.value = {
    pageNum: 1,
    pageSize: 10,
    username: '',
    mobile: '',
    status: ''
  }
  getList()
}

const handleAdd = () => {
  formRef.value.open('add')
}

const handleEdit = (row: UserItem) => {
  formRef.value.open('edit', row.id)
}

const handleDelete = (row: UserItem) => {
  ElMessageBox.confirm(`确认删除用户 “${row.username}” ?`, '提示', {
    type: 'warning'
  }).then(async () => {
    await deleteUser(row.id)
    ElMessage.success('删除成功')
    await getList()
  })
}

const handleResetPwd = (row: UserItem) => {
  ElMessageBox.confirm(`确认重置用户 ${row.username} 的密码？`, '提示', {
    type: 'warning'
  }).then(async () => {
    await resetPwd(row.id)
    ElMessage.success('密码已重置')
  })
}

onMounted(getList)
</script>

<template>
  <div class="page-container">

    <!-- 搜索区域 -->
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form :inline="true" :model="queryParams">

        <el-form-item label="用户名">
          <el-input v-model="queryParams.username" placeholder="用户名" />
        </el-form-item>

        <el-form-item label="手机号">
          <el-input v-model="queryParams.mobile" placeholder="手机号" />
        </el-form-item>

        <el-form-item label="状态">
          <el-select v-model="queryParams.status" clearable placeholder="状态" style="width: 100px;">
            <el-option label="正常" value="1" />
            <el-option label="禁用" value="0" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
          <!-- 操作按钮 -->
          <el-button type="success" @click="handleAdd">新增用户</el-button>
          <el-text class="mx-1" type="warning">目前用户与组织机构1=1，用户与岗位1=1(有userPost关系表)，用户与角色1=1(有userRole关系表)</el-text>
        </el-form-item>

      </el-form>
    </el-card>

    <!-- 列表 -->
    <el-card>
      <el-table :data="tableData" border v-loading="loading" max-height="calc(100vh - 235px)">

        <el-table-column type="index" width="50" />

        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="nickname" label="昵称" />
        <el-table-column prop="mobile" label="手机号" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="deptName" label="部门" />
        <el-table-column prop="postName" label="岗位" />
        <el-table-column prop="roleName" label="角色" />

        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-tag type="success" v-if="row.status === 1">正常</el-tag>
            <el-tag type="danger" v-else>禁用</el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="260">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button text type="danger" @click="handleDelete(row)">删除</el-button>
            <el-button text type="warning" @click="handleResetPwd(row)">重置密码</el-button>
          </template>
        </el-table-column>

      </el-table>

      <!-- 分页 -->
      <el-pagination
        v-model:total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :size="queryParams.pageSize"
        :disabled="disabled"
        :background="background"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="(val)=>{queryParams.pageSize=val;getList();}"
        @current-change="(val)=>{queryParams.pageNum=val;getList();}"
      />
    </el-card>

    <!-- 弹窗 -->
    <UserForm ref="formRef" @refresh="getList" />
  </div>
</template>
