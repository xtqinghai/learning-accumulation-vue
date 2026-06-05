<script setup lang="ts">
// @ts-nocheck
import { computed, onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import PostAPI, { type PostForm, type PostPageQuery, type PostPageVO } from '@/api/system/post';
import { getDeptTree } from '@/api/system/dept';

defineOptions({
  name: 'SysPost',
  inheritAttrs: false
});

type DeptNode = {
  id: number | string;
  parentId: number | string;
  name: string;
  children?: DeptNode[];
};

type TreeNode = {
  treeKey: string;
  nodeType: 'dept' | 'post';
  id?: number;
  deptId?: number;
  parentId?: number;
  level: number;
  isRootDept?: boolean;
  displayName: string;
  postCode?: string;
  postCategory?: string;
  status?: number;
  remark?: string;
  children?: TreeNode[];
};

const loading = ref(false);
const queryFormRef = ref();
const dataFormRef = ref();
const deptTree = ref<DeptNode[]>([]);
const deptFlat = ref<DeptNode[]>([]);
const postList = ref<PostPageVO[]>([]);
const deptMap = computed(() => {
  const map = new Map<number, DeptNode>();
  deptFlat.value.forEach((dept) => {
    map.set(dept.id, dept);
  });
  return map;
});

const queryParams = reactive<PostPageQuery>({
  pageNum: 1,
  pageSize: 500,
  postName: ''
});

const dialog = reactive({
  visible: false,
  title: ''
});

const formData = reactive<PostForm>({
  id: undefined,
  deptId: undefined,
  postCategory: '',
  postCode: '',
  postName: '',
  postSort: 1,
  status: '1',
  remark: ''
});

const rules = reactive({
  deptId: [{ required: true, message: '请选择部门', trigger: 'change' }],
  postCategory: [{ required: true, message: '请输入岗位类别', trigger: 'blur' }],
  postCode: [{ required: true, message: '请输入岗位编码', trigger: 'blur' }],
  postName: [{ required: true, message: '请输入岗位名称', trigger: 'blur' }],
  postSort: [{ required: true, message: '请输入显示顺序', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
});

const flattenDeptTree = (nodes: DeptNode[], bucket: DeptNode[] = []) => {
  nodes.forEach((node) => {
    bucket.push(node);
    if (node.children?.length) {
      flattenDeptTree(node.children, bucket);
    }
  });
  return bucket;
};

const normalizeDeptTree = (nodes: DeptNode[]): DeptNode[] =>
  nodes.map((node) => ({
    ...node,
    id: Number(node.id),
    parentId: Number(node.parentId ?? 0),
    children: normalizeDeptTree(node.children || [])
  }));

const buildDeptNodes = (nodes: DeptNode[], level = 0): TreeNode[] =>
  nodes.map((dept) => ({
    treeKey: `dept-${dept.id}`,
    nodeType: 'dept',
    id: dept.id,
    deptId: dept.id,
    parentId: dept.parentId,
    level,
    isRootDept: level === 0,
    displayName: dept.name,
    children: buildDeptNodes(dept.children || [], level + 1)
  }));

const attachPostsToDeptTree = (nodes: TreeNode[], deptPostMap: Map<number, TreeNode[]>) => {
  nodes.forEach((node) => {
    if (node.nodeType === 'dept' && node.deptId) {
      const posts = deptPostMap.get(node.deptId) || [];
      node.children = [...(node.children || []), ...posts];
      node.children.sort((a, b) => {
        if (a.nodeType !== b.nodeType) {
          return a.nodeType === 'dept' ? -1 : 1;
        }
        return a.displayName.localeCompare(b.displayName, 'zh-CN');
      });
      attachPostsToDeptTree(node.children.filter((item) => item.nodeType === 'dept'), deptPostMap);
    }
  });
};

const filterTree = (nodes: TreeNode[], keyword: string): TreeNode[] => {
  if (!keyword) {
    return nodes;
  }
  const normalizedKeyword = keyword.trim().toLowerCase();
  return nodes
    .map((node) => {
      const children = filterTree(node.children || [], keyword);
      const matchedSelf =
        node.displayName.toLowerCase().includes(normalizedKeyword) ||
        (node.postCode || '').toLowerCase().includes(normalizedKeyword) ||
        (node.postCategory || '').toLowerCase().includes(normalizedKeyword);
      if (matchedSelf || children.length) {
        return {
          ...node,
          children
        };
      }
      return null;
    })
    .filter((item): item is TreeNode => Boolean(item));
};

const treeData = computed<TreeNode[]>(() => {
  const deptNodes = buildDeptNodes(deptTree.value);
  const deptPostMap = new Map<number, TreeNode[]>();

  postList.value.forEach((post) => {
    if (!post.deptId) {
      return;
    }
    const deptId = Number(post.deptId);
    const matchedDept = deptMap.value.get(deptId);
    if (!matchedDept) {
      return;
    }
    const level = getDeptLevel(deptId) + 1;
    const posts = deptPostMap.get(deptId) || [];
    posts.push({
      treeKey: `post-${Number(post.id)}`,
      nodeType: 'post',
      id: Number(post.id),
      deptId,
      parentId: deptId,
      level,
      displayName: String(post.postName || '未命名岗位'),
      postCode: post.postCode || '',
      postCategory: post.postCategory || '',
      status: Number(post.status),
      remark: post.remark || '',
      children: []
    });
    deptPostMap.set(deptId, posts);
  });

  attachPostsToDeptTree(deptNodes, deptPostMap);
  return filterTree(deptNodes, queryParams.postName || '');
});

const getDeptLevel = (deptId: number) => {
  let level = 0;
  let current = deptMap.value.get(deptId);
  while (current?.parentId && current.parentId !== 0) {
    level += 1;
    current = deptMap.value.get(current.parentId);
  }
  return level;
};

const loadDeptTree = async () => {
  const data = normalizeDeptTree(await getDeptTree());
  deptTree.value = data;
  deptFlat.value = flattenDeptTree(data, []);
};

const loadPosts = async () => {
  loading.value = true;
  try {
    const data = await PostAPI.getPage({
      pageNum: 1,
      pageSize: 500
    });
    postList.value = data.records || [];
  } finally {
    loading.value = false;
  }
};

const handleQuery = async () => {
  queryParams.pageNum = 1;
  await loadPosts();
};

const handleResetQuery = async () => {
  queryFormRef.value?.resetFields();
  queryParams.postName = '';
  queryParams.pageNum = 1;
  await loadPosts();
};

const resetFormData = () => {
  Object.assign(formData, {
    id: undefined,
    deptId: undefined,
    postCategory: '',
    postCode: '',
    postName: '',
    postSort: 1,
    status: '1',
    remark: ''
  });
};

const handleOpenDialog = async (id?: number, deptId?: number) => {
  dialog.visible = true;
  await loadDeptTree();
  if (id) {
    dialog.title = '修改岗位';
    const data = await PostAPI.getFormData(id);
    Object.assign(formData, data, {
      status: String(data.status ?? '1')
    });
    return;
  }
  dialog.title = '新增岗位';
  resetFormData();
  if (deptId) {
    formData.deptId = deptId;
  }
};

const handleCloseDialog = () => {
  dialog.visible = false;
  resetFormData();
  dataFormRef.value?.resetFields();
  dataFormRef.value?.clearValidate();
};

const handleSubmit = () => {
  dataFormRef.value?.validate(async (valid: boolean) => {
    if (!valid) {
      return;
    }
    loading.value = true;
    try {
      const payload = {
        ...formData,
        status: String(formData.status ?? '1')
      };
      if (payload.id) {
        await PostAPI.update(String(payload.id), payload);
        ElMessage.success('修改成功');
      } else {
        await PostAPI.create(payload);
        ElMessage.success('新增成功');
      }
      handleCloseDialog();
      await loadPosts();
    } finally {
      loading.value = false;
    }
  });
};

const handleDelete = (id?: number) => {
  if (!id) {
    return;
  }
  ElMessageBox.confirm('确认删除当前岗位吗？', '提示', {
    type: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(async () => {
    loading.value = true;
    try {
      await PostAPI.deleteByIds(String(id));
      ElMessage.success('删除成功');
      await loadPosts();
    } finally {
      loading.value = false;
    }
  });
};

onMounted(async () => {
  await loadDeptTree();
  await loadPosts();
});
</script>

<template>
  <div class="page-container">
    <el-card class="mb-2" style="margin-bottom: 6px; min-height: 70px;">
      <el-form ref="queryFormRef" :inline="true" :model="queryParams">
        <el-form-item label="岗位名称" prop="postName">
          <el-input
            v-model="queryParams.postName"
            placeholder="请输入岗位名称"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleResetQuery">重置</el-button>
          <el-button v-hasPerm="['system:post:add']" type="success" @click="handleOpenDialog()">新增岗位</el-button>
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
        <el-table-column label="部门/岗位" min-width="320">
          <template #default="{ row }">
            <div
              class="tree-name-cell"
              :class="[
                `tree-level-${row.nodeType}`,
                row.nodeType === 'dept' && row.isRootDept ? 'tree-level-company' : '',
                `tree-depth-${Math.min(row.level, 3)}`
              ]"
            >
              <el-tag v-if="row.nodeType === 'dept' && row.isRootDept" type="danger">公司</el-tag>
              <el-tag v-else-if="row.nodeType === 'dept'" type="primary">部门</el-tag>
              <el-tag v-else type="success">岗位</el-tag>
              <span class="tree-indent" />
              <span>{{ row.displayName }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="岗位编码" min-width="180" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'post' ? row.postCode || '-' : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="岗位类别" min-width="180" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'post' ? row.postCategory || '-' : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="120" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.nodeType === 'dept'" type="info">组织节点</el-tag>
            <el-tag v-else :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="备注" min-width="180" align="center">
          <template #default="{ row }">
            <span>{{ row.nodeType === 'post' ? row.remark || '-' : '-' }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="240" fixed="right">
          <template #default="{ row }">
            <template v-if="row.nodeType === 'post'">
              <el-button text type="primary" @click="handleOpenDialog(row.id)">编辑</el-button>
              <el-button text type="danger" @click="handleDelete(row.id)">删除</el-button>
            </template>
            <template v-else>
              <el-button text type="success" @click="handleOpenDialog(undefined, row.id)">在此部门新增岗位</el-button>
            </template>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialog.visible"
      :title="dialog.title"
      width="520px"
      @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="所属部门" prop="deptId">
          <el-tree-select
            v-model="formData.deptId"
            :data="deptTree"
            check-strictly
            placeholder="请选择部门"
            :props="{ label: 'name', children: 'children', value: 'id' }"
          />
        </el-form-item>

        <el-form-item label="岗位类别" prop="postCategory">
          <el-input v-model="formData.postCategory" placeholder="请输入岗位类别" />
        </el-form-item>

        <el-form-item label="岗位编码" prop="postCode">
          <el-input v-model="formData.postCode" placeholder="请输入岗位编码" />
        </el-form-item>

        <el-form-item label="岗位名称" prop="postName">
          <el-input v-model="formData.postName" placeholder="请输入岗位名称" />
        </el-form-item>

        <el-form-item label="显示顺序" prop="postSort">
          <el-input-number v-model="formData.postSort" :min="1" controls-position="right" style="width: 100%;" />
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio value="1">正常</el-radio>
            <el-radio value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input v-model="formData.remark" type="textarea" :rows="3" placeholder="请输入备注" />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleSubmit">确定</el-button>
          <el-button @click="handleCloseDialog">取消</el-button>
        </div>
      </template>
    </el-dialog>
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

.tree-level-company {
  font-size: 15px;
}

.tree-depth-1 {
  padding-left: 24px;
}

.tree-depth-1 .tree-indent {
  width: 18px;
  border-left: 2px solid #d7e3f7;
}

.tree-depth-2 {
  padding-left: 48px;
}

.tree-depth-2 .tree-indent {
  width: 18px;
  border-left: 2px solid #cfd8e3;
}

.tree-depth-3 {
  padding-left: 72px;
}

.tree-depth-3 .tree-indent {
  width: 18px;
  border-left: 2px solid #bbf7d0;
}

.tree-level-post {
  font-weight: 500;
}

.tree-level-post .tree-indent {
  border-left-style: solid;
}
</style>
