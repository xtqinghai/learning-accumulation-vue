<script setup lang="ts">
import { ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { addUser, getUser, updateUser } from '@/api/system/user';
import type { UserRecord } from '@/api/system/user/types';
import { getDeptTree } from '@/api/system/dept';
import type { DeptTreeNode } from '@/api/system/dept';
import PostAPI from '@/api/system/post';
import type { PostPageVO } from '@/api/system/post';
import { getRolePage } from '@/api/system/role';
import type { RolePageRecord } from '@/api/system/role';
import { PASSWORD_POLICY_MESSAGE, isStrongPassword } from './passwordPolicy';

type UserFormModel = UserRecord & {
  id?: number;
  deptId?: number | null;
  postId?: number | null;
  roleId?: number | null;
};

interface PostOption {
  id: number;
  name: string;
  deptName?: string;
}

interface RoleOption {
  id: number;
  name: string;
}

const emit = defineEmits<{ refresh: [] }>();

const visible = ref(false);
const title = ref('');
const isEdit = ref(false);
const formRef = ref<FormInstance>();

const createDefaultForm = (): UserFormModel => ({
  id: undefined,
  username: '',
  password: '',
  nickname: '',
  mobile: '',
  email: '',
  status: 1,
  deptId: null,
  postId: null,
  roleId: null
});

const form = ref<UserFormModel>(createDefaultForm());
const deptTree = ref<DeptTreeNode[]>([]);
const postOptions = ref<PostOption[]>([]);
const roleOptions = ref<RoleOption[]>([]);

const validatePassword = (_rule: unknown, value: string, callback: (error?: Error) => void) => {
  if (isEdit.value) {
    callback();
    return;
  }
  if (!value) {
    callback(new Error('请输入密码'));
    return;
  }
  if (!isStrongPassword(value)) {
    callback(new Error(PASSWORD_POLICY_MESSAGE));
    return;
  }
  callback();
};

const rules: FormRules<UserFormModel> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ validator: validatePassword, trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  roleId: [{ required: true, message: '请选择角色', trigger: 'change' }],
  deptId: [{ required: true, message: '请选择部门', trigger: 'change' }],
  postId: [{ required: true, message: '请选择岗位', trigger: 'change' }]
};

const loadDeptTree = async () => {
  deptTree.value = await getDeptTree();
};

const loadPosts = async () => {
  const data = await PostAPI.getPage({ pageNum: 1, pageSize: 1000 });
  postOptions.value = (data.records || []).map((item: PostPageVO & { deptName?: string }) => ({
    id: Number(item.id),
    name: item.postName || '',
    deptName: item.deptName
  }));
};

const loadRoles = async () => {
  const data = await getRolePage({ pageNum: 1, pageSize: 1000 });
  roleOptions.value = (data.records || []).map((item: RolePageRecord) => ({
    id: Number(item.id),
    name: item.name
  }));
};

const open = async (mode: 'add' | 'edit', id?: number) => {
  visible.value = true;
  isEdit.value = mode === 'edit';
  title.value = isEdit.value ? '编辑用户' : '新增用户';

  await Promise.all([loadDeptTree(), loadPosts(), loadRoles()]);

  if (isEdit.value && id) {
    const detail = await getUser(id);
    form.value = {
      ...createDefaultForm(),
      ...detail,
      password: '',
      roleId: detail.roleId ?? detail.roleIds?.[0] ?? null,
      deptId: detail.deptId ?? null,
      postId: detail.postId ?? null
    };
  } else {
    form.value = createDefaultForm();
  }
};

const submit = () => {
  formRef.value?.validate(async (valid: boolean) => {
    if (!valid) return;

    if (isEdit.value) {
      await updateUser(form.value);
      ElMessage.success('修改成功');
    } else {
      await addUser(form.value);
      ElMessage.success('新增成功');
    }

    visible.value = false;
    emit('refresh');
  });
};

defineExpose({ open });
</script>

<template>
  <el-dialog v-model="visible" :title="title" width="500px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="88px">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" :disabled="isEdit" />
      </el-form-item>

      <el-form-item v-if="!isEdit" label="密码" prop="password">
        <el-input
          v-model="form.password"
          type="password"
          show-password
          autocomplete="new-password"
          placeholder="请输入密码"
        />
      </el-form-item>

      <el-form-item v-if="!isEdit">
        <div style="color: var(--el-text-color-secondary); font-size: 12px; line-height: 1.5;">
          {{ PASSWORD_POLICY_MESSAGE }}
        </div>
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
          :props="{ label: 'name', children: 'children', value: 'id' }"
          check-strictly
          placeholder="请选择部门"
        />
      </el-form-item>

      <el-form-item label="岗位" prop="postId">
        <el-select v-model="form.postId" placeholder="请选择岗位" style="width: 100%;">
          <el-option
            v-for="item in postOptions"
            :key="item.id"
            :label="item.deptName ? `${item.deptName} / ${item.name}` : item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="角色" prop="roleId">
        <el-select v-model="form.roleId" placeholder="请选择角色" style="width: 100%;">
          <el-option v-for="item in roleOptions" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-select v-model="form.status" style="width: 100%;">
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
