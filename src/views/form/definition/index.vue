<template>
  <div class="app-container">
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="mini"
      :inline="true"
      label-width="100px"
    >
      <el-form-item label="表单编码" prop="formCode">
        <el-input
          v-model="queryParams.formCode"
          placeholder="请输入表单编码"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="表单名称" prop="formName">
        <el-input
          v-model="queryParams.formName"
          placeholder="请输入表单名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="表单版本" prop="version">
        <el-input
          v-model="queryParams.version"
          placeholder="请输入表单版本"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">
          搜索
        </el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['form:definition:add']"
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >
          新增
        </el-button>
      </el-col>
      <right-toolbar v-model:show-search="showSearch" @query-table="getList"></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="definitionList"
      @selection-change="handleSelectionChange"
      @sort-change="handleSortChange"
    >
      <el-table-column type="selection" width="55" align="center" fixed />
      <el-table-column key="id" label="序号" width="50" align="center" prop="id">
        <template #default="scope">
          {{ scope.$index + 1 }}
        </template>
      </el-table-column>
      <el-table-column
        label="表单编码"
        align="center"
        prop="formCode"
        sortable="custom"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="表单名称"
        align="center"
        prop="formName"
        sortable="custom"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="表单版本"
        align="center"
        prop="version"
        sortable="custom"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <el-tag>{{ scope.row.version }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="是否发布"
        align="center"
        prop="isPublish"
        sortable="custom"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <dict-tag :options="dict.type.is_publish" :value="scope.row.isPublish" />
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        sortable="custom"
        :sort-orders="['descending', 'ascending']"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        fixed="right"
        width="230"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            v-if="scope.row.formType === 0"
            v-hasPermi="['form:design:queryDesign']"
            size="mini"
            type="text"
            @click="handleDesign(scope.row)"
          >
            表单设计
          </el-button>
          <el-button
            v-if="scope.row.isPublish === 0"
            v-hasPermi="['form:definition:publish']"
            size="mini"
            type="text"
            @click="handlePublish(scope.row.id)"
          >
            发布
          </el-button>
          <el-button
            v-if="scope.row.isPublish === 1"
            v-hasPermi="['form:definition:upPublish']"
            size="mini"
            type="text"
            @click="handleUpPublish(scope.row.id)"
          >
            取消发布
          </el-button>
          <el-button
            v-hasPermi="['form:definition:upPublish']"
            size="mini"
            type="text"
            @click="handleCopyDef(scope.row.id)"
          >
            复制表单
          </el-button>
          <el-button
            v-if="scope.row.isPublish === 0"
            v-hasPermi="['form:definition:edit']"
            size="mini"
            type="text"
            @click="handleUpdate(scope.row.id)"
          >
            修改
          </el-button>
          <el-button
            v-if="scope.row.isPublish === 0"
            v-hasPermi="['form:definition:remove']"
            size="mini"
            type="text"
            @click="handleDelete(scope.row)"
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
      @size-change="(val)=>{queryParams.pageSize=val;getList();}"
      @current-change="(val)=>{queryParams.pageNum=val;getList();}"
    />
    <flowDialog ref="dialog" @refresh="getList"></flowDialog>
    <formDialog
      v-if="showFormDialog"
      v-model:visible="showFormDialog"
      :type="'2'"
      :form-name="formName"
      :form-id="formId"
    ></formDialog>
  </div>
</template>

<script lang="ts">
import FlowDefinitionAPI from "@/api/flow/definition";
import flowDialog from "./dialog";
import formDialog from "./formDialog";

export default {
  name: "FormDefinition",
  dicts: ["is_publish", "activity_status"],
  components: {
    flowDialog,
    formDialog,
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      imgUrl: "",
      flowChart: false,
      // 唯一标识符
      uniqueId: "",
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 表单定义表格数据
      definitionList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        formCode: null,
        formName: null,
        version: null,
      },
      formName: "",
      formId: "",
      showFormDialog: false,
    };
  },
  created() {
    this.getList();
  },
  activated() {
    const time = this.$route.query.t;
    if (time != null && time != this.uniqueId) {
      this.uniqueId = time;
      this.queryParams.pageNum = Number(this.$route.query.pageNum);
      this.getList();
    }
  },
  methods: {
    /** 查询表单定义列表 */
    getList() {
      this.loading = true;
      FlowDefinitionAPI.listDefinition(this.queryParams).then((response) => {
        this.definitionList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.$refs.dialog.show();
    },
    /** 表单设计按钮操作 */
    handleDesign(row) {
      if (row.isPublish === 1) {
        this.formName = row.formName;
        this.formId = row.id;
        this.showFormDialog = true;
      } else {
        const params = { pageNum: this.queryParams.pageNum };
        this.$tab.openPage("表单设计", "/form/form-design/index/" + row.id, params);
      }
    },
    /** 发布按钮操作 */
    handlePublish(id) {
      this.$modal
        .confirm('是否确认发布表单定义编号为"' + id + '"的数据项？')
        .then(function () {
          return FlowDefinitionAPI.publish(id);
        })
        .then(() => {
          this.getList();
          ElMessage.success("发布成功");
        })
        .catch(() => {});
    },
    /** 取消发布按钮操作 */
    handleUpPublish(id) {
      this.$modal
        .confirm('是否确认取消发布表单定义编号为"' + id + '"的数据项？')
        .then(function () {
          return FlowDefinitionAPI.unPublish(id);
        })
        .then(() => {
          this.getList();
          ElMessage.success("取消成功");
        })
        .catch(() => {});
    },
    /** 修改按钮操作 */
    handleUpdate(id) {
      this.$refs.dialog.show(id);
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除表单定义编号为"' + ids + '"的数据项？')
        .then(function () {
          return FlowDefinitionAPI.delDefinition(ids);
        })
        .then(() => {
          this.getList();
          ElMessage.success("删除成功");
        })
        .catch(() => {});
    },
    /** 复制表单按钮操作 */
    handleCopyDef(id) {
      this.$modal
        .confirm('是否确认复制表单定义编号为"' + id + '"的数据项？')
        .then(function () {
          return FlowDefinitionAPI.copyDef(id);
        })
        .then(() => {
          this.getList();
          ElMessage.success("复制成功");
        })
        .catch(() => {});
    },
    /** 排序触发事件 */
    handleSortChange(column) {
      this.queryParams.orderByColumn = column.prop;
      this.queryParams.isAsc = column.order;
      this.getList();
    },
  },
};
</script>
