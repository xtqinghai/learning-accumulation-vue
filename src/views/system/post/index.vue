<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="岗位名称" prop="postName">
          <el-input
            v-model="queryParams.postName"
            placeholder="岗位名称"
            clearable
            @keyup.enter="handleQuery()"
          />
        </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>
          <el-button v-hasPerm="['system:post:add']" type="success" icon="plus" @click="handleOpenDialog()" >新增</el-button>
          <el-button v-hasPerm="['system:post:delete']" type="danger" :disabled="removeIds.length === 0" icon="delete" @click="handleDelete()" >删除</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table
        ref="dataTableRef"
        v-loading="loading"
        :data="pageData"
        highlight-current-row
        border
        max-height="calc(100vh - 235px)"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
<!--        <el-table-column
          key="id"
          label="岗位ID"
          prop="id"
          min-width="150"
          align="center"
        />-->
        <el-table-column
          key="deptName"
          label="部门"
          prop="deptName"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="postCategory"
          label="岗位类别编码"
          prop="postCategory"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="postCode"
          label="岗位编码"
          prop="postCode"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="postName"
          label="岗位名称"
          prop="postName"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="postSort"
          label="显示顺序"
          prop="postSort"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="status"
          label="状态"
          prop="status"
          min-width="150"
          align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '正常' : '禁用' }}
          </el-tag>
        </template>
        </el-table-column>
<!--        <el-table-column
          key="createDept"
          label="创建部门"
          prop="createDept"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="createBy"
          label="创建者"
          prop="createBy"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="createTime"
          label="创建时间"
          prop="createTime"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="updateBy"
          label="更新者"
          prop="updateBy"
          min-width="150"
          align="center"
        />
        <el-table-column
          key="updateTime"
          label="更新时间"
          prop="updateTime"
          min-width="150"
          align="center"
        />-->
        <el-table-column
          key="remark"
          label="备注"
          prop="remark"
          min-width="150"
          align="center"
        />
        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button
              type="primary"
              size="small"
              link
              icon="edit"
              @click="handleOpenDialog(scope.row.id)"
            >
              编辑
            </el-button>
            <el-button
              type="danger"
              size="small"
              link
              icon="delete"
              @click="handleDelete(scope.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        :size="queryParams.pageSize"
        :disabled="disabled"
        :background="background"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="(val)=>{queryParams.pageSize=val;handleQuery();}"
        @current-change="(val)=>{queryParams.pageNum=val;handleQuery();}"
      />
    </el-card>

    <!-- 岗位信息表单弹窗 -->
    <el-dialog
      v-model="dialog.visible"
      :title="dialog.title"
      width="500px"
      @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
<!--        <el-form-item label="岗位ID" prop="id">
          <el-input
            v-model="formData.id"
            placeholder="岗位ID"
          />
        </el-form-item>-->

        <el-form-item label="部门" prop="deptId">
<!--          <el-input
            v-model="formData.deptId"
            placeholder="部门"
          />-->
          <el-tree-select
            v-model="formData.deptId"
            :data="deptTree"
            check-strictly
            placeholder="请选择上级机构"
            :props="{ label: 'name', children: 'children', value: 'id' }"
          />
        </el-form-item>
        <el-form-item label="岗位类别编码" prop="postCategory">
          <el-input
            v-model="formData.postCategory"
            placeholder="岗位类别编码"
          />
        </el-form-item>
        <el-form-item label="岗位编码" prop="postCode">
          <el-input
            v-model="formData.postCode"
            placeholder="岗位编码"
          />
        </el-form-item>
        <el-form-item label="岗位名称" prop="postName">
          <el-input
            v-model="formData.postName"
            placeholder="岗位名称"
          />
        </el-form-item>

        <el-form-item label="显示顺序" prop="postSort">
          <el-input
            v-model="formData.postSort"
            placeholder="显示顺序"
          />
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :value="1">正常</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>

<!--        <el-form-item label="创建部门" prop="createDept">
          <el-input
            v-model="formData.createDept"
            placeholder="创建部门"
          />
        </el-form-item>

        <el-form-item label="创建者" prop="createBy">
          <el-input
            v-model="formData.createBy"
            placeholder="创建者"
          />
        </el-form-item>

        <el-form-item label="创建时间" prop="createTime">
          <el-date-picker
            v-model="formData.createTime"
            type="datetime"
            placeholder="创建时间"
            value-format="YYYY-MM-DD HH:mm:ss"
          />
        </el-form-item>

        <el-form-item label="更新者" prop="updateBy">
          <el-input
            v-model="formData.updateBy"
            placeholder="更新者"
          />
        </el-form-item>

        <el-form-item label="更新时间" prop="updateTime">
          <el-date-picker
            v-model="formData.updateTime"
            type="datetime"
            placeholder="更新时间"
            value-format="YYYY-MM-DD HH:mm:ss"
          />
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="formData.remark"
            placeholder="备注"
          />
        </el-form-item>
-->
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleSubmit()">确定</el-button>
          <el-button @click="handleCloseDialog()">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive,onMounted } from 'vue';
import Dict from '@/components/dict/DictSelect.vue';
import DictLabel from '@/components/dict/DictLabel.vue';
import PostAPI, { PostPageVO, PostForm, PostPageQuery } from "@/api/sys/post";
import { ElTreeSelect } from 'element-plus'
import { getDeptTree } from '@/api/sys/dept.ts'

defineOptions({
  name: "SysPost",
  inheritAttrs: false,
});

const queryFormRef = ref();
const dataFormRef = ref();
const deptTree = ref([]);

const loading = ref(false);
const removeIds = ref<number[]>([]);
const total = ref(0);

const queryParams = reactive<PostPageQuery>({
  pageNum: 1,
  pageSize: 10,
});

// 岗位信息表格数据
const pageData = ref<PostPageVO[]>([]);

// 弹窗
const dialog = reactive({
  title: "",
  visible: false,
});

// 岗位信息表单数据
const formData = reactive<PostForm>({});

// 岗位信息表单校验规则
const rules = reactive({
  deptId: [{ required: true, message: "请输入部门id", trigger: "blur" }],
  postCode: [{ required: true, message: "请输入岗位编码", trigger: "blur" }],
  postName: [{ required: true, message: "请输入岗位名称", trigger: "blur" }],
  postSort: [{ required: true, message: "请输入显示顺序", trigger: "blur" }],
  status: [{ required: true, message: "请输入状态（0正常 1停用）", trigger: "blur" }],
});

/** 查询岗位信息 */
function handleQuery() {
  loading.value = true;
  PostAPI.getPage(queryParams)
    .then((data) => {
      pageData.value = data.records;
      total.value = data.total;
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 重置岗位信息查询 */
function handleResetQuery() {
  queryFormRef.value!.resetFields();
  queryParams.pageNum = 1;
  handleQuery();
}

/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection: any) {
  removeIds.value = selection.map((item: any) => item.id);
}

/** 打开岗位信息弹窗 */
async function handleOpenDialog(id?: number) {
  dialog.visible = true;
  const treeData =  await getDeptTree();
  deptTree.value = [{ id: 0, name: "顶级机构", children: treeData }];
  if (id) {
    dialog.title = "修改岗位信息";
    PostAPI.getFormData(id).then((data) => {
      Object.assign(formData, data);
    });
  } else {
    dialog.title = "新增岗位信息";
  }
}

/** 提交岗位信息表单 */
function handleSubmit() {
  dataFormRef.value.validate((valid: any) => {
    if (valid) {
      loading.value = true;
      const id = formData.id;
      if (id) {
        PostAPI.update(id, formData)
          .then(() => {
            ElMessage.success("修改成功");
            handleCloseDialog();
            handleResetQuery();
          })
          .finally(() => (loading.value = false));
      } else {
        PostAPI.create(formData)
          .then(() => {
            ElMessage.success("新增成功");
            handleCloseDialog();
            handleResetQuery();
          })
          .finally(() => (loading.value = false));
      }
    }
  });
}

/** 关闭岗位信息弹窗 */
function handleCloseDialog() {
  dialog.visible = false;
  dataFormRef.value.resetFields();
  dataFormRef.value.clearValidate();
  formData.id = undefined;
}

/** 删除岗位信息 */
function handleDelete(id?: number) {
  const ids = [id || removeIds.value].join(",");
  if (!ids) {
    ElMessage.warning("请勾选删除项");
    return;
  }

  ElMessageBox.confirm("确认删除已选中的数据项?", "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(
    () => {
      loading.value = true;
      PostAPI.deleteByIds(ids)
        .then(() => {
          ElMessage.success("删除成功");
          handleResetQuery();
        })
        .finally(() => (loading.value = false));
    },
    () => {
      ElMessage.info("已取消删除");
    }
  );
}

onMounted(() => {
  handleQuery();
});
</script>
