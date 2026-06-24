<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { deleteUser, listUser, resetPwd } from '@/api/system/user';
import type { UserQuery, UserRecord } from '@/api/system/user/types';
import { getDeptTree } from '@/api/system/dept';
import type { DeptTreeNode } from '@/api/system/dept';
import PostAPI from '@/api/system/post';
import type { PostPageVO } from '@/api/system/post';
import UserForm from './UserForm.vue';
import UserPasswordDialog from './UserPasswordDialog.vue';

type UserItem = UserRecord & {
  id: number;
  username: string;
  nickname: string;
  mobile: string;
  email: string;
  status: number;
};

type DeptNode = Omit<DeptTreeNode, 'id' | 'parentId' | 'children'> & {
  id: number;
  parentId: number;
  children?: DeptNode[];
};

type PostNode = PostPageVO & {
  id: number;
};

type TreeNode = {
  treeKey: string;
  nodeType: 'dept' | 'post' | 'user';
  id?: number;
  parentId?: number;
  deptId?: number;
  postId?: number;
  displayName: string;
  username?: string;
  mobile?: string;
  email?: string;
  roleName?: string;
  status?: number;
  isLeader?: boolean;
  children?: TreeNode[];
};

const loading = ref(false);
const deptTree = ref<DeptNode[]>([]);
const deptFlat = ref<DeptNode[]>([]);
const postList = ref<PostNode[]>([]);
const userList = ref<UserItem[]>([]);

const queryParams = ref<UserQuery>({
  pageNum: 1,
  pageSize: 500,
  username: '',
  mobile: '',
  email: '',
  status: ''
});

const formRef = ref<InstanceType<typeof UserForm>>();
const passwordDialogRef = ref<InstanceType<typeof UserPasswordDialog>>();

const flattenDeptTree = (nodes: DeptNode[], bucket: DeptNode[] = []) => {
  nodes.forEach((node) => {
    bucket.push(node);
    if (node.children?.length) {
      flattenDeptTree(node.children, bucket);
    }
  });
  return bucket;
};

const treeData = computed<TreeNode[]>(() => {
  const deptNodeMap = new Map<number, TreeNode>();

  deptFlat.value.forEach((dept) => {
    deptNodeMap.set(dept.id, {
      treeKey: `dept-${dept.id}`,
      nodeType: 'dept',
      id: dept.id,
      deptId: dept.id,
      parentId: dept.parentId,
      displayName: dept.name,
      children: []
    });
  });

  deptFlat.value.forEach((dept) => {
    if (dept.parentId && dept.parentId !== 0) {
      const parent = deptNodeMap.get(dept.parentId);
      const current = deptNodeMap.get(dept.id);
      if (parent && current) {
        parent.children?.push(current);
      }
    }
  });

  const postNodeMap = new Map<string, TreeNode>();
  postList.value.forEach((post) => {
    if (!post.deptId) return;

    const deptNode = deptNodeMap.get(post.deptId);
    if (!deptNode) return;

    const postNode: TreeNode = {
      treeKey: `post-${post.id}`,
      nodeType: 'post',
      id: post.id,
      deptId: post.deptId,
      postId: post.id,
      displayName: String(post.postName || '未命名岗位'),
      children: []
    };
    postNodeMap.set(`${post.deptId}-${post.id}`, postNode);
    deptNode.children?.push(postNode);
  });

  userList.value.forEach((user) => {
    const deptInfo = deptFlat.value.find((item) => item.id === Number(user.deptId));
    const userNode: TreeNode = {
      treeKey: `user-${user.id}`,
      nodeType: 'user',
      id: user.id,
      deptId: user.deptId,
      postId: user.postId,
      displayName: user.nickname || user.username,
      username: user.username,
      mobile: user.mobile,
      email: user.email,
      roleName: user.roleName,
      status: user.status,
      isLeader: deptInfo?.deptLeader === user.id,
      children: []
    };

    const postNode = postNodeMap.get(`${user.deptId}-${user.postId}`);
    if (postNode) {
      postNode.children?.push(userNode);
      return;
    }

    const deptNode = deptNodeMap.get(Number(user.deptId));
    deptNode?.children?.push(userNode);
  });

  deptNodeMap.forEach((node) => {
    node.children?.sort((a, b) => {
      if (a.nodeType !== b.nodeType) {
        const order = { dept: 0, post: 1, user: 2 };
        return order[a.nodeType] - order[b.nodeType];
      }
      if (a.nodeType === 'user' && b.nodeType === 'user') {
        if (a.isLeader && !b.isLeader) return -1;
        if (!a.isLeader && b.isLeader) return 1;
      }
      return a.displayName.localeCompare(b.displayName, 'zh-CN');
    });
  });

  return deptTree.value
    .map((dept) => deptNodeMap.get(dept.id))
    .filter((item): item is TreeNode => Boolean(item));
});

const loadDeptTree = async () => {
  const data = await getDeptTree();
  deptTree.value = data as DeptNode[];
  deptFlat.value = flattenDeptTree(data as DeptNode[], []);
};

const loadPosts = async () => {
  const data = await PostAPI.getPage({ pageNum: 1, pageSize: 500 });
  postList.value = (data.records || []).map((item) => ({
    ...item,
    id: Number(item.id)
  }));
};

const getList = async () => {
  loading.value = true;
  try {
    const data = await listUser(queryParams.value);
    userList.value = (data.records || []).map((item) => ({
      ...item,
      id: Number(item.id),
      username: item.username,
      nickname: item.nickname,
      mobile: item.mobile || '',
      email: item.email || '',
      status: item.status
    }));
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  queryParams.value.pageNum = 1;
  void getList();
};

const handleReset = () => {
  queryParams.value = {
    pageNum: 1,
    pageSize: 500,
    username: '',
    mobile: '',
    email: '',
    status: ''
  };
  void getList();
};

const handleAdd = () => {
  formRef.value?.open('add');
};

const handleEdit = (row: UserItem) => {
  formRef.value?.open('edit', row.id);
};

const handleChangePassword = (row: UserItem) => {
  passwordDialogRef.value?.open(row.id, row.username);
};

const handleDelete = (row: UserItem) => {
  ElMessageBox.confirm(`确认删除用户“${row.username}”吗？`, '提示', {
    type: 'warning'
  }).then(async () => {
    await deleteUser(row.id);
    ElMessage.success('删除成功');
    await getList();
  });
};

const handleResetPwd = (row: UserItem) => {
  ElMessageBox.confirm(`确认重置用户 ${row.username} 的密码？`, '提示', {
    type: 'warning'
  }).then(async () => {
    await resetPwd(row.id);
    ElMessage.success('密码已重置');
  });
};

onMounted(async () => {
  await loadDeptTree();
  await loadPosts();
  await getList();
});
</script>

<template>
  <div class="page-container">
    <el-card class="mb-2" style="margin-bottom: 6px; min-height: 70px;">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="用户名">
          <el-input v-model="queryParams.username" placeholder="请输入用户名" />
        </el-form-item>

        <el-form-item label="手机号">
          <el-input v-model="queryParams.mobile" placeholder="请输入手机号" />
        </el-form-item>

        <el-form-item label="状态">
          <el-select v-model="queryParams.status" clearable placeholder="请选择状态" style="width: 120px;">
            <el-option label="正常" value="1" />
            <el-option label="禁用" value="0" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="success" @click="handleAdd">新增用户</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-table
        v-loading="loading"
        :data="treeData"
        border
        row-key="treeKey"
        default-expand-all
        :tree-props="{ children: 'children' }"
        max-height="calc(100vh - 235px)"
      >
        <el-table-column label="组织 / 岗位 / 人员" min-width="320">
          <template #default="{ row }">
            <div class="tree-name-cell" :class="`tree-level-${row.nodeType}`">
              <el-tag v-if="row.nodeType === 'dept'" type="primary">部门</el-tag>
              <el-tag v-else-if="row.nodeType === 'post'" type="success">岗位</el-tag>
              <el-tag v-else :type="row.isLeader ? 'warning' : 'info'">
                {{ row.isLeader ? '负责人' : '人员' }}
              </el-tag>
              <span class="tree-indent" />
              <span>{{ row.displayName }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="用户名" min-width="140" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'user' ? row.username : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="手机号" min-width="140" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'user' ? row.mobile || '-' : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="邮箱" min-width="180" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'user' ? row.email || '-' : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="角色" min-width="180" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'user' ? row.roleName || '-' : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="120" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.nodeType !== 'user'" type="info">组织节点</el-tag>
            <el-tag v-else :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="320">
          <template #default="{ row }">
            <div v-if="row.nodeType === 'user'" class="action-cell">
              <el-button text type="primary" @click="handleEdit(row)">编辑</el-button>
              <el-button text type="primary" @click="handleChangePassword(row)">修改密码</el-button>
              <el-button text type="warning" @click="handleResetPwd(row)">重置密码</el-button>
              <el-button text type="danger" @click="handleDelete(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <UserForm ref="formRef" @refresh="getList" />
    <UserPasswordDialog ref="passwordDialogRef" @refresh="getList" />
  </div>
</template>

<style scoped>
.tree-name-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tree-indent {
  display: inline-block;
  width: 0;
  height: 20px;
}

.tree-level-dept {
  padding-left: 0;
  font-weight: 600;
}

.tree-level-post {
  padding-left: 24px;
}

.tree-level-post .tree-indent {
  width: 18px;
  border-left: 2px solid #dbe5f1;
}

.tree-level-user {
  padding-left: 48px;
}

.tree-level-user .tree-indent {
  width: 18px;
  border-left: 2px solid #cfd8e3;
}

.action-cell {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: nowrap;
  white-space: nowrap;
}

.action-cell :deep(.el-button) {
  margin-left: 0;
  white-space: nowrap;
}
</style>
