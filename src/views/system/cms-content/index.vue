<template>
  <div class="app-container">
    <el-card class="mb-2" style="margin-bottom: 6px;height: 70px;">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-form-item label="内容类型" prop="type">
                          <Dict v-model="queryParams.type" code="CMS_TYPE" style="width: 180px;"/>
            </el-form-item>
            <el-form-item label="标题" prop="title">
                      <el-input
                          v-model="queryParams.title"
                          placeholder="标题"
                          clearable
                          @keyup.enter="handleQuery()"
                      />
            </el-form-item>
            <el-form-item label="摘要" prop="summary">
                      <el-input
                          v-model="queryParams.summary"
                          placeholder="摘要"
                          clearable
                          @keyup.enter="handleQuery()"
                      />
            </el-form-item>
        <el-form-item class="search-buttons">
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>
          <el-button v-hasPerm="['system:cms-content:add']" type="success" icon="plus" @click="handleOpenDialog()" >新增</el-button>
          <el-button v-hasPerm="['system:cms-content:delete']" type="danger" :disabled="removeIds.length === 0" icon="delete" @click="handleDelete()" >删除</el-button>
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
              <el-table-column label="内容类型" width="150" align="center">
                <template #default="scope">
                  <DictLabel v-model="scope.row.type" code="CMS_TYPE" />
                </template>
              </el-table-column>
              <el-table-column
                key="title"
                label="标题"
                prop="title"
                min-width="150"
                align="center"
              />
              <el-table-column
                key="summary"
                label="摘要"
                prop="summary"
                min-width="220"
                align="center"
                show-overflow-tooltip
              />
<!--              <el-table-column
                key="content"
                label="正文"
                prop="content"
                min-width="150"
                align="center"
              />-->
              <el-table-column
                key="status"
                label="发布状态"
                prop="status"
                min-width="150"
                align="center"
              >
                <template #default="scope">
                  <DictLabel v-model="scope.row.status" code="YES_NO" />
                </template>
              </el-table-column>
              <el-table-column
                key="sort"
                label="排序"
                prop="sort"
                min-width="150"
                align="center"
              />
              <el-table-column
                key="publishTime"
                label="发布时间"
                prop="publishTime"
                min-width="220"
                align="center"
              />
              <el-table-column
                key="creator"
                label="创建人"
                prop="creator"
                min-width="150"
                align="center"
              />
              <el-table-column
                key="createTime"
                label="创建时间"
                prop="createTime"
                min-width="220"
                align="center"
              />
              <el-table-column
                key="updateTime"
                label="更新时间"
                prop="updateTime"
                min-width="220"
                align="center"
              />
        <el-table-column fixed="right" label="操作" width="220">
          <template #default="scope">
            <el-button
                v-hasPerm="['system:cms-content:edit']"
                type="primary"
                size="small"
                link
                icon="edit"
                @click="handleOpenDialog(scope.row.id)"
            >
              编辑
            </el-button>
            <el-button
                v-hasPerm="['system:cms-content:delete']"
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

    <!-- 系统内容管理表单弹窗 -->
    <el-dialog
        v-model="dialog.visible"
        :title="dialog.title"
        width="1600px"
        @close="handleCloseDialog"
    >
      <el-form ref="dataFormRef" :model="formData" :rules="rules" label-width="100px">
                <el-form-item label="内容类型" prop="type">
                          <Dict v-model="formData.type" code="CMS_TYPE" />
                </el-form-item>

                <el-form-item label="标题" prop="title">
                      <el-input
                          v-model="formData.title"
                          placeholder="标题"
                      />
                </el-form-item>

                <el-form-item label="摘要" prop="summary">
                      <el-input
                          v-model="formData.summary"
                          style="width: 1600px"
                          :autosize="{ minRows: 3, maxRows: 5 }"
                          type="textarea"
                          placeholder="摘要"
                      />
                </el-form-item>

                <el-form-item label="正文" prop="content">
                  <div style="border: 1px solid #ccc; width: 100%;">
                    <Toolbar
                      :editor="editorRef"
                      :defaultConfig="toolbarConfig"
                      style="border-bottom: 1px solid #ccc"
                    />
                    <Editor
                      v-model="formData.content"
                      :defaultConfig="editorConfig"
                      style="height: 400px; overflow-y: auto;"
                      @onCreated="handleCreated"
                    />
                  </div>
                </el-form-item>

                <el-form-item label="是否发布" prop="status">
                      <Dict v-model="formData.status" code="YES_NO" style="width: 180px;"/>
                </el-form-item>

                <el-form-item label="排序" prop="sort">
                      <el-input-number
                          v-model="formData.sort"
                          placeholder="排序"
                      />
                </el-form-item>

<!--                <el-form-item label="发布时间" prop="publishTime">
                      <el-date-picker
                          v-model="formData.publishTime"
                          type="datetime"
                          placeholder="发布时间"
                          value-format="YYYY-MM-DD HH:mm:ss"
                      />
                </el-form-item>

                <el-form-item label="创建人" prop="creator">
                      <el-input
                          v-model="formData.creator"
                          placeholder="创建人"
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
                </el-form-item>-->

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
import { ref, reactive,onMounted ,onBeforeUnmount } from 'vue'
import Dict from '@/components/dict/DictSelect.vue';
import DictLabel from '@/components/dict/DictLabel.vue';

import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import '@wangeditor/editor/dist/css/style.css'
import type { IDomEditor } from '@wangeditor/editor'

import SparkMD5 from 'spark-md5'
import { upload as directUpload } from '@/utils/request/upload.ts'

  defineOptions({
    name: "CmsContent",
    inheritAttrs: false,
  });

  import CmsContentAPI, { CmsContentPageVO, CmsContentForm, CmsContentPageQuery } from "@/api/sys/cms-content-api";

  const queryFormRef = ref();
  const dataFormRef = ref();

  const loading = ref(false);
  const removeIds = ref<number[]>([]);
  const total = ref(0);

  const queryParams = reactive<CmsContentPageQuery>({
    pageNum: 1,
    pageSize: 10,
  });

  // 系统内容管理表格数据
  const pageData = ref<CmsContentPageVO[]>([]);

  // 弹窗
  const dialog = reactive({
    title: "",
    visible: false,
  });

  // 系统内容管理表单数据
  const formData = reactive<CmsContentForm>({});

  // 系统内容管理表单校验规则
  const rules = reactive({
                      type: [{ required: true, message: "请输入内容类型", trigger: "blur" }],
                      title: [{ required: true, message: "请输入标题", trigger: "blur" }],
                      summary: [{ required: true, message: "请输入摘要", trigger: "blur" }],
                      status: [{ required: true, message: "请输入是否发布", trigger: "blur" }],
                      sort: [{ required: true, message: "请输入排序", trigger: "blur" }],
                      creator: [{ required: true, message: "请输入创建人", trigger: "blur" }],
                      createTime: [{ required: true, message: "请输入创建时间", trigger: "blur" }],
                      updateTime: [{ required: true, message: "请输入更新时间", trigger: "blur" }],
  });

  //富文本
const editorRef = ref<IDomEditor | null>(null)

const toolbarConfig = {}

// 编辑器配置
const editorConfig = {
  placeholder: '请输入内容...',
  MENU_CONF: {
    // 上传图片配置
    uploadImage: {
      server: '/api/v1/file/upload',  // 你的上传接口
      fieldName: 'file',
      maxFileSize: 10 * 1024 * 1024,  // ✅ 修改为 10MB（根据需要调整）
      maxNumberOfFiles: 10,
      allowedFileTypes: ['image/*'],
      // 自定义上传
      async customUpload(file: File, insertFn: Function) {
        const hash = await calcHash(file)
        const form = new FormData()
        form.append('file', file)
        form.append('fileHash', hash)
        form.append('fileName', file.name)
        // 调用你的上传接口
        const res = await directUpload('/v1/file/upload', form)
        // 插入图片，参数：url, alt, href
        insertFn(res.url+'/'+res.id, file.fileNname, res.url+'/'+res.id)
      },
      // 上传错误回调
      onError(file: File, err: any, res: any) {
        console.error('上传错误:', err, res)
        ElMessage.error(`${file.name} 上传失败`)
      },
    },
    // 上传视频配置（如果需要）
    uploadVideo: {
      server: '/api/v1/file/upload',
      fieldName: 'file',
      maxFileSize: 100 * 1024 * 1024,  // 100MB
    }
  }
}

const handleCreated = (editor: IDomEditor) => {
  editorRef.value = editor
}
// 计算文件hash
const calcHash = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const spark = new SparkMD5.ArrayBuffer()
    const reader = new FileReader()

    reader.onload = e => {
      try {
        spark.append(e.target!.result as ArrayBuffer)
        resolve(spark.end())
      } catch (error) {
        reject(error)
      }
    }

    reader.onerror = () => {
      reject(new Error('FileReader error'))
    }

    if (!(file instanceof Blob)) {
      reject(new Error('Invalid file type'))
      return
    }

    reader.readAsArrayBuffer(file)
  })
onBeforeUnmount(() => {
  editorRef.value?.destroy()
  editorRef.value = null
})


  /** 查询系统内容管理 */
  function handleQuery() {
    loading.value = true;
          CmsContentAPI.getPage(queryParams)
        .then((data) => {
          pageData.value = data.records;
          total.value = data.total;
        })
        .finally(() => {
          loading.value = false;
        });
  }

  /** 重置系统内容管理查询 */
  function handleResetQuery() {
    queryFormRef.value!.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
  }

  /** 行复选框选中记录选中ID集合 */
  function handleSelectionChange(selection) {
    removeIds.value = selection.map((item) => item.id);
  }

  /** 打开系统内容管理弹窗 */
  function handleOpenDialog(id?: number) {
    dialog.visible = true;
    if (id) {
      dialog.title = "修改系统内容管理";
            CmsContentAPI.getFormData(id).then((data) => {
        Object.assign(formData, data);
      });
    } else {
      dialog.title = "新增系统内容管理";
      // ⭐ 关键：先清空，再赋默认值
      Object.assign(formData, {
        id: undefined,
        type: 'Update_Log',
        title: '',
        summary: '',
        content: '',
        status: 1,
        sort: 0
      })
    }
  }

  /** 提交系统内容管理表单 */
  function handleSubmit() {
    dataFormRef.value.validate((valid) => {
      if (valid) {
        loading.value = true;
        const id = formData.id;
        if (id) {
                CmsContentAPI.update(id, formData)
              .then(() => {
                ElMessage.success("修改成功");
                handleCloseDialog();
                handleResetQuery();
              })
              .finally(() => (loading.value = false));
        } else {
                CmsContentAPI.create(formData)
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

  /** 关闭系统内容管理弹窗 */
  function handleCloseDialog() {
    dialog.visible = false;
    dataFormRef.value.resetFields();
    dataFormRef.value.clearValidate();
    formData.id = undefined;
  }

  /** 删除系统内容管理 */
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
                CmsContentAPI.deleteByIds(ids)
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
