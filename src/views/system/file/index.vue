<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="原始文件名" prop="fileName">
                      <el-input
                          v-model="queryParams.fileName"
                          placeholder="原始文件名"
                          clearable
                          @keyup.enter="handleQuery()"
                      />
            </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>
<!--
          <el-button v-hasPerm="['system:file:add']" type="success" icon="plus" @click="handleOpenDialog()" >新增</el-button>
-->
          <FileUpload @success="handleQuery" style="margin-left: 15px;margin-right: 15px;"/>
          <el-button v-hasPerm="['system:file:delete']" type="danger" :disabled="removeIds.length === 0" icon="delete" @click="handleDelete()" >删除</el-button>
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
        height="calc(100vh - 235px)"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
              <el-table-column
                key="fileName"
                label="原始文件名"
                prop="fileName"
                min-width="300"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="fileExt"
                label="扩展名"
                prop="fileExt"
                min-width="80"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="contentType"
                label="MIME类型"
                prop="contentType"
                min-width="150"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="fileSize"
                label="文件大小"
                prop="fileSize"
                min-width="150"
                align="center"
                show-overflow-tooltip
              >
                <template #default="scope">
                  {{ formatFileSize(scope.row.fileSize) }}
                </template>
              </el-table-column>
              <el-table-column
                key="fileHash"
                label="文件hash"
                prop="fileHash"
                min-width="150"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="storageType"
                label="存储类型"
                prop="storageType"
                min-width="80"
                align="center"
              />
              <el-table-column
                key="storagePath"
                label="存储路径或对象key"
                prop="storagePath"
                min-width="150"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="url"
                label="访问URL"
                prop="url"
                min-width="150"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="status"
                label="状态"
                prop="status"
                min-width="150"
                align="center">
                <template #default="scope">
                  <el-tag v-if="scope.row.status === 1" type="success">正常</el-tag>
                  <el-tag v-else type="danger">禁用</el-tag>
                </template>
              </el-table-column>
              <el-table-column
                key="createTime"
                label="创建时间"
                prop="createTime"
                min-width="120"
                align="center"
                show-overflow-tooltip
              />
              <el-table-column
                key="updateTime"
                label="更新时间"
                prop="updateTime"
                min-width="120"
                align="center"
                show-overflow-tooltip
              />
        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button type="primary" size="small" link icon="View" @click="handlePreview(scope.row)">
              预览
            </el-button>
            <el-button type="success" size="small" link icon="Download" @click="handleDownload(scope.row)">
              下载
            </el-button>
<!--            <el-button
                v-hasPerm="['system:file:edit']"
                type="primary"
                size="small"
                link
                icon="edit"
                @click="handleOpenDialog(scope.row.id)"
            >
              编辑
            </el-button>-->
            <el-button
                v-hasPerm="['system:file:delete']"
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

    <!-- 文件管理表单弹窗 -->
    <el-dialog
        v-model="dialog.visible"
        :title="dialog.title"
        width="500px"
        @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
                <el-input type="hidden" v-model="formData.id" />
                <el-form-item label="原始文件名" prop="fileName">
                      <el-input
                          v-model="formData.fileName"
                          placeholder="原始文件名"
                      />
                </el-form-item>

                <el-form-item label="扩展名" prop="fileExt">
                      <el-input
                          v-model="formData.fileExt"
                          placeholder="扩展名"
                      />
                </el-form-item>

                <el-form-item label="MIME类型" prop="contentType">
                      <el-input
                          v-model="formData.contentType"
                          placeholder="MIME类型"
                      />
                </el-form-item>

                <el-form-item label="文件大小(byte)" prop="fileSize">
                      <el-input
                          v-model="formData.fileSize"
                          placeholder="文件大小(byte)"
                      />
                </el-form-item>

                <el-form-item label="文件hash(SHA256/MD5)" prop="fileHash">
                      <el-input
                          v-model="formData.fileHash"
                          placeholder="文件hash(SHA256/MD5)"
                      />
                </el-form-item>

                <el-form-item label="存储类型" prop="storageType">
                      <el-input
                          v-model="formData.storageType"
                          placeholder="存储类型"
                      />
                </el-form-item>

                <el-form-item label="存储路径或对象key" prop="storagePath">
                      <el-input
                          v-model="formData.storagePath"
                          placeholder="存储路径或对象key"
                      />
                </el-form-item>

                <el-form-item label="访问URL" prop="url">
                      <el-input
                          v-model="formData.url"
                          placeholder="访问URL"
                      />
                </el-form-item>

                <el-form-item label="状态" prop="status">
                      <el-input
                          v-model="formData.status"
                          placeholder="状态"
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

                <el-form-item label="更新时间" prop="updateTime">
                      <el-date-picker
                          v-model="formData.updateTime"
                          type="datetime"
                          placeholder="更新时间"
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
    name: "SysFile",
    inheritAttrs: false,
  });

  import FileAPI, { FilePageVO, FileForm, FilePageQuery } from "@/api/sys/file-api";
  import FileUpload from './FileUpload.vue'

  const queryFormRef = ref();
  const dataFormRef = ref();

  const loading = ref(false);
  const removeIds = ref<number[]>([]);
  const total = ref(0);

  const queryParams = reactive<FilePageQuery>({
    pageNum: 1,
    pageSize: 10,
  });

  // 文件管理表格数据
  const pageData = ref<FilePageVO[]>([]);

  // 弹窗
  const dialog = reactive({
    title: "",
    visible: false,
  });

  // 文件管理表单数据
  const formData = reactive<FileForm>({});

  // 文件管理表单校验规则
  const rules = reactive({
                      id: [{ required: true, message: "请输入", trigger: "blur" }],
                      fileName: [{ required: true, message: "请输入原始文件名", trigger: "blur" }],
                      fileHash: [{ required: true, message: "请输入文件hash(SHA256/MD5)", trigger: "blur" }],
  });

  /** 查询文件管理 */
  function handleQuery() {
    loading.value = true;
          FileAPI.getPage(queryParams)
        .then((data) => {
          pageData.value = data.records;
          total.value = data.total;
        })
        .finally(() => {
          loading.value = false;
        });
  }

  /** 重置文件管理查询 */
  function handleResetQuery() {
    queryFormRef.value!.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
  }

  /** 行复选框选中记录选中ID集合 */
  function handleSelectionChange(selection: any) {
    removeIds.value = selection.map((item: any) => item.id);
  }

  /** 打开文件管理弹窗 */
  function handleOpenDialog(id?: number) {
    dialog.visible = true;
    if (id) {
      dialog.title = "修改文件管理";
            FileAPI.getFormData(id).then((data) => {
        Object.assign(formData, data);
      });
    } else {
      dialog.title = "新增文件管理";
    }
  }

  /** 提交文件管理表单 */
  function handleSubmit() {
    dataFormRef.value.validate((valid: any) => {
      if (valid) {
        loading.value = true;
        const id = formData.id;
        if (id) {
                FileAPI.update(id, formData)
              .then(() => {
                ElMessage.success("修改成功");
                handleCloseDialog();
                handleResetQuery();
              })
              .finally(() => (loading.value = false));
        } else {
                FileAPI.add(formData)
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

  /** 关闭文件管理弹窗 */
  function handleCloseDialog() {
    dialog.visible = false;
    dataFormRef.value.resetFields();
    dataFormRef.value.clearValidate();
    formData.id = undefined;
  }

  /** 删除文件管理 */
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
                FileAPI.deleteByIds(ids)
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

// 预览 - 在新窗口打开 blob
const handlePreview = async (row: any) => {
  try {
    const response = await FileAPI.previewFile(row.id)

    console.log('预览响应:', response)  // 调试用

    // ✅ 从响应头获取 Content-Type（更可靠）
    const contentType = response.headers?.['content-type'] || row.contentType || 'application/octet-stream'

    const blob = new Blob([response.data], { type: contentType })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank')
    setTimeout(() => URL.revokeObjectURL(url), 10000)
  } catch (error) {
    console.error('预览失败:', error)
    ElMessage.error('预览失败')
  }
}

// 下载
const handleDownload = async (row: any) => {
  try {
    const response = await FileAPI.downloadFile(row.id)

    const blob = new Blob([response.data])
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = row.fileName
    link.click()
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('下载失败:', error)
    ElMessage.error('下载失败')
  }
}

// 格式化文件大小
const formatFileSize = (bytes: number): string => {
  if (!bytes || bytes === 0) return '0 B'

  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const k = 1024
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + units[i]
}
  onMounted(() => {
    handleQuery();
  });
</script>
