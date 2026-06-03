<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="模块名称" prop="module">
                      <el-input
                          v-model="queryParams.module"
                          placeholder="模块名称"
                          clearable
                          @keyup.enter="handleQuery()"
                      />
            </el-form-item>
            <el-form-item label="方法名" prop="method">
                      <el-input
                          v-model="queryParams.method"
                          placeholder="方法名"
                          clearable
                          @keyup.enter="handleQuery()"
                      />
            </el-form-item>
            <el-form-item label="请求方式" prop="requestMethod">
                      <el-input
                          v-model="queryParams.requestMethod"
                          placeholder="请求方式"
                          clearable
                          @keyup.enter="handleQuery()"
                      />
            </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
<!--      <div class="mb-10px">
        <el-button
            v-hasPerm="['system:oper-log:add']"
            type="success"
            icon="plus"
            @click="handleOpenDialog()"
        >新增</el-button>
        <el-button
            v-hasPerm="['system:oper-log:delete']"
            type="danger"
            :disabled="removeIds.length === 0"
            icon="delete"
            @click="handleDelete()"
        >删除</el-button>
      </div>-->

      <el-table
        ref="dataTableRef"
        v-loading="loading"
        :data="pageData"
        highlight-current-row
        border
        max-height="calc(100vh - 235px)"
        @selection-change="handleSelectionChange"
      >
<!--        <el-table-column type="selection" width="55" align="center" />-->
          <el-table-column
            key="module"
            label="模块名称"
            prop="module"
            min-width="150"
            align="center"
          />
          <el-table-column
            key="type"
            label="操作类型"
            prop="type"
            min-width="150"
            align="center"
          />
          <el-table-column
            key="method"
            label="方法名"
            prop="method"
            min-width="200"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="requestMethod"
            label="请求方式"
            prop="requestMethod"
            min-width="100"
            align="center"
          />
          <el-table-column
            key="operName"
            label="操作人"
            prop="operName"
            min-width="100"
            align="center"
          />
          <el-table-column
            key="operIp"
            label="操作IP"
            prop="operIp"
            min-width="140"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="operUrl"
            label="请求URL"
            prop="operUrl"
            min-width="210"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="operParam"
            label="请求参数"
            prop="operParam"
            min-width="220"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="jsonResult"
            label="返回结果"
            prop="jsonResult"
            min-width="230"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="status"
            label="状态"
            prop="status"
            min-width="90"
            align="center">
            <template #default="scope">
              <el-tag v-if="scope.row.status === 0" type="danger">失败</el-tag>
              <el-tag v-else>成功</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            key="errorMsg"
            label="错误信息"
            prop="errorMsg"
            min-width="150"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="operTime"
            label="操作时间"
            prop="operTime"
            min-width="180"
            align="center"
          />
        <el-table-column
          key="executionTime"
          label="执行时间(ms)"
          prop="executionTime"
          min-width="180"
          align="center"
        />
<!--        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button
                v-hasPerm="['system:oper-log:edit']"
                type="primary"
                size="small"
                link
                icon="edit"
                @click="handleOpenDialog(scope.row.id)"
            >
              编辑
            </el-button>
            <el-button
                v-hasPerm="['system:oper-log:delete']"
                type="danger"
                size="small"
                link
                icon="delete"
                @click="handleDelete(scope.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>-->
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

    <!-- 系统操作日志表单弹窗 -->
    <el-dialog
        v-model="dialog.visible"
        :title="dialog.title"
        width="500px"
        @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
                <el-form-item label="模块名称" prop="module">
                      <el-input
                          v-model="formData.module"
                          placeholder="模块名称"
                      />
                </el-form-item>

                <el-form-item label="操作类型" prop="type">
                      <el-input
                          v-model="formData.type"
                          placeholder="操作类型"
                      />
                </el-form-item>

                <el-form-item label="方法名" prop="method">
                      <el-input
                          v-model="formData.method"
                          placeholder="方法名"
                      />
                </el-form-item>

                <el-form-item label="请求方式" prop="requestMethod">
                      <el-input
                          v-model="formData.requestMethod"
                          placeholder="请求方式"
                      />
                </el-form-item>

                <el-form-item label="操作人" prop="operName">
                      <el-input
                          v-model="formData.operName"
                          placeholder="操作人"
                      />
                </el-form-item>

                <el-form-item label="操作IP" prop="operIp">
                      <el-input
                          v-model="formData.operIp"
                          placeholder="操作IP"
                      />
                </el-form-item>

                <el-form-item label="请求URL" prop="operUrl">
                      <el-input
                          v-model="formData.operUrl"
                          placeholder="请求URL"
                      />
                </el-form-item>

                <el-form-item label="请求参数" prop="operParam">
                      <el-input
                          v-model="formData.operParam"
                          placeholder="请求参数"
                      />
                </el-form-item>

                <el-form-item label="返回结果" prop="jsonResult">
                      <el-input
                          v-model="formData.jsonResult"
                          placeholder="返回结果"
                      />
                </el-form-item>

                <el-form-item label="0失败 1成功" prop="status">
                      <el-input
                          v-model="formData.status"
                          placeholder="0失败 1成功"
                      />
                </el-form-item>

                <el-form-item label="错误信息" prop="errorMsg">
                      <el-input
                          v-model="formData.errorMsg"
                          placeholder="错误信息"
                      />
                </el-form-item>

                <el-form-item label="操作时间" prop="operTime">
                      <el-date-picker
                          v-model="formData.operTime"
                          type="datetime"
                          placeholder="操作时间"
                          value-format="YYYY-MM-DD HH:mm:ss"
                      />
                </el-form-item>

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
import { ref, reactive,onMounted } from 'vue'

  defineOptions({
    name: "OperLog",
    inheritAttrs: false,
  });

  import OperLogAPI, { OperLogPageVO, OperLogForm, OperLogPageQuery } from "@/api/system/oper-log-api";

  const queryFormRef = ref();
  const dataFormRef = ref();

  const loading = ref(false);
  const removeIds = ref<number[]>([]);
  const total = ref(0);

  const queryParams = reactive<OperLogPageQuery>({
    pageNum: 1,
    pageSize: 10,
  });

  // 系统操作日志表格数据
  const pageData = ref<OperLogPageVO[]>([]);

  // 弹窗
  const dialog = reactive({
    title: "",
    visible: false,
  });

  // 系统操作日志表单数据
  const formData = reactive<OperLogForm>({});

  // 系统操作日志表单校验规则
  const rules = reactive({
  });

  /** 查询系统操作日志 */
  function handleQuery() {
    loading.value = true;
          OperLogAPI.getPage(queryParams)
        .then((data) => {
          pageData.value = data.records;
          total.value = data.total;
        })
        .finally(() => {
          loading.value = false;
        });
  }

  /** 重置系统操作日志查询 */
  function handleResetQuery() {
    queryFormRef.value!.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
  }

  /** 行复选框选中记录选中ID集合 */
  function handleSelectionChange(selection: any) {
    removeIds.value = selection.map((item: any) => item.id);
  }

  /** 打开系统操作日志弹窗 */
  function handleOpenDialog(id?: number) {
    dialog.visible = true;
    if (id) {
      dialog.title = "修改系统操作日志";
            OperLogAPI.getFormData(id).then((data) => {
        Object.assign(formData, data);
      });
    } else {
      dialog.title = "新增系统操作日志";
    }
  }

  /** 提交系统操作日志表单 */
  function handleSubmit() {
    dataFormRef.value.validate((valid: any) => {
      if (valid) {
        loading.value = true;
        const id = formData.id;
        if (id) {
                OperLogAPI.update(id, formData)
              .then(() => {
                ElMessage.success("修改成功");
                handleCloseDialog();
                handleResetQuery();
              })
              .finally(() => (loading.value = false));
        } else {
                OperLogAPI.add(formData)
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

  /** 关闭系统操作日志弹窗 */
  function handleCloseDialog() {
    dialog.visible = false;
    dataFormRef.value.resetFields();
    dataFormRef.value.clearValidate();
    formData.id = undefined;
  }

  /** 删除系统操作日志 */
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
                OperLogAPI.deleteByIds(ids)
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
