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
      <el-form-item label="流程编码" prop="flowCode">
        <el-input
          v-model="queryParams.flowCode"
          placeholder="请输入流程编码"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="流程名称" prop="flowName">
        <el-input
          v-model="queryParams.flowName"
          placeholder="请输入流程名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="流程类别" prop="category">
        <el-input
          v-model="queryParams.category"
          placeholder="请输入流程类别"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="流程版本" prop="version">
        <el-input
          v-model="queryParams.version"
          placeholder="请输入流程版本"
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
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd1">
          新增①
        </el-button>
        <!--        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd2">
          新增②
        </el-button>-->
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleImport">
          导入流程定义
        </el-button>
      </el-col>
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
        label="流程编码"
        align="center"
        prop="flowCode"
        width="150"
        sortable="custom"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="流程名称"
        align="center"
        prop="flowName"
        sortable="custom"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="流程版本"
        align="center"
        prop="version"
        width="100"
        sortable="custom"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <el-tag>{{ scope.row.version }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="设计器模型"
        align="center"
        prop="modelValue"
        sortable="custom"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <el-tag v-if="scope.row.modelValue === 'CLASSICS'">经典模型</el-tag>
          <el-tag v-else-if="scope.row.modelValue === 'MIMIC'">仿钉钉模型</el-tag>
          <span v-else>{{ scope.row.modelValue }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="流程类别"
        align="center"
        prop="category"
        sortable="custom"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="是否发布"
        align="center"
        prop="isPublish"
        width="140"
        sortable="custom"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <DictLabel v-model="scope.row.isPublish" code="YES_NO" />
        </template>
      </el-table-column>
      <el-table-column
        label="激活状态"
        align="center"
        prop="activityStatus"
        width="140"
        sortable="custom"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <DictLabel v-model="scope.row.activityStatus" code="YES_NO" />
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        width="160"
        sortable="custom"
        :sort-orders="['descending', 'ascending']"
        :show-overflow-tooltip="true"
      >
        <!--        <template #default="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>-->
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        width="200"
        fixed="right"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <!--          <el-button
            v-if="scope.row.isPublish === 0"
            size="mini"
            type="text"
            @click="handleUpdate(scope.row.id)"
          >
            修改
          </el-button>-->
          <el-button size="mini" type="text" @click="handleDesign(scope.row.id)">
            流程设计①
          </el-button>
          <!--          <el-button size="mini" type="text" @click="handleDesign(scope.row.id, true)">
            流程设计②
          </el-button>-->
          <el-button
            v-if="scope.row.isPublish === 0"
            size="mini"
            type="text"
            @click="handlePublish(scope.row.id)"
          >
            发布
          </el-button>
          <el-button
            v-if="scope.row.isPublish === 1"
            size="mini"
            type="text"
            @click="handleUpPublish(scope.row.id)"
          >
            取消发布
          </el-button>
          <el-button
            v-if="scope.row.activityStatus === 0"
            size="mini"
            type="text"
            @click="toActive(scope.row.id)"
          >
            激活
          </el-button>
          <el-button
            v-if="scope.row.activityStatus === 1"
            size="mini"
            type="text"
            @click="toUnActive(scope.row.id)"
          >
            挂起
          </el-button>
          <el-button size="mini" type="text" @click="handleCopyDef(scope.row.id)">
            复制流程
          </el-button>
          <el-button size="mini" type="text" @click="handleExport(scope.row)">导出流程</el-button>
          <el-button
            v-if="scope.row.isPublish === 0"
            size="mini"
            type="text"
            @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      :total="total"
      @pagination="getList"
    />

    <Dialog ref="dialog" @refresh="getList"></Dialog>

    <!-- 用户导入对话框 -->
    <el-dialog v-model="upload.open" :title="upload.title" width="400px" append-to-body>
      <el-upload
        ref="upload"
        multiple
        :limit="20"
        accept=".json"
        :headers="upload.headers"
        :action="upload.url"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">
          将文件拖到此处，或
          <em>点击上传</em>
        </div>
        <template #tip>
          <div class="el-upload__tip text-center">
            <span>仅允许导入json格式文件。</span>
          </div>
        </template>
      </el-upload>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitFileForm">确 定</el-button>
          <el-button @click="upload.open = false">取 消</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog v-model:visible="flowChart" title="流程图" width="80%">
      <img :src="imgUrl" width="100%" style="margin: 0 auto" />
    </el-dialog>
  </div>
</template>

<script lang="ts">
import flowDialog from "@/views/flow/definition/dialog.vue";
import FlowDefinitionAPI from "@/api/flow/definition.js";
import { useUserStore } from '@/store/user';
// import { useTagsViewStore } from "@/store/index.js";
import router from "@/router/index.js";
// import NoticeAPI from "@/api/system/notice-api.js";
// import UserAPI from "@/api/system/user-api.js";

export default {
  components: {
    // eslint-disable-next-line vue/no-unused-components
    flowDialog,
  },
  dicts: ["is_publish", "activity_status"],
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
      // 流程定义表格数据
      definitionList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        flowCode: null,
        flowName: null,
        version: null,
      },
      // 用户导入参数
      upload: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: "",
        // 是否禁用上传
        isUploading: false,
        // 设置上传的请求头部
        headers: { Authorization: "Bearer " + useUserStore().token },
        // 上传的地址
        url: "/dev-api/flow/definition/importDefinition",
      },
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
    /*active,*/
    /** 查询流程定义列表 */
    getList() {
      this.loading = true;
      FlowDefinitionAPI.listDefinition(this.queryParams).then((response) => {
        console.log("response");
        console.log(response);
        this.definitionList = response.list;
        this.total = response.total;
        this.loading = false;
      });
    },
    refresh() {
      this.getList();
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.$refs.queryForm.resetFields();
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },

    /** 新增按钮操作 */
    handleAdd1() {
      const params = { pageNum: this.queryParams.pageNum };
      // this.$tab.openPage("流程设计", "/flow/flow-design/index", params);
      //const route = useRoute();
      //const tagsViewStore = useTagsViewStore();
      // 跳转详情
      router.push({
        path: "/flow/warmFlow",
        query: params,
      });
      // 更改标题
      //tagsViewStore.updateTagName(route.fullPath, `详情页缓存(id=${id})`);
    },

    /** 新增按钮操作 */
    handleAdd2() {
      this.$refs.dialog.show();
    },

    /** 修改按钮操作 */
    handleUpdate(id) {
      this.$refs.dialog.show(id, false);
    },

    /** 流程设计按钮操作 */
    handleDesign(id, onlyDesignShow) {
      const params = { pageNum: this.queryParams.pageNum, onlyDesignShow, id };
      // 改成后端放行的路径前缀，和后端统一
      router.push({
        // path: "/warm-flow/" + id,
        path: "/flow/warmFlow",
        query: params,
      });
    },

    /** 发布按钮操作 */
    handlePublish(id) {
      ElMessageBox.confirm('是否确认发布流程定义编号为"' + id + '"的数据项？', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(
        () => {
          FlowDefinitionAPI.publish(id).then(() => {
            this.getList();
            ElMessage.success("发布成功");
          });
        },
        () => {
          ElMessage.info("操作取消成功");
        }
      );
    },

    /** 取消发布按钮操作 */
    handleUpPublish(id) {
      ElMessageBox.confirm('是否确认取消发布流程定义编号为"' + id + '"的数据项？', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(
        () => {
          FlowDefinitionAPI.unPublish(id).then(() => {
            this.getList();
            ElMessage.success("取消发布成功");
          });
        },
        () => {
          ElMessage.info("操作取消成功");
        }
      );
    },

    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      ElMessageBox.confirm('是否确认删除流程定义编号为"' + ids + '"的数据项？', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(
        () => {
          FlowDefinitionAPI.delDefinition(ids).then(() => {
            this.getList();
            ElMessage.success("删除成功");
          });
        },
        () => {
          ElMessage.info("操作取消成功");
        }
      );
    },

    /** 复制流程按钮操作 */
    handleCopyDef(id) {
      ElMessageBox.confirm('是否确认复制流程定义编号为"' + id + '"的数据项？', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(
        () => {
          FlowDefinitionAPI.copyDef(id).then(() => {
            this.getList();
            ElMessage.success("复制成功");
          });
        },
        () => {
          ElMessage.info("操作取消成功");
        }
      );
    },

    /** 导入按钮操作 */
    handleImport() {
      this.upload.title = "用户导入";
      this.upload.open = true;
    },

    handleExport(row) {
      FlowDefinitionAPI.export(row.id).then((response) => {
        const fileData = response.data;
        const fileName = row.flowCode + "_" + row.version + ".json";
        const fileType =
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8";

        const blob = new Blob([fileData], { type: fileType });
        const downloadUrl = window.URL.createObjectURL(blob);

        const downloadLink = document.createElement("a");
        downloadLink.href = downloadUrl;
        downloadLink.download = fileName;

        document.body.appendChild(downloadLink);
        downloadLink.click();

        document.body.removeChild(downloadLink);
        window.URL.revokeObjectURL(downloadUrl);
      });
    },

    // 文件上传中处理
    handleFileUploadProgress() {
      this.upload.isUploading = true;
    },
    // 文件上传成功处理
    handleFileSuccess() {
      this.upload.open = false;
      this.upload.isUploading = false;
      this.$refs.upload.clearFiles();

      ElMessage.success("导入成功！");
      setTimeout(() => this.handleQuery(), 1500);
    },
    // 提交上传文件
    submitFileForm() {
      this.$refs.upload.submit();
    },
    /** 排序触发事件 */
    handleSortChange(column) {
      this.queryParams.orderByColumn = column.prop;
      this.queryParams.isAsc = column.order;
      this.getList();
    },

    toActive(id) {
      ElMessageBox.confirm('是否确认激活流程定义编号为"' + id + '"的数据项？', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(
        () => {
          FlowDefinitionAPI.activeDefinition(id).then(() => {
            this.getList();
            ElMessage.success("激活成功");
          });
        },
        () => {
          ElMessage.info("操作取消成功");
        }
      );
    },

    toUnActive(id) {
      ElMessageBox.confirm('是否确认挂起流程定义编号为"' + id + '"的数据项？', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(
        () => {
          FlowDefinitionAPI.unActiveDefinition(id).then(() => {
            this.getList();
            ElMessage.success("挂起成功");
          });
        },
        () => {
          ElMessage.info("操作取消成功");
        }
      );
    },
  },
};
</script>
