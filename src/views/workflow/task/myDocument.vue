<template>
  <div class="p-2">
    <el-row :gutter="20">
      <el-col :lg="4" :xs="24">
        <el-card shadow="hover">
          <el-input v-model="categoryName" placeholder="请输入流程分类名称" prefix-icon="Search" clearable />
          <el-tree
            ref="categoryTreeRef"
            class="mt-2"
            node-key="id"
            :data="categoryOptions"
            :props="treeProps"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            highlight-current
            default-expand-all
            @node-click="handleNodeClick"
          />
        </el-card>
      </el-col>

      <el-col :lg="20" :xs="24">
        <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
          <div v-show="showSearch" class="mb-[10px]">
            <el-card shadow="hover">
              <el-form ref="queryFormRef" :model="queryParams" :inline="true">
                <el-form-item label="流程编码" prop="flowCode">
                  <el-input v-model="queryParams.flowCode" placeholder="请输入流程编码" clearable @keyup.enter="handleQuery" />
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
              <RightToolbar v-model:show-search="showSearch" @query-table="handleQuery" />
            </el-row>
          </template>

          <el-table v-loading="loading" border :data="processInstanceList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column align="center" type="index" label="序号" width="60" />
            <el-table-column prop="flowName" align="center" label="流程名称" min-width="160" show-overflow-tooltip />
            <el-table-column prop="flowCode" align="center" label="流程编码" min-width="120" show-overflow-tooltip />
            <el-table-column prop="categoryName" align="center" label="流程分类" min-width="120" show-overflow-tooltip />
            <el-table-column label="版本" align="center" width="90">
              <template #default="{ row }">v{{ row.version }}.0</template>
            </el-table-column>
            <el-table-column align="center" label="流程状态" width="100">
              <template #default="{ row }">
                <DictTag :options="wf_business_status" :value="row.flowStatus" />
              </template>
            </el-table-column>
            <el-table-column prop="createTime" align="center" label="启动时间" width="160" />
            <el-table-column label="操作" align="center" width="220" fixed="right">
              <template #default="{ row }">
                <el-button v-if="editableStatus.includes(String(row.flowStatus))" type="primary" size="small" icon="Edit" @click="handleOpen(row, 'update')">编辑</el-button>
                <el-button v-if="editableStatus.includes(String(row.flowStatus))" type="danger" size="small" icon="Delete" @click="handleDelete(row)">删除</el-button>
                <el-button type="primary" size="small" icon="View" @click="handleOpen(row, 'view')">查看</el-button>
                <el-button v-if="row.flowStatus === 'waiting'" type="warning" size="small" icon="Notification" @click="handleCancelProcessApply(String(row.businessId))">
                  撤销
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <Pagination
            v-show="total > 0"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            :total="total"
            @pagination="getList"
          />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { pageByCurrent, deleteByInstanceIds, cancelProcessApply } from '@/api/workflow/instance';
import { categoryTree } from '@/api/workflow/category';
import type { CategoryTreeVO } from '@/api/workflow/category/types';
import type { FlowInstanceQuery, FlowInstanceVO } from '@/api/workflow/instance/types';
import workflowCommon from '@/api/workflow/workflowCommon';
import type { RouterJumpVo } from '@/api/workflow/workflowCommon/types';
import type { FormInstance, TreeInstance } from 'element-plus';

const proxy = getCurrentInstance()!.proxy as any;
const { wf_business_status } = toRefs<any>(proxy?.useDict('wf_business_status'));

const treeProps = { label: 'label', children: 'children' };
const editableStatus = ['draft', 'cancel', 'back'];

const queryFormRef = ref<FormInstance>();
const categoryTreeRef = ref<TreeInstance>();

const loading = ref(false);
const showSearch = ref(true);
const total = ref(0);
const categoryName = ref('');
const categoryOptions = ref<CategoryTreeVO[]>([]);
const processInstanceList = ref<FlowInstanceVO[]>([]);
const instanceIds = ref<Array<string | number>>([]);

const queryParams = ref<FlowInstanceQuery>({
  pageNum: 1,
  pageSize: 10,
  flowCode: undefined,
  category: undefined
});

const filterNode = (value: string, data: any) => {
  if (!value) {
    return true;
  }
  return String(data.label || '').includes(value);
};

watch(
  categoryName,
  (value) => {
    categoryTreeRef.value?.filter(value);
  },
  { flush: 'post' }
);

const getTreeselect = async () => {
  const res = await categoryTree();
  categoryOptions.value = Array.isArray(res.data) ? res.data : [];
};

const handleNodeClick = (data: CategoryTreeVO) => {
  queryParams.value.category = data.id === '0' ? '' : data.id;
  handleQuery();
};

const getList = async () => {
  loading.value = true;
  try {
    const resp = await pageByCurrent(queryParams.value);
    processInstanceList.value = resp.rows;
    total.value = resp.total;
  } finally {
    loading.value = false;
  }
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

const resetQuery = () => {
  queryFormRef.value?.resetFields();
  queryParams.value.category = '';
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  handleQuery();
};

const handleSelectionChange = (selection: FlowInstanceVO[]) => {
  instanceIds.value = selection.map((item) => item.id);
};

const handleDelete = async (row?: FlowInstanceVO) => {
  const targetIds = row ? [row.id] : instanceIds.value;
  await proxy?.$modal.confirm('确认删除当前单据吗？');
  await deleteByInstanceIds(targetIds);
  proxy?.$modal.msgSuccess('删除成功');
  await getList();
};

const handleCancelProcessApply = async (businessId: string) => {
  await proxy?.$modal.confirm('确认撤销当前流程吗？');
  await cancelProcessApply({
    businessId,
    message: '申请人撤销流程'
  });
  proxy?.$modal.msgSuccess('撤销成功');
  await getList();
};

const handleOpen = (row: FlowInstanceVO, type: string) => {
  const routerJumpVo: RouterJumpVo = {
    businessId: String(row.businessId || ''),
    taskId: row.id,
    type,
    formCustom: row.formCustom || '',
    formPath: row.formPath || '',
    tabTitle: `${type === 'approval' ? '审批' : '查看'}-${row.businessCode || row.businessId || row.id}`
  };
  workflowCommon.routerJump(routerJumpVo, proxy);
};

onMounted(async () => {
  await getTreeselect();
  await getList();
});
</script>
