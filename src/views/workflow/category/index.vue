<template>
  <div class="p-2">
    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div v-show="showSearch" class="mb-[10px]">
        <el-card shadow="hover">
          <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="分类名称" prop="categoryName">
              <el-input v-model="queryParams.categoryName" placeholder="请输入分类名称" clearable @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
              <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </div>
    </transition>

    <el-card shadow="hover">
      <template #header>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" plain icon="Plus" @click="handleAdd()">新增</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="info" plain icon="Sort" @click="handleToggleExpandAll">展开/折叠</el-button>
          </el-col>
          <RightToolbar v-model:show-search="showSearch" @query-table="getList" />
        </el-row>
      </template>

      <el-table
        ref="categoryTableRef"
        v-loading="loading"
        :data="categoryList"
        row-key="categoryId"
        border
        :default-expand-all="isExpandAll"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      >
        <el-table-column label="分类名称" prop="categoryName" min-width="220" />
        <el-table-column label="排序" align="center" prop="orderNum"  />
        <el-table-column label="创建时间" align="center" prop="createTime"  />
        <el-table-column label="操作" align="center" width="280" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" icon="Edit" @click="handleUpdate(row)">编辑</el-button>
            <el-button link type="primary" icon="Plus" @click="handleAdd(row)">新增</el-button>
            <el-button link type="danger" icon="Delete" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialog.visible" :title="dialog.title" width="520px" append-to-body :close-on-click-modal="false">
      <el-form ref="categoryFormRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="上级分类" prop="parentId">
          <el-tree-select
            v-model="form.parentId"
            :data="categoryOptions"
            :props="{ value: 'categoryId', label: 'categoryName', children: 'children' }"
            value-key="categoryId"
            placeholder="请选择上级分类"
            check-strictly
            class="w-full"
          />
        </el-form-item>
        <el-form-item label="分类名称" prop="categoryName">
          <el-input v-model="form.categoryName" maxlength="30" show-word-limit placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item label="排序" prop="orderNum">
          <el-input-number v-model="form.orderNum" :min="0" controls-position="right" class="w-full" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :loading="buttonLoading" type="primary" @click="submitForm">确定</el-button>
        <el-button @click="cancel">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { listCategory, getCategory, delCategory, addCategory, updateCategory } from '@/api/workflow/category';
import type { CategoryVO, CategoryQuery, CategoryForm } from '@/api/workflow/category/types';
import { handleTree } from '@/utils/ruoyi';
import type { FormInstance, TableInstance } from 'element-plus';

defineOptions({ name: 'WorkflowCategory' });

type CategoryOption = {
  categoryId: string | number;
  categoryName: string;
  children?: CategoryOption[];
};

const proxy = getCurrentInstance()!.proxy as any;

const categoryList = ref<CategoryVO[]>([]);
const categoryOptions = ref<CategoryOption[]>([]);
const buttonLoading = ref(false);
const loading = ref(false);
const showSearch = ref(true);
const isExpandAll = ref(true);

const queryFormRef = ref<FormInstance>();
const categoryFormRef = ref<FormInstance>();
const categoryTableRef = ref<TableInstance>();

const dialog = reactive<DialogOption>({
  visible: false,
  title: ''
});

const initFormData: CategoryForm = {
  categoryId: undefined,
  categoryName: '',
  parentId: undefined,
  orderNum: 0
};

const data = reactive<PageData<CategoryForm, CategoryQuery>>({
  form: { ...initFormData },
  queryParams: {
    categoryName: undefined
  },
  rules: {
    parentId: [{ required: true, message: '请选择上级分类', trigger: 'change' }],
    categoryName: [{ required: true, message: '请输入分类名称', trigger: 'blur' }]
  }
});

const { queryParams, form, rules } = toRefs(data);

const getList = async () => {
  loading.value = true;
  try {
    const res = await listCategory(queryParams.value);
    categoryList.value = handleTree<CategoryVO>(res || [], 'categoryId', 'parentId');
  } finally {
    loading.value = false;
  }
};

const getTreeselect = async () => {
  const res = await listCategory();
  categoryOptions.value = [
    {
      categoryId: 0,
      categoryName: '顶级分类',
      children: handleTree<CategoryOption>(res || [], 'categoryId', 'parentId')
    }
  ];
};

const reset = () => {
  form.value = { ...initFormData };
  categoryFormRef.value?.resetFields();
};

const cancel = () => {
  dialog.visible = false;
  reset();
};

const handleQuery = () => {
  getList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  handleQuery();
};

const handleAdd = async (row?: CategoryVO) => {
  reset();
  await getTreeselect();
  form.value.parentId = row?.categoryId ?? 0;
  dialog.visible = true;
  dialog.title = '新增流程分类';
};

const handleUpdate = async (row: CategoryVO) => {
  reset();
  await getTreeselect();
  const res = await getCategory(row.categoryId);
  Object.assign(form.value, res || {});
  dialog.visible = true;
  dialog.title = '编辑流程分类';
};

const submitForm = async () => {
  if (!categoryFormRef.value) {
    return;
  }
  await categoryFormRef.value.validate(async (valid: boolean) => {
    if (!valid) {
      return;
    }
    buttonLoading.value = true;
    try {
      if (form.value.categoryId) {
        await updateCategory(form.value);
      } else {
        await addCategory(form.value);
      }
      proxy?.$modal.msgSuccess('操作成功');
      dialog.visible = false;
      await getList();
    } finally {
      buttonLoading.value = false;
    }
  });
};

const handleDelete = async (row: CategoryVO) => {
  await proxy?.$modal.confirm(`确认删除流程分类“${row.categoryName}”吗？`);
  await delCategory(row.categoryId);
  proxy?.$modal.msgSuccess('删除成功');
  await getList();
};

const handleToggleExpandAll = () => {
  isExpandAll.value = !isExpandAll.value;
  toggleExpandAll(categoryList.value, isExpandAll.value);
};

const toggleExpandAll = (dataList: CategoryVO[], status: boolean) => {
  dataList.forEach((item) => {
    categoryTableRef.value?.toggleRowExpansion(item, status);
    if (item.children?.length) {
      toggleExpandAll(item.children, status);
    }
  });
};

onMounted(() => {
  getList();
});
</script>
