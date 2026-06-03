<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true" >
            <el-form-item label="用户名" prop="username">
                      <el-input
                          v-model="queryParams.username"
                          placeholder="用户名"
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
            v-hasPerm="['system:login-log:add']"
            type="success"
            icon="plus"
            @click="handleOpenDialog()"
        >新增</el-button>
        <el-button
            v-hasPerm="['system:login-log:delete']"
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
            key="username"
            label="用户名"
            prop="username"
            min-width="150"
            align="center"
          />
          <el-table-column
            key="ip"
            label="登录IP"
            prop="ip"
            min-width="150"
            align="center"
          />
          <el-table-column
            key="location"
            label="IP归属地"
            prop="location"
            min-width="150"
            align="center"
          />
          <el-table-column
            key="browser"
            label="浏览器"
            prop="browser"
            min-width="180"
            align="center"
          />
          <el-table-column
            key="os"
            label="操作系统"
            prop="os"
            min-width="180"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="status"
            label="状态"
            prop="status"
            min-width="110"
            align="center">
            <template #default="scope">
              <el-tag v-if="scope.row.status === 1" type="success">成功</el-tag>
              <el-tag v-else type="danger">失败</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            key="msg"
            label="提示信息"
            prop="msg"
            min-width="150"
            align="center"
            show-overflow-tooltip
          />
          <el-table-column
            key="loginTime"
            label="登录时间"
            prop="loginTime"
            min-width="150"
            align="center"
          />
<!--        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button
                v-hasPerm="['system:login-log:edit']"
                type="primary"
                size="small"
                link
                icon="edit"
                @click="handleOpenDialog(scope.row.id)"
            >
              编辑
            </el-button>
            <el-button
                v-hasPerm="['system:login-log:delete']"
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

    <!-- 系统登录日志表单弹窗 -->
    <el-dialog
        v-model="dialog.visible"
        :title="dialog.title"
        width="500px"
        @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
                <el-form-item label="用户名" prop="username">
                      <el-input
                          v-model="formData.username"
                          placeholder="用户名"
                      />
                </el-form-item>

                <el-form-item label="登录IP" prop="ip">
                      <el-input
                          v-model="formData.ip"
                          placeholder="登录IP"
                      />
                </el-form-item>

                <el-form-item label="IP归属地" prop="location">
                      <el-input
                          v-model="formData.location"
                          placeholder="IP归属地"
                      />
                </el-form-item>

                <el-form-item label="浏览器" prop="browser">
                      <el-input
                          v-model="formData.browser"
                          placeholder="浏览器"
                      />
                </el-form-item>

                <el-form-item label="操作系统" prop="os">
                      <el-input
                          v-model="formData.os"
                          placeholder="操作系统"
                      />
                </el-form-item>

                <el-form-item label="0失败 1成功" prop="status">
                      <el-input
                          v-model="formData.status"
                          placeholder="0失败 1成功"
                      />
                </el-form-item>

                <el-form-item label="提示信息" prop="msg">
                      <el-input
                          v-model="formData.msg"
                          placeholder="提示信息"
                      />
                </el-form-item>

                <el-form-item label="登录时间" prop="loginTime">
                      <el-date-picker
                          v-model="formData.loginTime"
                          type="datetime"
                          placeholder="登录时间"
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
    name: "LoginLog",
    inheritAttrs: false,
  });

  import LoginLogAPI, { LoginLogPageVO, LoginLogForm, LoginLogPageQuery } from "@/api/system/login-log-api";

  const queryFormRef = ref();
  const dataFormRef = ref();

  const loading = ref(false);
  const removeIds = ref<number[]>([]);
  const total = ref(0);

  const queryParams = reactive<LoginLogPageQuery>({
    pageNum: 1,
    pageSize: 10,
  });

  // 系统登录日志表格数据
  const pageData = ref<LoginLogPageVO[]>([]);

  // 弹窗
  const dialog = reactive({
    title: "",
    visible: false,
  });

  // 系统登录日志表单数据
  const formData = reactive<LoginLogForm>({});

  // 系统登录日志表单校验规则
  const rules = reactive({
                      username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  });

  /** 查询系统登录日志 */
  function handleQuery() {
    loading.value = true;
          LoginLogAPI.getPage(queryParams)
        .then((data) => {
          console.log("getPage")
          console.log(data)
          pageData.value = data.records;
          total.value = data.total;
        })
        .finally(() => {
          loading.value = false;
        });
  }

  /** 重置系统登录日志查询 */
  function handleResetQuery() {
    queryFormRef.value!.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
  }

  /** 行复选框选中记录选中ID集合 */
  function handleSelectionChange(selection: any) {
    removeIds.value = selection.map((item: any) => item.id);
  }

  /** 打开系统登录日志弹窗 */
  function handleOpenDialog(id?: number) {
    dialog.visible = true;
    if (id) {
      dialog.title = "修改系统登录日志";
            LoginLogAPI.getFormData(id).then((data) => {
        Object.assign(formData, data);
      });
    } else {
      dialog.title = "新增系统登录日志";
    }
  }

  /** 提交系统登录日志表单 */
  function handleSubmit() {
    dataFormRef.value.validate((valid: any) => {
      if (valid) {
        loading.value = true;
        const id = formData.id;
        if (id) {
                LoginLogAPI.update(id, formData)
              .then(() => {
                ElMessage.success("修改成功");
                handleCloseDialog();
                handleResetQuery();
              })
              .finally(() => (loading.value = false));
        } else {
                LoginLogAPI.add(formData)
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

  /** 关闭系统登录日志弹窗 */
  function handleCloseDialog() {
    dialog.visible = false;
    dataFormRef.value.resetFields();
    dataFormRef.value.clearValidate();
    formData.id = undefined;
  }

  /** 删除系统登录日志 */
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
                LoginLogAPI.deleteByIds(ids)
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
