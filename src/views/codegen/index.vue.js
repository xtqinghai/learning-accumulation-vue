<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <div class="search-container">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item prop="keywords" label="关键字">
          <el-input
            v-model="queryParams.keywords"
            placeholder="表名"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>

        <el-form-item class="search-buttons">
          <el-button type="primary" @click="handleQuery">
            <template #icon>
              <Search />
            </template>
            搜索
          </el-button>
          <el-button @click="handleResetQuery">
            <template #icon>
              <Refresh />
            </template>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-card shadow="hover" class="table-card">
      <el-table
        ref="dataTableRef"
        v-loading="loading"
        :data="pageData"
        height="calc(100vh - 210px)"
        highlight-current-row
        border
        class="data-table__content"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="表名" prop="tableName" min-width="100" />
        <el-table-column label="描述" prop="tableComment" width="200" />

        <el-table-column label="存储引擎" align="center" prop="engine" />

        <el-table-column label="排序规则" align="center" prop="tableCollation" />
        <el-table-column label="创建时间" align="center" prop="createTime" />

        <el-table-column fixed="right" label="操作" width="200">
          <template #default="scope">
            <el-button
              type="primary"
              size="small"
              link
              @click="handleOpenDialog(scope.row.tableName)"
            >
              <template #icon>
                <MagicStick />
              </template>
              生成代码
            </el-button>

            <el-button
              v-if="scope.row.isConfigured === 1"
              type="danger"
              size="small"
              link
              @click="handleResetConfig(scope.row.tableName)"
            >
              <template #icon>
                <RefreshLeft />
              </template>
              重置配置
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

    <el-drawer
      v-model="dialog.visible"
      :title="dialog.title"
      size="80%"
      @close="dialog.visible = false"
    >
      <el-steps :active="active" align-center finish-status="success" simple>
        <el-step title="基础配置" />
        <el-step title="字段配置" />
        <el-step title="预览生成" />
      </el-steps>

      <div class="mt-5">
        <el-form
          v-show="active == 0"
          :model="genConfigFormData"
          :label-width="100"
          :rules="genConfigFormRules"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item label="表名" prop="tableName">
                <el-input v-model="genConfigFormData.tableName" readonly />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="业务名" prop="businessName">
                <el-input v-model="genConfigFormData.businessName" placeholder="用户" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="主包名" prop="packageName">
                <el-input v-model="genConfigFormData.packageName" placeholder="com.youlai.boot" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="模块名" prop="moduleName">
                <el-input v-model="genConfigFormData.moduleName" placeholder="system" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="实体名" prop="entityName">
                <el-input v-model="genConfigFormData.entityName" placeholder="User" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="作者">
                <el-input v-model="genConfigFormData.author" placeholder="youlai" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="移除表前缀">
                <el-input v-model="genConfigFormData.removeTablePrefix" placeholder="如: sys_" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="页面类型">
                <el-radio-group v-model="genConfigFormData.pageType">
                  <el-radio-button label="classic">普通</el-radio-button>
                  <el-radio-button label="curd">封装(CURD)</el-radio-button>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item>
                <template #label>
                  <div class="flex-y-between">
                    <span>上级菜单</span>
                    <el-tooltip effect="dark">
                      <template #content>
                        选择上级菜单，生成代码后会自动创建对应菜单。
                        <br />
                        注意1：生成菜单后需分配权限给角色，否则菜单将无法显示。
                        <br />
                        注意2：演示环境默认不生成菜单，如需生成，请在本地部署数据库。
                      </template>
                      <el-icon class="cursor-pointer">
                        <QuestionFilled />
                      </el-icon>
                    </el-tooltip>
                  </div>
                </template>

                <el-tree-select
                  v-model="genConfigFormData.parentMenuId"
                  placeholder="选择上级菜单"
                  :data="menuOptions"
                  check-strictly
                  :render-after-expand="false"
                  filterable
                  clearable
                  :props="{ label: 'name', children: 'children', value: 'id' }"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>

        <div v-show="active == 1" class="elTableCustom">
          <div class="mb-2 flex-y-center gap-2">
            <el-tag size="small" type="info">批量设置</el-tag>
            <el-space size="small">
              <el-dropdown>
                <el-button size="small" type="primary" plain>查询</el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="bulkSet('isShowInQuery', 1)">全选</el-dropdown-item>
                    <el-dropdown-item @click="bulkSet('isShowInQuery', 0)">全不选</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
              <el-dropdown>
                <el-button size="small" type="success" plain>列表</el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="bulkSet('isShowInList', 1)">全选</el-dropdown-item>
                    <el-dropdown-item @click="bulkSet('isShowInList', 0)">全不选</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
              <el-dropdown>
                <el-button size="small" type="warning" plain>表单</el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="bulkSet('isShowInForm', 1)">全选</el-dropdown-item>
                    <el-dropdown-item @click="bulkSet('isShowInForm', 0)">全不选</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </el-space>
          </div>
          <el-table
            v-loading="loading"
            row-key="id"
            :element-loading-text="loadingText"
            highlight--currentrow
            :data="genConfigFormData.fieldConfigs"
          >
            <el-table-column width="55" align="center">
              <el-icon class="cursor-move sortable-handle">
                <Rank />
              </el-icon>
            </el-table-column>

            <el-table-column label="列名" width="110">
              <template #default="scope">
                {{ scope.row.columnName }}
              </template>
            </el-table-column>

            <el-table-column label="列类型" width="80">
              <template #default="scope">
                {{ scope.row.columnType }}
              </template>
            </el-table-column>
            <el-table-column label="字段名" width="120">
              <template #default="scope">
                <el-input v-model="scope.row.fieldName" />
              </template>
            </el-table-column>
            <el-table-column label="字段类型" width="80">
              <template #default="scope">
                {{ scope.row.fieldType }}
              </template>
            </el-table-column>

            <el-table-column label="字段注释" min-width="100">
              <template #default="scope">
                <el-input v-model="scope.row.fieldComment" />
              </template>
            </el-table-column>

            <el-table-column label="最大长度" width="80">
              <template #default="scope">
                <el-input v-model="scope.row.maxLength" />
              </template>
            </el-table-column>

            <el-table-column width="70" label="查询">
              <template #default="scope">
                <el-checkbox v-model="scope.row.isShowInQuery" :true-value="1" :false-value="0" />
              </template>
            </el-table-column>

            <el-table-column width="70" label="列表">
              <template #default="scope">
                <el-checkbox v-model="scope.row.isShowInList" :true-value="1" :false-value="0" />
              </template>
            </el-table-column>

            <el-table-column width="70" label="表单">
              <template #default="scope">
                <el-checkbox v-model="scope.row.isShowInForm" :true-value="1" :false-value="0" />
              </template>
            </el-table-column>

            <el-table-column label="必填" width="70">
              <template #default="scope">
                <el-checkbox
                  v-if="scope.row.isShowInForm == 1"
                  v-model="scope.row.isRequired"
                  :true-value="1"
                  :false-value="0"
                />
                <span v-else>-</span>
              </template>
            </el-table-column>

            <el-table-column label="查询方式" min-width="120">
              <template #default="scope">
                <el-select
                  v-if="scope.row.isShowInQuery === 1"
                  v-model="scope.row.queryType"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="(item, key) in queryTypeOptions"
                    :key="key"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
                <span v-else>-</span>
              </template>
            </el-table-column>

            <el-table-column label="表单类型" min-width="120">
              <template #default="scope">
                <el-select
                  v-if="scope.row.isShowInQuery === 1 || scope.row.isShowInForm === 1"
                  v-model="scope.row.formType"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="(item, key) in formTypeOptions"
                    :key="key"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
                <span v-else>-</span>
              </template>
            </el-table-column>

            <el-table-column label="字典类型" min-width="100">
              <template #default="scope">
                <el-select
                  v-if="scope.row.formType === FormTypeEnum.SELECT.value"
                  v-model="scope.row.dictType"
                  placeholder="请选择"
                  clearable
                >
                  <el-option
                    v-for="item in dictOptions"
                    :key="item.dictType"
                    :label="item.dictName"
                    :value="item.dictType"
                  />
                </el-select>
                <span v-else>-</span>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <el-row v-show="active == 2">
          <el-col :span="24" class="mb-2">
            <div class="flex-y-center gap-3">
              <span class="text-sm color-#909399">预览范围</span>
              <el-radio-group v-model="previewScope" size="small">
                <el-radio-button label="all">全部</el-radio-button>
                <el-radio-button label="frontend">前端</el-radio-button>
                <el-radio-button label="backend">后端</el-radio-button>
              </el-radio-group>
              <span class="ml-3 text-sm color-#909399">类型</span>
              <el-checkbox-group v-model="previewTypes" size="small">
                <el-checkbox-button v-for="t in previewTypeOptions" :key="t" :label="t">
                  {{ t }}
                </el-checkbox-button>
              </el-checkbox-group>
            </div>
          </el-col>
          <el-col :span="6">
            <el-scrollbar max-height="72vh">
              <el-tree
                :data="filteredTreeData"
                default-expand-all
                highlight-current
                @node-click="handleFileTreeNodeClick"
              >
                <template #default="{ data }">
                  <div :class="`i-svg:${getFileTreeNodeIcon(data.label)}`" />
                  <span class="ml-1">{{ data.label }}</span>
                </template>
              </el-tree>
            </el-scrollbar>
          </el-col>
          <el-col :span="18">
            <el-scrollbar max-height="72vh">
              <div class="absolute z-36 right-5 top-2">
                <el-link type="primary" @click="handleCopyCode">
                  <el-icon>
                    <CopyDocument />
                  </el-icon>
                  一键复制
                </el-link>
              </div>

              <Codemirror
                ref="cmRef"
                v-model:value="code"
                :options="cmOptions"
                border
                :readonly="true"
                height="100%"
                width="100%"
              />
            </el-scrollbar>
          </el-col>
        </el-row>
      </div>

      <template #footer>
        <el-button v-if="active !== 0" type="success" @click="handlePrevClick">
          <el-icon>
            <Back />
          </el-icon>
          {{ prevBtnText }}
        </el-button>
        <el-button type="primary" @click="handleNextClick">
          {{ nextBtnText }}
          <el-icon v-if="active !== 2">
            <Right />
          </el-icon>
          <el-icon v-else>
            <Download />
          </el-icon>
        </el-button>
        <el-button
          v-if="active === 2"
          :disabled="!supportsFSAccess"
          type="primary"
          plain
          @click="openWriteDialog"
        >
          <template #icon>
            <el-icon><FolderOpened /></el-icon>
          </template>
          写入本地
        </el-button>
      </template>
    </el-drawer>
    <!-- 写入本地对话框 -->
    <el-dialog v-model="writeDialog.visible" title="写入本地" width="820px">
      <div class="space-y-3">
        <el-alert
          v-if="!supportsFSAccess"
          title="当前浏览器不支持 File System Access API，建议使用 Chrome/Edge 最新版"
          type="warning"
          show-icon
          :closable="false"
        />

        <el-form :label-width="110">
          <el-form-item label="前端根目录">
            <div class="flex-y-center gap-2">
              <el-input v-model="frontendDirPath" placeholder="请选择前端根目录" readonly />
              <el-button :disabled="!supportsFSAccess" @click="pickFrontendDir">选择</el-button>
            </div>
          </el-form-item>
          <el-form-item label="后端根目录">
            <div class="flex-y-center gap-2">
              <el-input v-model="backendDirPath" placeholder="请选择后端根目录" readonly />
              <el-button :disabled="!supportsFSAccess" @click="pickBackendDir">选择</el-button>
            </div>
          </el-form-item>
          <el-form-item label="写入范围">
            <el-radio-group v-model="writeScope">
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="frontend">仅前端</el-radio-button>
              <el-radio-button label="backend">仅后端</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="覆盖策略">
            <el-radio-group v-model="overwriteMode">
              <el-radio-button label="overwrite">覆盖</el-radio-button>
              <el-radio-button label="skip">跳过已存在</el-radio-button>
              <el-radio-button label="ifChanged">仅变更覆盖</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-form>

        <div v-if="writeProgress.total > 0" class="mt-2">
          <el-progress :text-inside="true" :stroke-width="16" :percentage="writeProgress.percent" />
          <div class="mt-1 text-sm color-#909399">
            {{ writeProgress.done }}/{{ writeProgress.total }} {{ writeProgress.current }}
          </div>
        </div>
      </div>

      <template #footer>
        <el-button @click="writeDialog.visible = false">取 消</el-button>
        <el-button
          type="primary"
          :disabled="!canWriteToLocal || writeRunning"
          @click="confirmWrite"
        >
          写 入
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">

defineOptions({
  // eslint-disable-next-line vue/multi-word-component-names
  name: "Codegen",
});
import { ref, reactive, computed, watch, onMounted, nextTick, } from 'vue'
import { useClipboard } from '@vueuse/core'
import Sortable from "sortablejs";
import "codemirror/mode/javascript/javascript.js";
import Codemirror from "codemirror-editor-vue3";
import type { CmComponentRef } from "codemirror-editor-vue3";
import type { EditorConfiguration } from "codemirror";

import { FormTypeEnum } from "@/api/codegen/form-enum";
import { QueryTypeEnum } from "@/api/codegen/query-enum";

import GeneratorAPI, {
  TablePageVO,
  GenConfigForm,
  TablePageQuery,
  FieldConfig,
} from "@/api/codegen/codegen-api";
import { ElLoading } from "element-plus";

import { listDictType as DictAPI } from '@/api/sys/dict'
import { getMenuTree as MenuAPI } from '@/api/sys/menu'

interface TreeNode {
  label: string;
  content?: string;
  children?: TreeNode[];
}
const treeData = ref<TreeNode[]>([]);
const previewScope = ref<"all" | "frontend" | "backend">("all");
const previewTypeOptions = ["ts", "vue", "java", "xml"];
const previewTypes = ref<string[]>([...previewTypeOptions]);

const filteredTreeData = computed<TreeNode[]>(() => {
  if (!treeData.value.length) return [];
  // 基于原树按 scope/types 过滤叶子节点
  const match = (label: string, parentPath: string[]): boolean => {
    // scope 过滤：根据路径初步判断
    const pathStr = parentPath.join("/");
    if (previewScope.value !== "all") {
      const isBackend = /(^|\/)src\/main\//.test(pathStr) || /(^|\/)java\//.test(pathStr);
      const scopeOfNode = isBackend ? "backend" : "frontend";
      if (scopeOfNode !== previewScope.value) return false;
    }
    // 类型过滤：根据后缀
    const ext = label.split(".").pop() || "";
    return previewTypes.value.includes(ext);
  };

  const cloneFilter = (node: TreeNode, parents: string[] = []): TreeNode | null => {
    if (!node.children || node.children.length === 0) {
      return match(node.label, parents) ? { ...node } : null;
    }
    const nextParents = [...parents, node.label];
    const children = (node.children || [])
      .map((c) => cloneFilter(c, nextParents))
      .filter(Boolean) as TreeNode[];
    if (!children.length) return null;
    return { label: node.label, children };
  };

  const filtered = treeData.value.map((n) => cloneFilter(n)).filter(Boolean) as TreeNode[];
  return filtered;
});

const queryFormRef = ref();
const queryParams = reactive<TablePageQuery>({
  pageNum: 1,
  pageSize: 10,
});

const loading = ref(false);
const loadingText = ref("loading...");

const pageData = ref<TablePageVO[]>([]);
const total = ref(0);

const formTypeOptions: Record<string, OptionType> = FormTypeEnum;
const queryTypeOptions: Record<string, OptionType> = QueryTypeEnum;
const dictOptions = ref<OptionType[]>();
const menuOptions = ref<OptionType[]>([]);
const genConfigFormData = ref<GenConfigForm>({
  fieldConfigs: [],
  pageType: "classic",
});

const genConfigFormRules = {
  tableName: [{ required: true, message: "请输入表名", trigger: "blur" }],
  businessName: [{ required: true, message: "请输入业务名", trigger: "blur" }],
  packageName: [{ required: true, message: "请输入主包名", trigger: "blur" }],
  moduleName: [{ required: true, message: "请输入模块名", trigger: "blur" }],
  entityName: [{ required: true, message: "请输入实体名", trigger: "blur" }],
};

const dialog = reactive({
  visible: false,
  title: "",
});

// 页面风格使用后端持久化字段 genConfigFormData.ui
watch(
  () => genConfigFormData.value.removeTablePrefix,
  (prefix) => {
    const table = genConfigFormData.value.tableName;
    if (!table) return;
    const p = prefix || "";
    const base = table.startsWith(p) ? table.slice(p.length) : table;
    // 将下划线分隔的表名转为帕斯卡命名
    const camel = base
      .split("_")
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join("");
    genConfigFormData.value.entityName = camel;
  }
);

const { copy, copied } = useClipboard();
const code = ref();
const cmRef = ref<CmComponentRef>();
const cmOptions: EditorConfiguration = {
  mode: "text/javascript",
};

const prevBtnText = ref("");
const nextBtnText = ref("下一步，字段配置");
const active = ref(0);
const currentTableName = ref("");
const sortFlag = ref<object>();

// ================= 本地写盘（可选） =================
const supportsFSAccess = typeof (window).showDirectoryPicker === "function";
const outputMode = ref<"zip" | "local">("zip");
const frontendDirHandle = ref<FileSystemDirectoryHandle | null>(null);
const backendDirHandle = ref<FileSystemDirectoryHandle | null>(null);
const frontendDirName = ref("");
const backendDirName = ref("");
// 预览的原始文件列表（用于写盘）
const lastPreviewFiles = ref<{ path: string; fileName: string; content: string }[]>([]);
const needFrontend = computed(() =>
  lastPreviewFiles.value.some((f) => resolveRootForPath(f.path) === "frontend")
);
const needBackend = computed(() =>
  lastPreviewFiles.value.some((f) => resolveRootForPath(f.path) === "backend")
);
const canWriteToLocal = computed(() => {
  if (!lastPreviewFiles.value.length) return false;
  const frontOk = needFrontend.value ? !!frontendDirHandle.value : true;
  const backOk = needBackend.value ? !!backendDirHandle.value : true;
  return frontOk && backOk;
});

// 查询是否全选
const isCheckAllQuery = ref(false);
// 列表是否全选
const isCheckAllList = ref(false);
// 表单是否全选
const isCheckAllForm = ref(false);

watch(active, (val) => {
  if (val === 0) {
    nextBtnText.value = "下一步，字段配置";
  } else if (val === 1) {
    prevBtnText.value = "上一步，基础配置";
    nextBtnText.value = "下一步，确认生成";
  } else if (val === 2) {
    prevBtnText.value = "上一步，字段配置";
    nextBtnText.value = "下载代码";
  }
});

watch(copied, () => {
  if (copied.value) {
    ElMessage.success("复制成功");
  }
});

watch(
  () => genConfigFormData.value.fieldConfigs as FieldConfig[],
  (newVal: FieldConfig[]) => {
    newVal.forEach((fieldConfig) => {
      if (
        fieldConfig.fieldType &&
        fieldConfig.fieldType.includes("Date") &&
        fieldConfig.isShowInQuery === 1
      ) {
        fieldConfig.queryType = QueryTypeEnum.BETWEEN.value as number;
      }
    });
  },
  { deep: true, immediate: true }
);

const initSort = () => {
  if (sortFlag.value) {
    return;
  }
  const table = document.querySelector(".elTableCustom .el-table__body-wrapper tbody");
  sortFlag.value = Sortable.create(<HTMLElement>table, {
    group: "shared",
    animation: 150,
    ghostClass: "sortable-ghost", //拖拽样式
    handle: ".sortable-handle", //拖拽区域
    easing: "cubic-bezier(1, 0, 0, 1)",

    // 结束拖动事件
    onEnd: (item) => {
      setNodeSort(item.oldIndex, item.newIndex);
    },
  });
};

const setNodeSort = (oldIndex: number, newIndex: number) => {
  // 使用arr复制一份表格数组数据
  const arr = Object.assign([], genConfigFormData.value.fieldConfigs);
  const currentRow = arr.splice(oldIndex, 1)[0];
  arr.splice(newIndex, 0, currentRow);
  arr.forEach((item: FieldConfig, index) => {
    item.fieldSort = index + 1;
  });
  genConfigFormData.value.fieldConfigs = [];
  nextTick(async () => {
    genConfigFormData.value.fieldConfigs = arr;
  });
};

/** 上一步 */
function handlePrevClick() {
  if (active.value === 2) {
    //这里需要重新获取一次数据，如果第一次生成代码后，再次点击上一步，数据不重新获取，再次点击下一步，会再次插入数据，导致索引重复报错
    genConfigFormData.value = {
      fieldConfigs: [],
    };
    nextTick(() => {
      loading.value = true;
      GeneratorAPI.getGenConfig(currentTableName.value)
        .then((data) => {
          genConfigFormData.value = data;
        })
        .finally(() => {
          loading.value = false;
        });
    });
    initSort();
  }
  if (active.value-- <= 0) active.value = 0;
}

/** 下一步 */
function handleNextClick() {
  if (active.value === 0) {
    //这里需要校验基础配置
    const { tableName, packageName, businessName, moduleName, entityName } =
      genConfigFormData.value;
    if (!tableName || !packageName || !businessName || !moduleName || !entityName) {
      ElMessage.error("表名、业务名、包名、模块名、实体名不能为空");
      return;
    }
    initSort();
  }
  if (active.value === 1) {
    // 保存生成配置
    const tableName = genConfigFormData.value.tableName;
    if (!tableName) {
      ElMessage.error("表名不能为空");
      return;
    }
    loading.value = true;
    loadingText.value = "代码生成中，请稍后...";
    GeneratorAPI.saveGenConfig(tableName, genConfigFormData.value)
      .then(() => {
        handlePreview(tableName);
      })
      .then(() => {
        if (active.value++ >= 2) active.value = 2;
      })
      .finally(() => {
        loading.value = false;
        loadingText.value = "loading...";
      });
  } else {
    if (active.value++ >= 2) {
      active.value = 2;
    }
    if (active.value === 2) {
      const tableName = genConfigFormData.value.tableName;
      if (!tableName) {
        ElMessage.error("表名不能为空");
        return;
      }
      if (outputMode.value === "zip" || !supportsFSAccess) {
        GeneratorAPI.download(tableName, (genConfigFormData.value.pageType) || "classic");
      }
    }
  }
}

/** 查询 */
function handleQuery() {
  loading.value = true;
  GeneratorAPI.getTablePage(queryParams)
    .then((data) => {
      pageData.value = data.records;
      total.value = data.total;
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 重置查询 */
function handleResetQuery() {
  queryFormRef.value.resetFields();
  queryParams.pageNum = 1;
  handleQuery();
}

/** 打开弹窗 */
async function handleOpenDialog(tableName: string) {
  dialog.visible = true;
  active.value = 0;

  menuOptions.value = await MenuAPI();

  currentTableName.value = tableName;
  // 获取字典数据
    dictOptions.value = await DictAPI();
    loading.value = true;
    GeneratorAPI.getGenConfig(tableName)
      .then((data) => {
        dialog.title = `${tableName} 代码生成`;
        genConfigFormData.value = data;

        checkAllSelected("isShowInQuery", isCheckAllQuery);
        checkAllSelected("isShowInList", isCheckAllList);
        checkAllSelected("isShowInForm", isCheckAllForm);

        // 如果已经配置过，直接跳转到预览页面
        if (genConfigFormData.value.id) {
          active.value = 2;
          handlePreview(tableName);
        } else {
          // 如果没有配置过，跳转到基础配置页面
          active.value = 0;
        }
      })
      .finally(() => {
        loading.value = false;
      });
}

/** 重置配置 */
function handleResetConfig(tableName: string) {
  ElMessageBox.confirm("确定要重置配置吗？", "提示", {
    type: "warning",
  }).then(() => {
    GeneratorAPI.resetGenConfig(tableName).then(() => {
      ElMessage.success("重置成功");
      handleQuery();
    });
  });
}

type FieldConfigKey = "isShowInQuery" | "isShowInList" | "isShowInForm";

/** 全选 */
// 单列全选开关已移除，改为顶部“批量设置”入口；保留方法时会触发未使用告警，故删除。

function bulkSet(key: FieldConfigKey, value: 0 | 1) {
  const list = genConfigFormData.value?.fieldConfigs || [];
  list.forEach((row) => {
    // 只改已有字段，保持响应式
    row[key] = value;
  });
}

const checkAllSelected = (key: keyof FieldConfig, isCheckAllRef) => {
  const fieldConfigs = genConfigFormData.value?.fieldConfigs || [];
  isCheckAllRef.value = fieldConfigs.every((row: FieldConfig) => row[key] === 1);
};

/** 获取生成预览 */
function handlePreview(tableName: string) {
  treeData.value = [];
  GeneratorAPI.getPreviewData(tableName, (genConfigFormData.value.pageType) || "classic")
    .then((data) => {
      dialog.title = `代码生成 ${tableName}`;
      // 组装树形结构完善代码
      const tree = buildTree(data);
      // 缓存原始数据用于写盘
      lastPreviewFiles.value = data || [];
      // 去掉根节点“前后端代码”，直接展示其 children 作为一级目录
      treeData.value = tree?.children ? [...tree.children] : [];

      // 默认选中第一个叶子节点并设置 code 值
      const firstLeafNode = findFirstLeafNode(tree);
      if (firstLeafNode) {
        code.value = firstLeafNode.content || "";
      }
    })
    .catch(() => {
      active.value = 0;
    });
}

/**
 * 递归构建树形结构
 *
 * @param data - 数据数组
 * @returns 树形结构根节点
 */
function buildTree(data: { path: string; fileName: string; content: string }[]): TreeNode {
  // 动态获取根节点
  const root: TreeNode = { label: "前后端代码", children: [] };

  data.forEach((item) => {
    // 将路径分成数组
    const separator = item.path.includes("/") ? "/" : "\\";
    const parts = item.path.split(separator);

    // 定义特殊路径
    const specialPaths = [
      "src" + separator + "main",
      "java",
      genConfigFormData.value.backendAppName,
      genConfigFormData.value.frontendAppName,
      (genConfigFormData.value.packageName + "." + genConfigFormData.value.moduleName).replace(
        /\./g,
        separator
      ),
    ];

    // 检查路径中的特殊部分并合并它们
    const mergedParts: string[] = [];
    let buffer: string[] = [];

    parts.forEach((part) => {
      buffer.push(part);
      const currentPath = buffer.join(separator);
      if (specialPaths.includes(currentPath)) {
        mergedParts.push(currentPath);
        buffer = [];
      }
    });

    // 将 mergedParts 路径中的分隔符\替换为/
    mergedParts.forEach((part, index) => {
      mergedParts[index] = part.replace(/\\/g, "/");
    });

    if (buffer.length > 0) {
      mergedParts.push(...buffer);
    }

    let currentNode = root;

    mergedParts.forEach((part) => {
      // 查找或创建当前部分的子节点
      let node = currentNode.children?.find((child) => child.label === part);
      if (!node) {
        node = { label: part, children: [] };
        currentNode.children?.push(node);
      }
      currentNode = node;
    });

    // 添加文件节点
    currentNode.children?.push({
      label: item.fileName,
      content: item?.content,
    });
  });

  return root;
}

/**
 * 递归查找第一个叶子节点
 * @param node - 树形节点
 * @returns 第一个叶子节点
 */
function findFirstLeafNode(node: TreeNode): TreeNode | null {
  if (!node.children || node.children.length === 0) {
    return node;
  }
  for (const child of node.children) {
    const leafNode = findFirstLeafNode(child);
    if (leafNode) {
      return leafNode;
    }
  }
  return null;
}

/** 文件树节点 Click */
function handleFileTreeNodeClick(data: TreeNode) {
  if (!data.children || data.children.length === 0) {
    code.value = data.content || "";
  }
}

/** 获取文件树节点图标 */
function getFileTreeNodeIcon(label: string) {
  if (label.endsWith(".java")) {
    return "java";
  }
  if (label.endsWith(".html")) {
    return "html";
  }
  if (label.endsWith(".vue")) {
    return "vue";
  }
  if (label.endsWith(".ts")) {
    return "typescript";
  }
  if (label.endsWith(".xml")) {
    return "xml";
  }
  return "file";
}

/** 一键复制 */
const handleCopyCode = () => {
  if (code.value) {
    copy(code.value);
  }
};

// =============== 目录选择与写入 ===============
const pickFrontendDir = async () => {
  try {
    frontendDirHandle.value = await (window).showDirectoryPicker();
    frontendDirName.value = frontendDirHandle.value?.name || "";
    ElMessage.success("前端目录选择成功");
  } catch {
    // 用户取消或浏览器不支持
  }
};

const pickBackendDir = async () => {
  try {
    backendDirHandle.value = await (window).showDirectoryPicker();
    backendDirName.value = backendDirHandle.value?.name || "";
    ElMessage.success("后端目录选择成功");
  } catch {
    // 用户取消或浏览器不支持
  }
};

async function ensureDir(root, path: string[], force = true) {
  let current = root;
  for (const segment of path) {
    try {
      current = await current.getDirectoryHandle(segment, { create: true });
    } catch (err) {
      // 若同名文件阻塞目录创建，尝试强制删除后重建
      if (force && err?.name === "TypeMismatchError") {
        try {
          await current.removeEntry(segment, { recursive: true });
          current = await current.getDirectoryHandle(segment, { create: true });
        } catch {
          throw err;
        }
      } else {
        throw err;
      }
    }
  }
  return current;
}

async function writeFile(dirHandle, filePath: string, content: string) {
  const normalized = filePath.replace(/\\/g, "/");
  const parts = normalized.split("/").filter(Boolean);
  const fileName = parts.pop()!;
  const folderSegments = parts;
  const targetDir = await ensureDir(dirHandle, folderSegments, true);
  let fileHandle;
  try {
    fileHandle = await targetDir.getFileHandle(fileName, { create: true });
  } catch (err) {
    if (err?.name === "TypeMismatchError") {
      // 存在同名目录，尝试删除后重建文件
      try {
        await targetDir.removeEntry(fileName, { recursive: true });
        fileHandle = await targetDir.getFileHandle(fileName, { create: true });
      } catch {
        throw err;
      }
    } else {
      throw err;
    }
  }
  const writable = await fileHandle.createWritable();
  await writable.write(content ?? "");
  await writable.close();
}

async function pathExists(dirHandle, filePath: string): Promise<boolean> {
  try {
    const normalized = filePath.replace(/\\/g, "/");
    const parts = normalized.split("/").filter(Boolean);
    const fileName = parts.pop()!;
    const targetDir = await ensureDir(dirHandle, parts, false);
    await targetDir.getFileHandle(fileName, { create: false });
    return true;
  } catch {
    return false;
  }
}

async function isSameFile(dirHandle, filePath: string, content: string): Promise<boolean> {
  try {
    const normalized = filePath.replace(/\\/g, "/");
    const parts = normalized.split("/").filter(Boolean);
    const fileName = parts.pop()!;
    const targetDir = await ensureDir(dirHandle, parts, false);
    const fileHandle = await targetDir.getFileHandle(fileName, { create: false });
    const file = await fileHandle.getFile();
    const text = await file.text();
    return text === (content ?? "");
  } catch {
    return false;
  }
}

// 将模板中的 path 映射到前端/后端根目录
function resolveRootForPath(p: string) {
  const normalized = p.replace(/\\/g, "/");
  const frontApp = genConfigFormData.value.frontendAppName;
  const backApp = genConfigFormData.value.backendAppName;
  if (
    (backApp && normalized.startsWith(`${backApp}/`)) ||
    normalized.includes("/src/main/") ||
    normalized.startsWith("src/main/") ||
    normalized.startsWith("java/")
  ) {
    return "backend" as const;
  }
  if ((frontApp && normalized.startsWith(`${frontApp}/`)) || normalized.startsWith("src/")) {
    return "frontend" as const;
  }
  // 默认前端
  return "frontend" as const;
}

function stripProjectRoot(p: string) {
  const normalized = p.replace(/\\/g, "/");
  const frontApp = genConfigFormData.value.frontendAppName;
  const backApp = genConfigFormData.value.backendAppName;
  let rel = normalized;
  if (frontApp && normalized.startsWith(`${frontApp}/`)) {
    rel = normalized.slice(frontApp.length + 1);
  } else if (backApp && normalized.startsWith(`${backApp}/`)) {
    rel = normalized.slice(backApp.length + 1);
  } else {
    const idx = normalized.indexOf("/src/");
    if (idx > -1) {
      rel = normalized.slice(idx + 1); // 保留 'src/...'
    } else if (normalized.startsWith("src/")) {
      rel = normalized;
    }
  }
  return rel;
}

const writeGeneratedCode = async () => {
  if (!supportsFSAccess) {
    ElMessage.warning("当前浏览器不支持本地写入，请选择下载ZIP");
    return;
  }
  if (
    (needFrontend.value && !frontendDirHandle.value) ||
    (needBackend.value && !backendDirHandle.value)
  ) {
    ElMessage.warning("请先选择所需的前端/后端目录");
    return;
  }
  if (!lastPreviewFiles.value.length) {
    ElMessage.warning("请先生成预览");
    return;
  }
  loading.value = true;
  const loadingSvc = ElLoading.service({
    lock: true,
    text: "正在写入代码...",
  });
  writeRunning.value = true;
  let frontCount = 0;
  let backCount = 0;
  const failed: string[] = [];
  const files = lastPreviewFiles.value.filter((f) => {
    const root = resolveRootForPath(f.path);
    return writeScope.value === "all" || root === writeScope.value;
  });
  writeProgress.total = files.length;
  writeProgress.done = 0;
  writeProgress.percent = 0;
  writeProgress.current = "";

  const concurrency = 4;
  const queue = files.slice();
  const workers: Promise<void>[] = [];

  async function worker() {
    while (queue.length) {
      const item = queue.shift()!;
      try {
        const root = resolveRootForPath(item.path);
        const relativePath = stripProjectRoot(`${item.path}/${item.fileName}`);
        writeProgress.current = relativePath;
        if (overwriteMode.value === "ifChanged") {
          // 简单差异：已有文件内容与待写内容相同则跳过
          const targetRoot = root === "frontend" ? frontendDirHandle.value : backendDirHandle.value;
          const existsSame = await isSameFile(targetRoot, relativePath, item.content || "");
          if (existsSame) {
            // 视作成功但不写
            writeProgress.done++;
            writeProgress.percent = Math.round((writeProgress.done / writeProgress.total) * 100);
            continue;
          }
        }
        if (overwriteMode.value === "skip") {
          const targetRoot = root === "frontend" ? frontendDirHandle.value : backendDirHandle.value;
          const exists = await pathExists(targetRoot, relativePath);
          if (exists) {
            writeProgress.done++;
            writeProgress.percent = Math.round((writeProgress.done / writeProgress.total) * 100);
            continue;
          }
        }
        if (root === "frontend") {
          await writeFile(frontendDirHandle.value, relativePath, item.content || "");
          frontCount++;
        } else {
          await writeFile(backendDirHandle.value, relativePath, item.content || "");
          backCount++;
        }
      } catch (err) {
        console.error("写入失败:", item.path, err);
        failed.push(item.path);
      } finally {
        writeProgress.done++;
        writeProgress.percent = Math.round((writeProgress.done / writeProgress.total) * 100);
      }
    }
  }

  for (let i = 0; i < concurrency; i++) {
    workers.push(worker());
  }
  await Promise.all(workers);
  loading.value = false;
  loadingSvc.close();
  writeRunning.value = false;
  if (failed.length) {
    ElMessage.warning(
      `部分文件写入失败：${failed.length} 个，成功 前端 ${frontCount} 个/后端 ${backCount} 个。打开控制台查看详情`
    );
  } else {
    ElMessage.success(`写入完成：前端 ${frontCount} 个文件，后端 ${backCount} 个文件`);
  }
};

const writeDialog = reactive({ visible: false });
const frontendDirPath = ref("");
const backendDirPath = ref("");
const writeScope = ref<"all" | "frontend" | "backend">("all");
const overwriteMode = ref<"overwrite" | "skip" | "ifChanged">("overwrite");
const writeProgress = reactive({ total: 0, done: 0, percent: 0, current: "" });
const writeRunning = ref(false);

// 提示文本已取消展示，保留逻辑意义不大，移除。

function openWriteDialog() {
  writeDialog.visible = true;
}

// 同步展示路径
watch(frontendDirName, (v) => (frontendDirPath.value = v));
watch(backendDirName, (v) => (backendDirPath.value = v));

async function confirmWrite() {
  await writeGeneratedCode();
  writeDialog.visible = false;
}

/** 组件挂载后执行 */
onMounted(() => {
  handleQuery();
  cmRef.value?.destroy();
});
</script>
/// <reference types="F:/daima/xuexi/personal/h-boot-admin/node_modules/.vue-global-types/vue_3.5_0.d.ts" />


defineOptions({
    // eslint-disable-next-line vue/multi-word-component-names
    name: "Codegen",
});
import { ref, reactive, computed, watch, onMounted, nextTick, } from 'vue';
import { useClipboard } from '@vueuse/core';
import Sortable from "sortablejs";
import "codemirror/mode/javascript/javascript.js";
import Codemirror from "codemirror-editor-vue3";
import { FormTypeEnum } from "@/api/codegen/form-enum";
import { QueryTypeEnum } from "@/api/codegen/query-enum";
import GeneratorAPI from "@/api/codegen/codegen-api";
import { ElLoading } from "element-plus";
import { listDictType as DictAPI } from '@/api/sys/dict';
import { getMenuTree as MenuAPI } from '@/api/sys/menu';
const treeData = ref([]);
const previewScope = ref("all");
const previewTypeOptions = ["ts", "vue", "java", "xml"];
const previewTypes = ref([...previewTypeOptions]);
const filteredTreeData = computed(() => {
    if (!treeData.value.length)
        return [];
    // 基于原树按 scope/types 过滤叶子节点
    const match = (label, parentPath) => {
        // scope 过滤：根据路径初步判断
        const pathStr = parentPath.join("/");
        if (previewScope.value !== "all") {
            const isBackend = /(^|\/)src\/main\//.test(pathStr) || /(^|\/)java\//.test(pathStr);
            const scopeOfNode = isBackend ? "backend" : "frontend";
            if (scopeOfNode !== previewScope.value)
                return false;
        }
        // 类型过滤：根据后缀
        const ext = label.split(".").pop() || "";
        return previewTypes.value.includes(ext);
    };
    const cloneFilter = (node, parents = []) => {
        if (!node.children || node.children.length === 0) {
            return match(node.label, parents) ? { ...node } : null;
        }
        const nextParents = [...parents, node.label];
        const children = (node.children || [])
            .map((c) => cloneFilter(c, nextParents))
            .filter(Boolean);
        if (!children.length)
            return null;
        return { label: node.label, children };
    };
    const filtered = treeData.value.map((n) => cloneFilter(n)).filter(Boolean);
    return filtered;
});
const queryFormRef = ref();
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
});
const loading = ref(false);
const loadingText = ref("loading...");
const pageData = ref([]);
const total = ref(0);
const formTypeOptions = FormTypeEnum;
const queryTypeOptions = QueryTypeEnum;
const dictOptions = ref();
const menuOptions = ref([]);
const genConfigFormData = ref({
    fieldConfigs: [],
    pageType: "classic",
});
const genConfigFormRules = {
    tableName: [{ required: true, message: "请输入表名", trigger: "blur" }],
    businessName: [{ required: true, message: "请输入业务名", trigger: "blur" }],
    packageName: [{ required: true, message: "请输入主包名", trigger: "blur" }],
    moduleName: [{ required: true, message: "请输入模块名", trigger: "blur" }],
    entityName: [{ required: true, message: "请输入实体名", trigger: "blur" }],
};
const dialog = reactive({
    visible: false,
    title: "",
});
// 页面风格使用后端持久化字段 genConfigFormData.ui
watch(() => genConfigFormData.value.removeTablePrefix, (prefix) => {
    const table = genConfigFormData.value.tableName;
    if (!table)
        return;
    const p = prefix || "";
    const base = table.startsWith(p) ? table.slice(p.length) : table;
    // 将下划线分隔的表名转为帕斯卡命名
    const camel = base
        .split("_")
        .filter(Boolean)
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join("");
    genConfigFormData.value.entityName = camel;
});
const { copy, copied } = useClipboard();
const code = ref();
const cmRef = ref();
const cmOptions = {
    mode: "text/javascript",
};
const prevBtnText = ref("");
const nextBtnText = ref("下一步，字段配置");
const active = ref(0);
const currentTableName = ref("");
const sortFlag = ref();
// ================= 本地写盘（可选） =================
const supportsFSAccess = typeof (window).showDirectoryPicker === "function";
const outputMode = ref("zip");
const frontendDirHandle = ref(null);
const backendDirHandle = ref(null);
const frontendDirName = ref("");
const backendDirName = ref("");
// 预览的原始文件列表（用于写盘）
const lastPreviewFiles = ref([]);
const needFrontend = computed(() => lastPreviewFiles.value.some((f) => resolveRootForPath(f.path) === "frontend"));
const needBackend = computed(() => lastPreviewFiles.value.some((f) => resolveRootForPath(f.path) === "backend"));
const canWriteToLocal = computed(() => {
    if (!lastPreviewFiles.value.length)
        return false;
    const frontOk = needFrontend.value ? !!frontendDirHandle.value : true;
    const backOk = needBackend.value ? !!backendDirHandle.value : true;
    return frontOk && backOk;
});
// 查询是否全选
const isCheckAllQuery = ref(false);
// 列表是否全选
const isCheckAllList = ref(false);
// 表单是否全选
const isCheckAllForm = ref(false);
watch(active, (val) => {
    if (val === 0) {
        nextBtnText.value = "下一步，字段配置";
    }
    else if (val === 1) {
        prevBtnText.value = "上一步，基础配置";
        nextBtnText.value = "下一步，确认生成";
    }
    else if (val === 2) {
        prevBtnText.value = "上一步，字段配置";
        nextBtnText.value = "下载代码";
    }
});
watch(copied, () => {
    if (copied.value) {
        ElMessage.success("复制成功");
    }
});
watch(() => genConfigFormData.value.fieldConfigs, (newVal) => {
    newVal.forEach((fieldConfig) => {
        if (fieldConfig.fieldType &&
            fieldConfig.fieldType.includes("Date") &&
            fieldConfig.isShowInQuery === 1) {
            fieldConfig.queryType = QueryTypeEnum.BETWEEN.value;
        }
    });
}, { deep: true, immediate: true });
const initSort = () => {
    if (sortFlag.value) {
        return;
    }
    const table = document.querySelector(".elTableCustom .el-table__body-wrapper tbody");
    sortFlag.value = Sortable.create(table, {
        group: "shared",
        animation: 150,
        ghostClass: "sortable-ghost", //拖拽样式
        handle: ".sortable-handle", //拖拽区域
        easing: "cubic-bezier(1, 0, 0, 1)",
        // 结束拖动事件
        onEnd: (item) => {
            setNodeSort(item.oldIndex, item.newIndex);
        },
    });
};
const setNodeSort = (oldIndex, newIndex) => {
    // 使用arr复制一份表格数组数据
    const arr = Object.assign([], genConfigFormData.value.fieldConfigs);
    const currentRow = arr.splice(oldIndex, 1)[0];
    arr.splice(newIndex, 0, currentRow);
    arr.forEach((item, index) => {
        item.fieldSort = index + 1;
    });
    genConfigFormData.value.fieldConfigs = [];
    nextTick(async () => {
        genConfigFormData.value.fieldConfigs = arr;
    });
};
/** 上一步 */
function handlePrevClick() {
    if (active.value === 2) {
        //这里需要重新获取一次数据，如果第一次生成代码后，再次点击上一步，数据不重新获取，再次点击下一步，会再次插入数据，导致索引重复报错
        genConfigFormData.value = {
            fieldConfigs: [],
        };
        nextTick(() => {
            loading.value = true;
            GeneratorAPI.getGenConfig(currentTableName.value)
                .then((data) => {
                genConfigFormData.value = data;
            })
                .finally(() => {
                loading.value = false;
            });
        });
        initSort();
    }
    if (active.value-- <= 0)
        active.value = 0;
}
/** 下一步 */
function handleNextClick() {
    if (active.value === 0) {
        //这里需要校验基础配置
        const { tableName, packageName, businessName, moduleName, entityName } = genConfigFormData.value;
        if (!tableName || !packageName || !businessName || !moduleName || !entityName) {
            ElMessage.error("表名、业务名、包名、模块名、实体名不能为空");
            return;
        }
        initSort();
    }
    if (active.value === 1) {
        // 保存生成配置
        const tableName = genConfigFormData.value.tableName;
        if (!tableName) {
            ElMessage.error("表名不能为空");
            return;
        }
        loading.value = true;
        loadingText.value = "代码生成中，请稍后...";
        GeneratorAPI.saveGenConfig(tableName, genConfigFormData.value)
            .then(() => {
            handlePreview(tableName);
        })
            .then(() => {
            if (active.value++ >= 2)
                active.value = 2;
        })
            .finally(() => {
            loading.value = false;
            loadingText.value = "loading...";
        });
    }
    else {
        if (active.value++ >= 2) {
            active.value = 2;
        }
        if (active.value === 2) {
            const tableName = genConfigFormData.value.tableName;
            if (!tableName) {
                ElMessage.error("表名不能为空");
                return;
            }
            if (outputMode.value === "zip" || !supportsFSAccess) {
                GeneratorAPI.download(tableName, (genConfigFormData.value.pageType) || "classic");
            }
        }
    }
}
/** 查询 */
function handleQuery() {
    loading.value = true;
    GeneratorAPI.getTablePage(queryParams)
        .then((data) => {
        pageData.value = data.records;
        total.value = data.total;
    })
        .finally(() => {
        loading.value = false;
    });
}
/** 重置查询 */
function handleResetQuery() {
    queryFormRef.value.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
}
/** 打开弹窗 */
async function handleOpenDialog(tableName) {
    dialog.visible = true;
    active.value = 0;
    menuOptions.value = await MenuAPI();
    currentTableName.value = tableName;
    // 获取字典数据
    dictOptions.value = await DictAPI();
    loading.value = true;
    GeneratorAPI.getGenConfig(tableName)
        .then((data) => {
        dialog.title = `${tableName} 代码生成`;
        genConfigFormData.value = data;
        checkAllSelected("isShowInQuery", isCheckAllQuery);
        checkAllSelected("isShowInList", isCheckAllList);
        checkAllSelected("isShowInForm", isCheckAllForm);
        // 如果已经配置过，直接跳转到预览页面
        if (genConfigFormData.value.id) {
            active.value = 2;
            handlePreview(tableName);
        }
        else {
            // 如果没有配置过，跳转到基础配置页面
            active.value = 0;
        }
    })
        .finally(() => {
        loading.value = false;
    });
}
/** 重置配置 */
function handleResetConfig(tableName) {
    ElMessageBox.confirm("确定要重置配置吗？", "提示", {
        type: "warning",
    }).then(() => {
        GeneratorAPI.resetGenConfig(tableName).then(() => {
            ElMessage.success("重置成功");
            handleQuery();
        });
    });
}
/** 全选 */
// 单列全选开关已移除，改为顶部“批量设置”入口；保留方法时会触发未使用告警，故删除。
function bulkSet(key, value) {
    const list = genConfigFormData.value?.fieldConfigs || [];
    list.forEach((row) => {
        // 只改已有字段，保持响应式
        row[key] = value;
    });
}
const checkAllSelected = (key, isCheckAllRef) => {
    const fieldConfigs = genConfigFormData.value?.fieldConfigs || [];
    isCheckAllRef.value = fieldConfigs.every((row) => row[key] === 1);
};
/** 获取生成预览 */
function handlePreview(tableName) {
    treeData.value = [];
    GeneratorAPI.getPreviewData(tableName, (genConfigFormData.value.pageType) || "classic")
        .then((data) => {
        dialog.title = `代码生成 ${tableName}`;
        // 组装树形结构完善代码
        const tree = buildTree(data);
        // 缓存原始数据用于写盘
        lastPreviewFiles.value = data || [];
        // 去掉根节点“前后端代码”，直接展示其 children 作为一级目录
        treeData.value = tree?.children ? [...tree.children] : [];
        // 默认选中第一个叶子节点并设置 code 值
        const firstLeafNode = findFirstLeafNode(tree);
        if (firstLeafNode) {
            code.value = firstLeafNode.content || "";
        }
    })
        .catch(() => {
        active.value = 0;
    });
}
/**
 * 递归构建树形结构
 *
 * @param data - 数据数组
 * @returns 树形结构根节点
 */
function buildTree(data) {
    // 动态获取根节点
    const root = { label: "前后端代码", children: [] };
    data.forEach((item) => {
        // 将路径分成数组
        const separator = item.path.includes("/") ? "/" : "\\";
        const parts = item.path.split(separator);
        // 定义特殊路径
        const specialPaths = [
            "src" + separator + "main",
            "java",
            genConfigFormData.value.backendAppName,
            genConfigFormData.value.frontendAppName,
            (genConfigFormData.value.packageName + "." + genConfigFormData.value.moduleName).replace(/\./g, separator),
        ];
        // 检查路径中的特殊部分并合并它们
        const mergedParts = [];
        let buffer = [];
        parts.forEach((part) => {
            buffer.push(part);
            const currentPath = buffer.join(separator);
            if (specialPaths.includes(currentPath)) {
                mergedParts.push(currentPath);
                buffer = [];
            }
        });
        // 将 mergedParts 路径中的分隔符\替换为/
        mergedParts.forEach((part, index) => {
            mergedParts[index] = part.replace(/\\/g, "/");
        });
        if (buffer.length > 0) {
            mergedParts.push(...buffer);
        }
        let currentNode = root;
        mergedParts.forEach((part) => {
            // 查找或创建当前部分的子节点
            let node = currentNode.children?.find((child) => child.label === part);
            if (!node) {
                node = { label: part, children: [] };
                currentNode.children?.push(node);
            }
            currentNode = node;
        });
        // 添加文件节点
        currentNode.children?.push({
            label: item.fileName,
            content: item?.content,
        });
    });
    return root;
}
/**
 * 递归查找第一个叶子节点
 * @param node - 树形节点
 * @returns 第一个叶子节点
 */
function findFirstLeafNode(node) {
    if (!node.children || node.children.length === 0) {
        return node;
    }
    for (const child of node.children) {
        const leafNode = findFirstLeafNode(child);
        if (leafNode) {
            return leafNode;
        }
    }
    return null;
}
/** 文件树节点 Click */
function handleFileTreeNodeClick(data) {
    if (!data.children || data.children.length === 0) {
        code.value = data.content || "";
    }
}
/** 获取文件树节点图标 */
function getFileTreeNodeIcon(label) {
    if (label.endsWith(".java")) {
        return "java";
    }
    if (label.endsWith(".html")) {
        return "html";
    }
    if (label.endsWith(".vue")) {
        return "vue";
    }
    if (label.endsWith(".ts")) {
        return "typescript";
    }
    if (label.endsWith(".xml")) {
        return "xml";
    }
    return "file";
}
/** 一键复制 */
const handleCopyCode = () => {
    if (code.value) {
        copy(code.value);
    }
};
// =============== 目录选择与写入 ===============
const pickFrontendDir = async () => {
    try {
        frontendDirHandle.value = await (window).showDirectoryPicker();
        frontendDirName.value = frontendDirHandle.value?.name || "";
        ElMessage.success("前端目录选择成功");
    }
    catch {
        // 用户取消或浏览器不支持
    }
};
const pickBackendDir = async () => {
    try {
        backendDirHandle.value = await (window).showDirectoryPicker();
        backendDirName.value = backendDirHandle.value?.name || "";
        ElMessage.success("后端目录选择成功");
    }
    catch {
        // 用户取消或浏览器不支持
    }
};
async function ensureDir(root, path, force = true) {
    let current = root;
    for (const segment of path) {
        try {
            current = await current.getDirectoryHandle(segment, { create: true });
        }
        catch (err) {
            // 若同名文件阻塞目录创建，尝试强制删除后重建
            if (force && err?.name === "TypeMismatchError") {
                try {
                    await current.removeEntry(segment, { recursive: true });
                    current = await current.getDirectoryHandle(segment, { create: true });
                }
                catch {
                    throw err;
                }
            }
            else {
                throw err;
            }
        }
    }
    return current;
}
async function writeFile(dirHandle, filePath, content) {
    const normalized = filePath.replace(/\\/g, "/");
    const parts = normalized.split("/").filter(Boolean);
    const fileName = parts.pop();
    const folderSegments = parts;
    const targetDir = await ensureDir(dirHandle, folderSegments, true);
    let fileHandle;
    try {
        fileHandle = await targetDir.getFileHandle(fileName, { create: true });
    }
    catch (err) {
        if (err?.name === "TypeMismatchError") {
            // 存在同名目录，尝试删除后重建文件
            try {
                await targetDir.removeEntry(fileName, { recursive: true });
                fileHandle = await targetDir.getFileHandle(fileName, { create: true });
            }
            catch {
                throw err;
            }
        }
        else {
            throw err;
        }
    }
    const writable = await fileHandle.createWritable();
    await writable.write(content ?? "");
    await writable.close();
}
async function pathExists(dirHandle, filePath) {
    try {
        const normalized = filePath.replace(/\\/g, "/");
        const parts = normalized.split("/").filter(Boolean);
        const fileName = parts.pop();
        const targetDir = await ensureDir(dirHandle, parts, false);
        await targetDir.getFileHandle(fileName, { create: false });
        return true;
    }
    catch {
        return false;
    }
}
async function isSameFile(dirHandle, filePath, content) {
    try {
        const normalized = filePath.replace(/\\/g, "/");
        const parts = normalized.split("/").filter(Boolean);
        const fileName = parts.pop();
        const targetDir = await ensureDir(dirHandle, parts, false);
        const fileHandle = await targetDir.getFileHandle(fileName, { create: false });
        const file = await fileHandle.getFile();
        const text = await file.text();
        return text === (content ?? "");
    }
    catch {
        return false;
    }
}
// 将模板中的 path 映射到前端/后端根目录
function resolveRootForPath(p) {
    const normalized = p.replace(/\\/g, "/");
    const frontApp = genConfigFormData.value.frontendAppName;
    const backApp = genConfigFormData.value.backendAppName;
    if ((backApp && normalized.startsWith(`${backApp}/`)) ||
        normalized.includes("/src/main/") ||
        normalized.startsWith("src/main/") ||
        normalized.startsWith("java/")) {
        return "backend";
    }
    if ((frontApp && normalized.startsWith(`${frontApp}/`)) || normalized.startsWith("src/")) {
        return "frontend";
    }
    // 默认前端
    return "frontend";
}
function stripProjectRoot(p) {
    const normalized = p.replace(/\\/g, "/");
    const frontApp = genConfigFormData.value.frontendAppName;
    const backApp = genConfigFormData.value.backendAppName;
    let rel = normalized;
    if (frontApp && normalized.startsWith(`${frontApp}/`)) {
        rel = normalized.slice(frontApp.length + 1);
    }
    else if (backApp && normalized.startsWith(`${backApp}/`)) {
        rel = normalized.slice(backApp.length + 1);
    }
    else {
        const idx = normalized.indexOf("/src/");
        if (idx > -1) {
            rel = normalized.slice(idx + 1); // 保留 'src/...'
        }
        else if (normalized.startsWith("src/")) {
            rel = normalized;
        }
    }
    return rel;
}
const writeGeneratedCode = async () => {
    if (!supportsFSAccess) {
        ElMessage.warning("当前浏览器不支持本地写入，请选择下载ZIP");
        return;
    }
    if ((needFrontend.value && !frontendDirHandle.value) ||
        (needBackend.value && !backendDirHandle.value)) {
        ElMessage.warning("请先选择所需的前端/后端目录");
        return;
    }
    if (!lastPreviewFiles.value.length) {
        ElMessage.warning("请先生成预览");
        return;
    }
    loading.value = true;
    const loadingSvc = ElLoading.service({
        lock: true,
        text: "正在写入代码...",
    });
    writeRunning.value = true;
    let frontCount = 0;
    let backCount = 0;
    const failed = [];
    const files = lastPreviewFiles.value.filter((f) => {
        const root = resolveRootForPath(f.path);
        return writeScope.value === "all" || root === writeScope.value;
    });
    writeProgress.total = files.length;
    writeProgress.done = 0;
    writeProgress.percent = 0;
    writeProgress.current = "";
    const concurrency = 4;
    const queue = files.slice();
    const workers = [];
    async function worker() {
        while (queue.length) {
            const item = queue.shift();
            try {
                const root = resolveRootForPath(item.path);
                const relativePath = stripProjectRoot(`${item.path}/${item.fileName}`);
                writeProgress.current = relativePath;
                if (overwriteMode.value === "ifChanged") {
                    // 简单差异：已有文件内容与待写内容相同则跳过
                    const targetRoot = root === "frontend" ? frontendDirHandle.value : backendDirHandle.value;
                    const existsSame = await isSameFile(targetRoot, relativePath, item.content || "");
                    if (existsSame) {
                        // 视作成功但不写
                        writeProgress.done++;
                        writeProgress.percent = Math.round((writeProgress.done / writeProgress.total) * 100);
                        continue;
                    }
                }
                if (overwriteMode.value === "skip") {
                    const targetRoot = root === "frontend" ? frontendDirHandle.value : backendDirHandle.value;
                    const exists = await pathExists(targetRoot, relativePath);
                    if (exists) {
                        writeProgress.done++;
                        writeProgress.percent = Math.round((writeProgress.done / writeProgress.total) * 100);
                        continue;
                    }
                }
                if (root === "frontend") {
                    await writeFile(frontendDirHandle.value, relativePath, item.content || "");
                    frontCount++;
                }
                else {
                    await writeFile(backendDirHandle.value, relativePath, item.content || "");
                    backCount++;
                }
            }
            catch (err) {
                console.error("写入失败:", item.path, err);
                failed.push(item.path);
            }
            finally {
                writeProgress.done++;
                writeProgress.percent = Math.round((writeProgress.done / writeProgress.total) * 100);
            }
        }
    }
    for (let i = 0; i < concurrency; i++) {
        workers.push(worker());
    }
    await Promise.all(workers);
    loading.value = false;
    loadingSvc.close();
    writeRunning.value = false;
    if (failed.length) {
        ElMessage.warning(`部分文件写入失败：${failed.length} 个，成功 前端 ${frontCount} 个/后端 ${backCount} 个。打开控制台查看详情`);
    }
    else {
        ElMessage.success(`写入完成：前端 ${frontCount} 个文件，后端 ${backCount} 个文件`);
    }
};
const writeDialog = reactive({ visible: false });
const frontendDirPath = ref("");
const backendDirPath = ref("");
const writeScope = ref("all");
const overwriteMode = ref("overwrite");
const writeProgress = reactive({ total: 0, done: 0, percent: 0, current: "" });
const writeRunning = ref(false);
// 提示文本已取消展示，保留逻辑意义不大，移除。
function openWriteDialog() {
    writeDialog.visible = true;
}
// 同步展示路径
watch(frontendDirName, (v) => (frontendDirPath.value = v));
watch(backendDirName, (v) => (backendDirPath.value = v));
async function confirmWrite() {
    await writeGeneratedCode();
    writeDialog.visible = false;
}
/** 组件挂载后执行 */
onMounted(() => {
    handleQuery();
    cmRef.value?.destroy();
});
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "app-container" },
});
/** @type {__VLS_StyleScopedClasses['app-container']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "search-container" },
});
/** @type {__VLS_StyleScopedClasses['search-container']} */ ;
const __VLS_0 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}));
const __VLS_2 = __VLS_1({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_7 } = __VLS_3.slots;
const __VLS_8 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
    prop: "keywords",
    label: "关键字",
}));
const __VLS_10 = __VLS_9({
    prop: "keywords",
    label: "关键字",
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
const { default: __VLS_13 } = __VLS_11.slots;
const __VLS_14 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.keywords),
    placeholder: "表名",
    clearable: true,
}));
const __VLS_16 = __VLS_15({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.keywords),
    placeholder: "表名",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
let __VLS_19;
const __VLS_20 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, queryParams, handleQuery,];
var __VLS_17;
var __VLS_18;
// @ts-ignore
[];
var __VLS_11;
const __VLS_22 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
    ...{ class: "search-buttons" },
}));
const __VLS_24 = __VLS_23({
    ...{ class: "search-buttons" },
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
/** @type {__VLS_StyleScopedClasses['search-buttons']} */ ;
const { default: __VLS_27 } = __VLS_25.slots;
const __VLS_28 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_30 = __VLS_29({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
let __VLS_33;
const __VLS_34 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_35 } = __VLS_31.slots;
{
    const { icon: __VLS_36 } = __VLS_31.slots;
    const __VLS_37 = {}.Search;
    /** @type {[typeof ___VLS_components.Search, ]} */ ;
    // @ts-ignore
    Search;
    // @ts-ignore
    const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({}));
    const __VLS_39 = __VLS_38({}, ...__VLS_functionalComponentArgsRest(__VLS_38));
    // @ts-ignore
    [handleQuery,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_31;
var __VLS_32;
const __VLS_43 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_44 = __VLS_asFunctionalComponent(__VLS_43, new __VLS_43({
    ...{ 'onClick': {} },
}));
const __VLS_45 = __VLS_44({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_44));
let __VLS_48;
const __VLS_49 = ({ click: {} },
    { onClick: (__VLS_ctx.handleResetQuery) });
const { default: __VLS_50 } = __VLS_46.slots;
{
    const { icon: __VLS_51 } = __VLS_46.slots;
    const __VLS_52 = {}.Refresh;
    /** @type {[typeof ___VLS_components.Refresh, ]} */ ;
    // @ts-ignore
    Refresh;
    // @ts-ignore
    const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({}));
    const __VLS_54 = __VLS_53({}, ...__VLS_functionalComponentArgsRest(__VLS_53));
    // @ts-ignore
    [handleResetQuery,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_46;
var __VLS_47;
// @ts-ignore
[];
var __VLS_25;
// @ts-ignore
[];
var __VLS_3;
const __VLS_58 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
    shadow: "hover",
    ...{ class: "table-card" },
}));
const __VLS_60 = __VLS_59({
    shadow: "hover",
    ...{ class: "table-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
/** @type {__VLS_StyleScopedClasses['table-card']} */ ;
const { default: __VLS_63 } = __VLS_61.slots;
const __VLS_64 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    height: "calc(100vh - 210px)",
    highlightCurrentRow: true,
    border: true,
    ...{ class: "data-table__content" },
}));
const __VLS_66 = __VLS_65({
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    height: "calc(100vh - 210px)",
    highlightCurrentRow: true,
    border: true,
    ...{ class: "data-table__content" },
}, ...__VLS_functionalComponentArgsRest(__VLS_65));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_69 = {};
/** @type {__VLS_StyleScopedClasses['data-table__content']} */ ;
const { default: __VLS_71 } = __VLS_67.slots;
const __VLS_72 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_74 = __VLS_73({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
// @ts-ignore
[pageData, vLoading, loading,];
const __VLS_78 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    label: "表名",
    prop: "tableName",
    minWidth: "100",
}));
const __VLS_80 = __VLS_79({
    label: "表名",
    prop: "tableName",
    minWidth: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
// @ts-ignore
[];
const __VLS_84 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    label: "描述",
    prop: "tableComment",
    width: "200",
}));
const __VLS_86 = __VLS_85({
    label: "描述",
    prop: "tableComment",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
// @ts-ignore
[];
const __VLS_90 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    label: "存储引擎",
    align: "center",
    prop: "engine",
}));
const __VLS_92 = __VLS_91({
    label: "存储引擎",
    align: "center",
    prop: "engine",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
// @ts-ignore
[];
const __VLS_96 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    label: "排序规则",
    align: "center",
    prop: "tableCollation",
}));
const __VLS_98 = __VLS_97({
    label: "排序规则",
    align: "center",
    prop: "tableCollation",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
// @ts-ignore
[];
const __VLS_102 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    label: "创建时间",
    align: "center",
    prop: "createTime",
}));
const __VLS_104 = __VLS_103({
    label: "创建时间",
    align: "center",
    prop: "createTime",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
// @ts-ignore
[];
const __VLS_108 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    fixed: "right",
    label: "操作",
    width: "200",
}));
const __VLS_110 = __VLS_109({
    fixed: "right",
    label: "操作",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
const { default: __VLS_113 } = __VLS_111.slots;
{
    const { default: __VLS_114 } = __VLS_111.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_114);
    const __VLS_115 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_116 = __VLS_asFunctionalComponent(__VLS_115, new __VLS_115({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
    }));
    const __VLS_117 = __VLS_116({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_116));
    let __VLS_120;
    const __VLS_121 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleOpenDialog(scope.row.tableName);
                // @ts-ignore
                [handleOpenDialog,];
            } });
    const { default: __VLS_122 } = __VLS_118.slots;
    {
        const { icon: __VLS_123 } = __VLS_118.slots;
        const __VLS_124 = {}.MagicStick;
        /** @type {[typeof ___VLS_components.MagicStick, ]} */ ;
        // @ts-ignore
        MagicStick;
        // @ts-ignore
        const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({}));
        const __VLS_126 = __VLS_125({}, ...__VLS_functionalComponentArgsRest(__VLS_125));
        // @ts-ignore
        [];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_118;
    var __VLS_119;
    if (scope.row.isConfigured === 1) {
        const __VLS_130 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_131 = __VLS_asFunctionalComponent(__VLS_130, new __VLS_130({
            ...{ 'onClick': {} },
            type: "danger",
            size: "small",
            link: true,
        }));
        const __VLS_132 = __VLS_131({
            ...{ 'onClick': {} },
            type: "danger",
            size: "small",
            link: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_131));
        let __VLS_135;
        const __VLS_136 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.isConfigured === 1))
                        return;
                    __VLS_ctx.handleResetConfig(scope.row.tableName);
                    // @ts-ignore
                    [handleResetConfig,];
                } });
        const { default: __VLS_137 } = __VLS_133.slots;
        {
            const { icon: __VLS_138 } = __VLS_133.slots;
            const __VLS_139 = {}.RefreshLeft;
            /** @type {[typeof ___VLS_components.RefreshLeft, ]} */ ;
            // @ts-ignore
            RefreshLeft;
            // @ts-ignore
            const __VLS_140 = __VLS_asFunctionalComponent(__VLS_139, new __VLS_139({}));
            const __VLS_141 = __VLS_140({}, ...__VLS_functionalComponentArgsRest(__VLS_140));
            // @ts-ignore
            [];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_133;
        var __VLS_134;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_111;
// @ts-ignore
[];
var __VLS_67;
const __VLS_145 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_146 = __VLS_asFunctionalComponent(__VLS_145, new __VLS_145({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}));
const __VLS_147 = __VLS_146({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_146));
let __VLS_150;
const __VLS_151 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.handleQuery(); }) });
const __VLS_152 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.handleQuery(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, handleQuery, handleQuery, total, disabled, background,];
var __VLS_148;
var __VLS_149;
// @ts-ignore
[];
var __VLS_61;
const __VLS_154 = {}.ElDrawer;
/** @type {[typeof ___VLS_components.ElDrawer, typeof ___VLS_components.elDrawer, typeof ___VLS_components.ElDrawer, typeof ___VLS_components.elDrawer, ]} */ ;
// @ts-ignore
ElDrawer;
// @ts-ignore
const __VLS_155 = __VLS_asFunctionalComponent(__VLS_154, new __VLS_154({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    size: "80%",
}));
const __VLS_156 = __VLS_155({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    size: "80%",
}, ...__VLS_functionalComponentArgsRest(__VLS_155));
let __VLS_159;
const __VLS_160 = ({ close: {} },
    { onClose: (...[$event]) => {
            __VLS_ctx.dialog.visible = false;
            // @ts-ignore
            [dialog, dialog, dialog,];
        } });
const { default: __VLS_161 } = __VLS_157.slots;
const __VLS_162 = {}.ElSteps;
/** @type {[typeof ___VLS_components.ElSteps, typeof ___VLS_components.elSteps, typeof ___VLS_components.ElSteps, typeof ___VLS_components.elSteps, ]} */ ;
// @ts-ignore
ElSteps;
// @ts-ignore
const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
    active: (__VLS_ctx.active),
    alignCenter: true,
    finishStatus: "success",
    simple: true,
}));
const __VLS_164 = __VLS_163({
    active: (__VLS_ctx.active),
    alignCenter: true,
    finishStatus: "success",
    simple: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_163));
const { default: __VLS_167 } = __VLS_165.slots;
const __VLS_168 = {}.ElStep;
/** @type {[typeof ___VLS_components.ElStep, typeof ___VLS_components.elStep, ]} */ ;
// @ts-ignore
ElStep;
// @ts-ignore
const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
    title: "基础配置",
}));
const __VLS_170 = __VLS_169({
    title: "基础配置",
}, ...__VLS_functionalComponentArgsRest(__VLS_169));
// @ts-ignore
[active,];
const __VLS_174 = {}.ElStep;
/** @type {[typeof ___VLS_components.ElStep, typeof ___VLS_components.elStep, ]} */ ;
// @ts-ignore
ElStep;
// @ts-ignore
const __VLS_175 = __VLS_asFunctionalComponent(__VLS_174, new __VLS_174({
    title: "字段配置",
}));
const __VLS_176 = __VLS_175({
    title: "字段配置",
}, ...__VLS_functionalComponentArgsRest(__VLS_175));
// @ts-ignore
[];
const __VLS_180 = {}.ElStep;
/** @type {[typeof ___VLS_components.ElStep, typeof ___VLS_components.elStep, ]} */ ;
// @ts-ignore
ElStep;
// @ts-ignore
const __VLS_181 = __VLS_asFunctionalComponent(__VLS_180, new __VLS_180({
    title: "预览生成",
}));
const __VLS_182 = __VLS_181({
    title: "预览生成",
}, ...__VLS_functionalComponentArgsRest(__VLS_181));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_165;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mt-5" },
});
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
const __VLS_186 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_187 = __VLS_asFunctionalComponent(__VLS_186, new __VLS_186({
    model: (__VLS_ctx.genConfigFormData),
    labelWidth: (100),
    rules: (__VLS_ctx.genConfigFormRules),
}));
const __VLS_188 = __VLS_187({
    model: (__VLS_ctx.genConfigFormData),
    labelWidth: (100),
    rules: (__VLS_ctx.genConfigFormRules),
}, ...__VLS_functionalComponentArgsRest(__VLS_187));
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.active == 0) }, null, null);
const { default: __VLS_191 } = __VLS_189.slots;
const __VLS_192 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_193 = __VLS_asFunctionalComponent(__VLS_192, new __VLS_192({}));
const __VLS_194 = __VLS_193({}, ...__VLS_functionalComponentArgsRest(__VLS_193));
const { default: __VLS_197 } = __VLS_195.slots;
const __VLS_198 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_199 = __VLS_asFunctionalComponent(__VLS_198, new __VLS_198({
    span: (12),
}));
const __VLS_200 = __VLS_199({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_199));
const { default: __VLS_203 } = __VLS_201.slots;
const __VLS_204 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_205 = __VLS_asFunctionalComponent(__VLS_204, new __VLS_204({
    label: "表名",
    prop: "tableName",
}));
const __VLS_206 = __VLS_205({
    label: "表名",
    prop: "tableName",
}, ...__VLS_functionalComponentArgsRest(__VLS_205));
const { default: __VLS_209 } = __VLS_207.slots;
const __VLS_210 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_211 = __VLS_asFunctionalComponent(__VLS_210, new __VLS_210({
    modelValue: (__VLS_ctx.genConfigFormData.tableName),
    readonly: true,
}));
const __VLS_212 = __VLS_211({
    modelValue: (__VLS_ctx.genConfigFormData.tableName),
    readonly: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_211));
// @ts-ignore
[active, genConfigFormData, genConfigFormData, genConfigFormRules,];
// @ts-ignore
[];
var __VLS_207;
// @ts-ignore
[];
var __VLS_201;
const __VLS_216 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_217 = __VLS_asFunctionalComponent(__VLS_216, new __VLS_216({
    span: (12),
}));
const __VLS_218 = __VLS_217({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_217));
const { default: __VLS_221 } = __VLS_219.slots;
const __VLS_222 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_223 = __VLS_asFunctionalComponent(__VLS_222, new __VLS_222({
    label: "业务名",
    prop: "businessName",
}));
const __VLS_224 = __VLS_223({
    label: "业务名",
    prop: "businessName",
}, ...__VLS_functionalComponentArgsRest(__VLS_223));
const { default: __VLS_227 } = __VLS_225.slots;
const __VLS_228 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_229 = __VLS_asFunctionalComponent(__VLS_228, new __VLS_228({
    modelValue: (__VLS_ctx.genConfigFormData.businessName),
    placeholder: "用户",
}));
const __VLS_230 = __VLS_229({
    modelValue: (__VLS_ctx.genConfigFormData.businessName),
    placeholder: "用户",
}, ...__VLS_functionalComponentArgsRest(__VLS_229));
// @ts-ignore
[genConfigFormData,];
// @ts-ignore
[];
var __VLS_225;
// @ts-ignore
[];
var __VLS_219;
// @ts-ignore
[];
var __VLS_195;
const __VLS_234 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_235 = __VLS_asFunctionalComponent(__VLS_234, new __VLS_234({}));
const __VLS_236 = __VLS_235({}, ...__VLS_functionalComponentArgsRest(__VLS_235));
const { default: __VLS_239 } = __VLS_237.slots;
const __VLS_240 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_241 = __VLS_asFunctionalComponent(__VLS_240, new __VLS_240({
    span: (12),
}));
const __VLS_242 = __VLS_241({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_241));
const { default: __VLS_245 } = __VLS_243.slots;
const __VLS_246 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_247 = __VLS_asFunctionalComponent(__VLS_246, new __VLS_246({
    label: "主包名",
    prop: "packageName",
}));
const __VLS_248 = __VLS_247({
    label: "主包名",
    prop: "packageName",
}, ...__VLS_functionalComponentArgsRest(__VLS_247));
const { default: __VLS_251 } = __VLS_249.slots;
const __VLS_252 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_253 = __VLS_asFunctionalComponent(__VLS_252, new __VLS_252({
    modelValue: (__VLS_ctx.genConfigFormData.packageName),
    placeholder: "com.youlai.boot",
}));
const __VLS_254 = __VLS_253({
    modelValue: (__VLS_ctx.genConfigFormData.packageName),
    placeholder: "com.youlai.boot",
}, ...__VLS_functionalComponentArgsRest(__VLS_253));
// @ts-ignore
[genConfigFormData,];
// @ts-ignore
[];
var __VLS_249;
// @ts-ignore
[];
var __VLS_243;
const __VLS_258 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_259 = __VLS_asFunctionalComponent(__VLS_258, new __VLS_258({
    span: (12),
}));
const __VLS_260 = __VLS_259({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_259));
const { default: __VLS_263 } = __VLS_261.slots;
const __VLS_264 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_265 = __VLS_asFunctionalComponent(__VLS_264, new __VLS_264({
    label: "模块名",
    prop: "moduleName",
}));
const __VLS_266 = __VLS_265({
    label: "模块名",
    prop: "moduleName",
}, ...__VLS_functionalComponentArgsRest(__VLS_265));
const { default: __VLS_269 } = __VLS_267.slots;
const __VLS_270 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_271 = __VLS_asFunctionalComponent(__VLS_270, new __VLS_270({
    modelValue: (__VLS_ctx.genConfigFormData.moduleName),
    placeholder: "system",
}));
const __VLS_272 = __VLS_271({
    modelValue: (__VLS_ctx.genConfigFormData.moduleName),
    placeholder: "system",
}, ...__VLS_functionalComponentArgsRest(__VLS_271));
// @ts-ignore
[genConfigFormData,];
// @ts-ignore
[];
var __VLS_267;
// @ts-ignore
[];
var __VLS_261;
// @ts-ignore
[];
var __VLS_237;
const __VLS_276 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_277 = __VLS_asFunctionalComponent(__VLS_276, new __VLS_276({}));
const __VLS_278 = __VLS_277({}, ...__VLS_functionalComponentArgsRest(__VLS_277));
const { default: __VLS_281 } = __VLS_279.slots;
const __VLS_282 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_283 = __VLS_asFunctionalComponent(__VLS_282, new __VLS_282({
    span: (12),
}));
const __VLS_284 = __VLS_283({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_283));
const { default: __VLS_287 } = __VLS_285.slots;
const __VLS_288 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_289 = __VLS_asFunctionalComponent(__VLS_288, new __VLS_288({
    label: "实体名",
    prop: "entityName",
}));
const __VLS_290 = __VLS_289({
    label: "实体名",
    prop: "entityName",
}, ...__VLS_functionalComponentArgsRest(__VLS_289));
const { default: __VLS_293 } = __VLS_291.slots;
const __VLS_294 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_295 = __VLS_asFunctionalComponent(__VLS_294, new __VLS_294({
    modelValue: (__VLS_ctx.genConfigFormData.entityName),
    placeholder: "User",
}));
const __VLS_296 = __VLS_295({
    modelValue: (__VLS_ctx.genConfigFormData.entityName),
    placeholder: "User",
}, ...__VLS_functionalComponentArgsRest(__VLS_295));
// @ts-ignore
[genConfigFormData,];
// @ts-ignore
[];
var __VLS_291;
// @ts-ignore
[];
var __VLS_285;
const __VLS_300 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_301 = __VLS_asFunctionalComponent(__VLS_300, new __VLS_300({
    span: (12),
}));
const __VLS_302 = __VLS_301({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_301));
const { default: __VLS_305 } = __VLS_303.slots;
const __VLS_306 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_307 = __VLS_asFunctionalComponent(__VLS_306, new __VLS_306({
    label: "作者",
}));
const __VLS_308 = __VLS_307({
    label: "作者",
}, ...__VLS_functionalComponentArgsRest(__VLS_307));
const { default: __VLS_311 } = __VLS_309.slots;
const __VLS_312 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_313 = __VLS_asFunctionalComponent(__VLS_312, new __VLS_312({
    modelValue: (__VLS_ctx.genConfigFormData.author),
    placeholder: "youlai",
}));
const __VLS_314 = __VLS_313({
    modelValue: (__VLS_ctx.genConfigFormData.author),
    placeholder: "youlai",
}, ...__VLS_functionalComponentArgsRest(__VLS_313));
// @ts-ignore
[genConfigFormData,];
// @ts-ignore
[];
var __VLS_309;
// @ts-ignore
[];
var __VLS_303;
// @ts-ignore
[];
var __VLS_279;
const __VLS_318 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_319 = __VLS_asFunctionalComponent(__VLS_318, new __VLS_318({}));
const __VLS_320 = __VLS_319({}, ...__VLS_functionalComponentArgsRest(__VLS_319));
const { default: __VLS_323 } = __VLS_321.slots;
const __VLS_324 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_325 = __VLS_asFunctionalComponent(__VLS_324, new __VLS_324({
    span: (12),
}));
const __VLS_326 = __VLS_325({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_325));
const { default: __VLS_329 } = __VLS_327.slots;
const __VLS_330 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_331 = __VLS_asFunctionalComponent(__VLS_330, new __VLS_330({
    label: "移除表前缀",
}));
const __VLS_332 = __VLS_331({
    label: "移除表前缀",
}, ...__VLS_functionalComponentArgsRest(__VLS_331));
const { default: __VLS_335 } = __VLS_333.slots;
const __VLS_336 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_337 = __VLS_asFunctionalComponent(__VLS_336, new __VLS_336({
    modelValue: (__VLS_ctx.genConfigFormData.removeTablePrefix),
    placeholder: "如: sys_",
}));
const __VLS_338 = __VLS_337({
    modelValue: (__VLS_ctx.genConfigFormData.removeTablePrefix),
    placeholder: "如: sys_",
}, ...__VLS_functionalComponentArgsRest(__VLS_337));
// @ts-ignore
[genConfigFormData,];
// @ts-ignore
[];
var __VLS_333;
// @ts-ignore
[];
var __VLS_327;
const __VLS_342 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_343 = __VLS_asFunctionalComponent(__VLS_342, new __VLS_342({
    span: (12),
}));
const __VLS_344 = __VLS_343({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_343));
const { default: __VLS_347 } = __VLS_345.slots;
const __VLS_348 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_349 = __VLS_asFunctionalComponent(__VLS_348, new __VLS_348({
    label: "页面类型",
}));
const __VLS_350 = __VLS_349({
    label: "页面类型",
}, ...__VLS_functionalComponentArgsRest(__VLS_349));
const { default: __VLS_353 } = __VLS_351.slots;
const __VLS_354 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_355 = __VLS_asFunctionalComponent(__VLS_354, new __VLS_354({
    modelValue: (__VLS_ctx.genConfigFormData.pageType),
}));
const __VLS_356 = __VLS_355({
    modelValue: (__VLS_ctx.genConfigFormData.pageType),
}, ...__VLS_functionalComponentArgsRest(__VLS_355));
const { default: __VLS_359 } = __VLS_357.slots;
const __VLS_360 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_361 = __VLS_asFunctionalComponent(__VLS_360, new __VLS_360({
    label: "classic",
}));
const __VLS_362 = __VLS_361({
    label: "classic",
}, ...__VLS_functionalComponentArgsRest(__VLS_361));
const { default: __VLS_365 } = __VLS_363.slots;
// @ts-ignore
[genConfigFormData,];
var __VLS_363;
const __VLS_366 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_367 = __VLS_asFunctionalComponent(__VLS_366, new __VLS_366({
    label: "curd",
}));
const __VLS_368 = __VLS_367({
    label: "curd",
}, ...__VLS_functionalComponentArgsRest(__VLS_367));
const { default: __VLS_371 } = __VLS_369.slots;
// @ts-ignore
[];
var __VLS_369;
// @ts-ignore
[];
var __VLS_357;
// @ts-ignore
[];
var __VLS_351;
// @ts-ignore
[];
var __VLS_345;
// @ts-ignore
[];
var __VLS_321;
const __VLS_372 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_373 = __VLS_asFunctionalComponent(__VLS_372, new __VLS_372({}));
const __VLS_374 = __VLS_373({}, ...__VLS_functionalComponentArgsRest(__VLS_373));
const { default: __VLS_377 } = __VLS_375.slots;
const __VLS_378 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_379 = __VLS_asFunctionalComponent(__VLS_378, new __VLS_378({
    span: (12),
}));
const __VLS_380 = __VLS_379({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_379));
const { default: __VLS_383 } = __VLS_381.slots;
const __VLS_384 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_385 = __VLS_asFunctionalComponent(__VLS_384, new __VLS_384({}));
const __VLS_386 = __VLS_385({}, ...__VLS_functionalComponentArgsRest(__VLS_385));
const { default: __VLS_389 } = __VLS_387.slots;
{
    const { label: __VLS_390 } = __VLS_387.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex-y-between" },
    });
    /** @type {__VLS_StyleScopedClasses['flex-y-between']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    const __VLS_391 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_392 = __VLS_asFunctionalComponent(__VLS_391, new __VLS_391({
        effect: "dark",
    }));
    const __VLS_393 = __VLS_392({
        effect: "dark",
    }, ...__VLS_functionalComponentArgsRest(__VLS_392));
    const { default: __VLS_396 } = __VLS_394.slots;
    {
        const { content: __VLS_397 } = __VLS_394.slots;
        __VLS_asFunctionalElement(__VLS_intrinsics.br)({});
        __VLS_asFunctionalElement(__VLS_intrinsics.br)({});
        // @ts-ignore
        [];
    }
    const __VLS_398 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_399 = __VLS_asFunctionalComponent(__VLS_398, new __VLS_398({
        ...{ class: "cursor-pointer" },
    }));
    const __VLS_400 = __VLS_399({
        ...{ class: "cursor-pointer" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_399));
    /** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
    const { default: __VLS_403 } = __VLS_401.slots;
    const __VLS_404 = {}.QuestionFilled;
    /** @type {[typeof ___VLS_components.QuestionFilled, ]} */ ;
    // @ts-ignore
    QuestionFilled;
    // @ts-ignore
    const __VLS_405 = __VLS_asFunctionalComponent(__VLS_404, new __VLS_404({}));
    const __VLS_406 = __VLS_405({}, ...__VLS_functionalComponentArgsRest(__VLS_405));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_401;
    // @ts-ignore
    [];
    var __VLS_394;
    // @ts-ignore
    [];
}
const __VLS_410 = {}.ElTreeSelect;
/** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
// @ts-ignore
ElTreeSelect;
// @ts-ignore
const __VLS_411 = __VLS_asFunctionalComponent(__VLS_410, new __VLS_410({
    modelValue: (__VLS_ctx.genConfigFormData.parentMenuId),
    placeholder: "选择上级菜单",
    data: (__VLS_ctx.menuOptions),
    checkStrictly: true,
    renderAfterExpand: (false),
    filterable: true,
    clearable: true,
    props: ({ label: 'name', children: 'children', value: 'id' }),
}));
const __VLS_412 = __VLS_411({
    modelValue: (__VLS_ctx.genConfigFormData.parentMenuId),
    placeholder: "选择上级菜单",
    data: (__VLS_ctx.menuOptions),
    checkStrictly: true,
    renderAfterExpand: (false),
    filterable: true,
    clearable: true,
    props: ({ label: 'name', children: 'children', value: 'id' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_411));
// @ts-ignore
[genConfigFormData, menuOptions,];
// @ts-ignore
[];
var __VLS_387;
// @ts-ignore
[];
var __VLS_381;
// @ts-ignore
[];
var __VLS_375;
// @ts-ignore
[];
var __VLS_189;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "elTableCustom" },
});
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.active == 1) }, null, null);
/** @type {__VLS_StyleScopedClasses['elTableCustom']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mb-2 flex-y-center gap-2" },
});
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-y-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
const __VLS_416 = {}.ElTag;
/** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
// @ts-ignore
ElTag;
// @ts-ignore
const __VLS_417 = __VLS_asFunctionalComponent(__VLS_416, new __VLS_416({
    size: "small",
    type: "info",
}));
const __VLS_418 = __VLS_417({
    size: "small",
    type: "info",
}, ...__VLS_functionalComponentArgsRest(__VLS_417));
const { default: __VLS_421 } = __VLS_419.slots;
// @ts-ignore
[active,];
var __VLS_419;
const __VLS_422 = {}.ElSpace;
/** @type {[typeof ___VLS_components.ElSpace, typeof ___VLS_components.elSpace, typeof ___VLS_components.ElSpace, typeof ___VLS_components.elSpace, ]} */ ;
// @ts-ignore
ElSpace;
// @ts-ignore
const __VLS_423 = __VLS_asFunctionalComponent(__VLS_422, new __VLS_422({
    size: "small",
}));
const __VLS_424 = __VLS_423({
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_423));
const { default: __VLS_427 } = __VLS_425.slots;
const __VLS_428 = {}.ElDropdown;
/** @type {[typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, ]} */ ;
// @ts-ignore
ElDropdown;
// @ts-ignore
const __VLS_429 = __VLS_asFunctionalComponent(__VLS_428, new __VLS_428({}));
const __VLS_430 = __VLS_429({}, ...__VLS_functionalComponentArgsRest(__VLS_429));
const { default: __VLS_433 } = __VLS_431.slots;
const __VLS_434 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_435 = __VLS_asFunctionalComponent(__VLS_434, new __VLS_434({
    size: "small",
    type: "primary",
    plain: true,
}));
const __VLS_436 = __VLS_435({
    size: "small",
    type: "primary",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_435));
const { default: __VLS_439 } = __VLS_437.slots;
// @ts-ignore
[];
var __VLS_437;
{
    const { dropdown: __VLS_440 } = __VLS_431.slots;
    const __VLS_441 = {}.ElDropdownMenu;
    /** @type {[typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, ]} */ ;
    // @ts-ignore
    ElDropdownMenu;
    // @ts-ignore
    const __VLS_442 = __VLS_asFunctionalComponent(__VLS_441, new __VLS_441({}));
    const __VLS_443 = __VLS_442({}, ...__VLS_functionalComponentArgsRest(__VLS_442));
    const { default: __VLS_446 } = __VLS_444.slots;
    const __VLS_447 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_448 = __VLS_asFunctionalComponent(__VLS_447, new __VLS_447({
        ...{ 'onClick': {} },
    }));
    const __VLS_449 = __VLS_448({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_448));
    let __VLS_452;
    const __VLS_453 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.bulkSet('isShowInQuery', 1);
                // @ts-ignore
                [bulkSet,];
            } });
    const { default: __VLS_454 } = __VLS_450.slots;
    // @ts-ignore
    [];
    var __VLS_450;
    var __VLS_451;
    const __VLS_455 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_456 = __VLS_asFunctionalComponent(__VLS_455, new __VLS_455({
        ...{ 'onClick': {} },
    }));
    const __VLS_457 = __VLS_456({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_456));
    let __VLS_460;
    const __VLS_461 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.bulkSet('isShowInQuery', 0);
                // @ts-ignore
                [bulkSet,];
            } });
    const { default: __VLS_462 } = __VLS_458.slots;
    // @ts-ignore
    [];
    var __VLS_458;
    var __VLS_459;
    // @ts-ignore
    [];
    var __VLS_444;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_431;
const __VLS_463 = {}.ElDropdown;
/** @type {[typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, ]} */ ;
// @ts-ignore
ElDropdown;
// @ts-ignore
const __VLS_464 = __VLS_asFunctionalComponent(__VLS_463, new __VLS_463({}));
const __VLS_465 = __VLS_464({}, ...__VLS_functionalComponentArgsRest(__VLS_464));
const { default: __VLS_468 } = __VLS_466.slots;
const __VLS_469 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_470 = __VLS_asFunctionalComponent(__VLS_469, new __VLS_469({
    size: "small",
    type: "success",
    plain: true,
}));
const __VLS_471 = __VLS_470({
    size: "small",
    type: "success",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_470));
const { default: __VLS_474 } = __VLS_472.slots;
// @ts-ignore
[];
var __VLS_472;
{
    const { dropdown: __VLS_475 } = __VLS_466.slots;
    const __VLS_476 = {}.ElDropdownMenu;
    /** @type {[typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, ]} */ ;
    // @ts-ignore
    ElDropdownMenu;
    // @ts-ignore
    const __VLS_477 = __VLS_asFunctionalComponent(__VLS_476, new __VLS_476({}));
    const __VLS_478 = __VLS_477({}, ...__VLS_functionalComponentArgsRest(__VLS_477));
    const { default: __VLS_481 } = __VLS_479.slots;
    const __VLS_482 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_483 = __VLS_asFunctionalComponent(__VLS_482, new __VLS_482({
        ...{ 'onClick': {} },
    }));
    const __VLS_484 = __VLS_483({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_483));
    let __VLS_487;
    const __VLS_488 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.bulkSet('isShowInList', 1);
                // @ts-ignore
                [bulkSet,];
            } });
    const { default: __VLS_489 } = __VLS_485.slots;
    // @ts-ignore
    [];
    var __VLS_485;
    var __VLS_486;
    const __VLS_490 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_491 = __VLS_asFunctionalComponent(__VLS_490, new __VLS_490({
        ...{ 'onClick': {} },
    }));
    const __VLS_492 = __VLS_491({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_491));
    let __VLS_495;
    const __VLS_496 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.bulkSet('isShowInList', 0);
                // @ts-ignore
                [bulkSet,];
            } });
    const { default: __VLS_497 } = __VLS_493.slots;
    // @ts-ignore
    [];
    var __VLS_493;
    var __VLS_494;
    // @ts-ignore
    [];
    var __VLS_479;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_466;
const __VLS_498 = {}.ElDropdown;
/** @type {[typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, ]} */ ;
// @ts-ignore
ElDropdown;
// @ts-ignore
const __VLS_499 = __VLS_asFunctionalComponent(__VLS_498, new __VLS_498({}));
const __VLS_500 = __VLS_499({}, ...__VLS_functionalComponentArgsRest(__VLS_499));
const { default: __VLS_503 } = __VLS_501.slots;
const __VLS_504 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_505 = __VLS_asFunctionalComponent(__VLS_504, new __VLS_504({
    size: "small",
    type: "warning",
    plain: true,
}));
const __VLS_506 = __VLS_505({
    size: "small",
    type: "warning",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_505));
const { default: __VLS_509 } = __VLS_507.slots;
// @ts-ignore
[];
var __VLS_507;
{
    const { dropdown: __VLS_510 } = __VLS_501.slots;
    const __VLS_511 = {}.ElDropdownMenu;
    /** @type {[typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, ]} */ ;
    // @ts-ignore
    ElDropdownMenu;
    // @ts-ignore
    const __VLS_512 = __VLS_asFunctionalComponent(__VLS_511, new __VLS_511({}));
    const __VLS_513 = __VLS_512({}, ...__VLS_functionalComponentArgsRest(__VLS_512));
    const { default: __VLS_516 } = __VLS_514.slots;
    const __VLS_517 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_518 = __VLS_asFunctionalComponent(__VLS_517, new __VLS_517({
        ...{ 'onClick': {} },
    }));
    const __VLS_519 = __VLS_518({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_518));
    let __VLS_522;
    const __VLS_523 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.bulkSet('isShowInForm', 1);
                // @ts-ignore
                [bulkSet,];
            } });
    const { default: __VLS_524 } = __VLS_520.slots;
    // @ts-ignore
    [];
    var __VLS_520;
    var __VLS_521;
    const __VLS_525 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_526 = __VLS_asFunctionalComponent(__VLS_525, new __VLS_525({
        ...{ 'onClick': {} },
    }));
    const __VLS_527 = __VLS_526({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_526));
    let __VLS_530;
    const __VLS_531 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.bulkSet('isShowInForm', 0);
                // @ts-ignore
                [bulkSet,];
            } });
    const { default: __VLS_532 } = __VLS_528.slots;
    // @ts-ignore
    [];
    var __VLS_528;
    var __VLS_529;
    // @ts-ignore
    [];
    var __VLS_514;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_501;
// @ts-ignore
[];
var __VLS_425;
const __VLS_533 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_534 = __VLS_asFunctionalComponent(__VLS_533, new __VLS_533({
    rowKey: "id",
    elementLoadingText: (__VLS_ctx.loadingText),
    'highlightCurrentrow': true,
    data: (__VLS_ctx.genConfigFormData.fieldConfigs),
}));
const __VLS_535 = __VLS_534({
    rowKey: "id",
    elementLoadingText: (__VLS_ctx.loadingText),
    'highlightCurrentrow': true,
    data: (__VLS_ctx.genConfigFormData.fieldConfigs),
}, ...__VLS_functionalComponentArgsRest(__VLS_534));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_538 } = __VLS_536.slots;
const __VLS_539 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_540 = __VLS_asFunctionalComponent(__VLS_539, new __VLS_539({
    width: "55",
    align: "center",
}));
const __VLS_541 = __VLS_540({
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_540));
const { default: __VLS_544 } = __VLS_542.slots;
const __VLS_545 = {}.ElIcon;
/** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
// @ts-ignore
ElIcon;
// @ts-ignore
const __VLS_546 = __VLS_asFunctionalComponent(__VLS_545, new __VLS_545({
    ...{ class: "cursor-move sortable-handle" },
}));
const __VLS_547 = __VLS_546({
    ...{ class: "cursor-move sortable-handle" },
}, ...__VLS_functionalComponentArgsRest(__VLS_546));
/** @type {__VLS_StyleScopedClasses['cursor-move']} */ ;
/** @type {__VLS_StyleScopedClasses['sortable-handle']} */ ;
const { default: __VLS_550 } = __VLS_548.slots;
const __VLS_551 = {}.Rank;
/** @type {[typeof ___VLS_components.Rank, ]} */ ;
// @ts-ignore
Rank;
// @ts-ignore
const __VLS_552 = __VLS_asFunctionalComponent(__VLS_551, new __VLS_551({}));
const __VLS_553 = __VLS_552({}, ...__VLS_functionalComponentArgsRest(__VLS_552));
// @ts-ignore
[vLoading, loading, genConfigFormData, loadingText,];
// @ts-ignore
[];
var __VLS_548;
// @ts-ignore
[];
var __VLS_542;
const __VLS_557 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_558 = __VLS_asFunctionalComponent(__VLS_557, new __VLS_557({
    label: "列名",
    width: "110",
}));
const __VLS_559 = __VLS_558({
    label: "列名",
    width: "110",
}, ...__VLS_functionalComponentArgsRest(__VLS_558));
const { default: __VLS_562 } = __VLS_560.slots;
{
    const { default: __VLS_563 } = __VLS_560.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_563);
    (scope.row.columnName);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_560;
const __VLS_564 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_565 = __VLS_asFunctionalComponent(__VLS_564, new __VLS_564({
    label: "列类型",
    width: "80",
}));
const __VLS_566 = __VLS_565({
    label: "列类型",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_565));
const { default: __VLS_569 } = __VLS_567.slots;
{
    const { default: __VLS_570 } = __VLS_567.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_570);
    (scope.row.columnType);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_567;
const __VLS_571 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_572 = __VLS_asFunctionalComponent(__VLS_571, new __VLS_571({
    label: "字段名",
    width: "120",
}));
const __VLS_573 = __VLS_572({
    label: "字段名",
    width: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_572));
const { default: __VLS_576 } = __VLS_574.slots;
{
    const { default: __VLS_577 } = __VLS_574.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_577);
    const __VLS_578 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_579 = __VLS_asFunctionalComponent(__VLS_578, new __VLS_578({
        modelValue: (scope.row.fieldName),
    }));
    const __VLS_580 = __VLS_579({
        modelValue: (scope.row.fieldName),
    }, ...__VLS_functionalComponentArgsRest(__VLS_579));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_574;
const __VLS_584 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_585 = __VLS_asFunctionalComponent(__VLS_584, new __VLS_584({
    label: "字段类型",
    width: "80",
}));
const __VLS_586 = __VLS_585({
    label: "字段类型",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_585));
const { default: __VLS_589 } = __VLS_587.slots;
{
    const { default: __VLS_590 } = __VLS_587.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_590);
    (scope.row.fieldType);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_587;
const __VLS_591 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_592 = __VLS_asFunctionalComponent(__VLS_591, new __VLS_591({
    label: "字段注释",
    minWidth: "100",
}));
const __VLS_593 = __VLS_592({
    label: "字段注释",
    minWidth: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_592));
const { default: __VLS_596 } = __VLS_594.slots;
{
    const { default: __VLS_597 } = __VLS_594.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_597);
    const __VLS_598 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_599 = __VLS_asFunctionalComponent(__VLS_598, new __VLS_598({
        modelValue: (scope.row.fieldComment),
    }));
    const __VLS_600 = __VLS_599({
        modelValue: (scope.row.fieldComment),
    }, ...__VLS_functionalComponentArgsRest(__VLS_599));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_594;
const __VLS_604 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_605 = __VLS_asFunctionalComponent(__VLS_604, new __VLS_604({
    label: "最大长度",
    width: "80",
}));
const __VLS_606 = __VLS_605({
    label: "最大长度",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_605));
const { default: __VLS_609 } = __VLS_607.slots;
{
    const { default: __VLS_610 } = __VLS_607.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_610);
    const __VLS_611 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_612 = __VLS_asFunctionalComponent(__VLS_611, new __VLS_611({
        modelValue: (scope.row.maxLength),
    }));
    const __VLS_613 = __VLS_612({
        modelValue: (scope.row.maxLength),
    }, ...__VLS_functionalComponentArgsRest(__VLS_612));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_607;
const __VLS_617 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_618 = __VLS_asFunctionalComponent(__VLS_617, new __VLS_617({
    width: "70",
    label: "查询",
}));
const __VLS_619 = __VLS_618({
    width: "70",
    label: "查询",
}, ...__VLS_functionalComponentArgsRest(__VLS_618));
const { default: __VLS_622 } = __VLS_620.slots;
{
    const { default: __VLS_623 } = __VLS_620.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_623);
    const __VLS_624 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_625 = __VLS_asFunctionalComponent(__VLS_624, new __VLS_624({
        modelValue: (scope.row.isShowInQuery),
        trueValue: (1),
        falseValue: (0),
    }));
    const __VLS_626 = __VLS_625({
        modelValue: (scope.row.isShowInQuery),
        trueValue: (1),
        falseValue: (0),
    }, ...__VLS_functionalComponentArgsRest(__VLS_625));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_620;
const __VLS_630 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_631 = __VLS_asFunctionalComponent(__VLS_630, new __VLS_630({
    width: "70",
    label: "列表",
}));
const __VLS_632 = __VLS_631({
    width: "70",
    label: "列表",
}, ...__VLS_functionalComponentArgsRest(__VLS_631));
const { default: __VLS_635 } = __VLS_633.slots;
{
    const { default: __VLS_636 } = __VLS_633.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_636);
    const __VLS_637 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_638 = __VLS_asFunctionalComponent(__VLS_637, new __VLS_637({
        modelValue: (scope.row.isShowInList),
        trueValue: (1),
        falseValue: (0),
    }));
    const __VLS_639 = __VLS_638({
        modelValue: (scope.row.isShowInList),
        trueValue: (1),
        falseValue: (0),
    }, ...__VLS_functionalComponentArgsRest(__VLS_638));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_633;
const __VLS_643 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_644 = __VLS_asFunctionalComponent(__VLS_643, new __VLS_643({
    width: "70",
    label: "表单",
}));
const __VLS_645 = __VLS_644({
    width: "70",
    label: "表单",
}, ...__VLS_functionalComponentArgsRest(__VLS_644));
const { default: __VLS_648 } = __VLS_646.slots;
{
    const { default: __VLS_649 } = __VLS_646.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_649);
    const __VLS_650 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_651 = __VLS_asFunctionalComponent(__VLS_650, new __VLS_650({
        modelValue: (scope.row.isShowInForm),
        trueValue: (1),
        falseValue: (0),
    }));
    const __VLS_652 = __VLS_651({
        modelValue: (scope.row.isShowInForm),
        trueValue: (1),
        falseValue: (0),
    }, ...__VLS_functionalComponentArgsRest(__VLS_651));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_646;
const __VLS_656 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_657 = __VLS_asFunctionalComponent(__VLS_656, new __VLS_656({
    label: "必填",
    width: "70",
}));
const __VLS_658 = __VLS_657({
    label: "必填",
    width: "70",
}, ...__VLS_functionalComponentArgsRest(__VLS_657));
const { default: __VLS_661 } = __VLS_659.slots;
{
    const { default: __VLS_662 } = __VLS_659.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_662);
    if (scope.row.isShowInForm == 1) {
        const __VLS_663 = {}.ElCheckbox;
        /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
        // @ts-ignore
        ElCheckbox;
        // @ts-ignore
        const __VLS_664 = __VLS_asFunctionalComponent(__VLS_663, new __VLS_663({
            modelValue: (scope.row.isRequired),
            trueValue: (1),
            falseValue: (0),
        }));
        const __VLS_665 = __VLS_664({
            modelValue: (scope.row.isRequired),
            trueValue: (1),
            falseValue: (0),
        }, ...__VLS_functionalComponentArgsRest(__VLS_664));
        // @ts-ignore
        [];
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_659;
const __VLS_669 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_670 = __VLS_asFunctionalComponent(__VLS_669, new __VLS_669({
    label: "查询方式",
    minWidth: "120",
}));
const __VLS_671 = __VLS_670({
    label: "查询方式",
    minWidth: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_670));
const { default: __VLS_674 } = __VLS_672.slots;
{
    const { default: __VLS_675 } = __VLS_672.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_675);
    if (scope.row.isShowInQuery === 1) {
        const __VLS_676 = {}.ElSelect;
        /** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
        // @ts-ignore
        ElSelect;
        // @ts-ignore
        const __VLS_677 = __VLS_asFunctionalComponent(__VLS_676, new __VLS_676({
            modelValue: (scope.row.queryType),
            placeholder: "请选择",
        }));
        const __VLS_678 = __VLS_677({
            modelValue: (scope.row.queryType),
            placeholder: "请选择",
        }, ...__VLS_functionalComponentArgsRest(__VLS_677));
        const { default: __VLS_681 } = __VLS_679.slots;
        for (const [item, key] of __VLS_getVForSourceType((__VLS_ctx.queryTypeOptions))) {
            const __VLS_682 = {}.ElOption;
            /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
            // @ts-ignore
            ElOption;
            // @ts-ignore
            const __VLS_683 = __VLS_asFunctionalComponent(__VLS_682, new __VLS_682({
                key: (key),
                label: (item.label),
                value: (item.value),
            }));
            const __VLS_684 = __VLS_683({
                key: (key),
                label: (item.label),
                value: (item.value),
            }, ...__VLS_functionalComponentArgsRest(__VLS_683));
            // @ts-ignore
            [queryTypeOptions,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_679;
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_672;
const __VLS_688 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_689 = __VLS_asFunctionalComponent(__VLS_688, new __VLS_688({
    label: "表单类型",
    minWidth: "120",
}));
const __VLS_690 = __VLS_689({
    label: "表单类型",
    minWidth: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_689));
const { default: __VLS_693 } = __VLS_691.slots;
{
    const { default: __VLS_694 } = __VLS_691.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_694);
    if (scope.row.isShowInQuery === 1 || scope.row.isShowInForm === 1) {
        const __VLS_695 = {}.ElSelect;
        /** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
        // @ts-ignore
        ElSelect;
        // @ts-ignore
        const __VLS_696 = __VLS_asFunctionalComponent(__VLS_695, new __VLS_695({
            modelValue: (scope.row.formType),
            placeholder: "请选择",
        }));
        const __VLS_697 = __VLS_696({
            modelValue: (scope.row.formType),
            placeholder: "请选择",
        }, ...__VLS_functionalComponentArgsRest(__VLS_696));
        const { default: __VLS_700 } = __VLS_698.slots;
        for (const [item, key] of __VLS_getVForSourceType((__VLS_ctx.formTypeOptions))) {
            const __VLS_701 = {}.ElOption;
            /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
            // @ts-ignore
            ElOption;
            // @ts-ignore
            const __VLS_702 = __VLS_asFunctionalComponent(__VLS_701, new __VLS_701({
                key: (key),
                label: (item.label),
                value: (item.value),
            }));
            const __VLS_703 = __VLS_702({
                key: (key),
                label: (item.label),
                value: (item.value),
            }, ...__VLS_functionalComponentArgsRest(__VLS_702));
            // @ts-ignore
            [formTypeOptions,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_698;
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_691;
const __VLS_707 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_708 = __VLS_asFunctionalComponent(__VLS_707, new __VLS_707({
    label: "字典类型",
    minWidth: "100",
}));
const __VLS_709 = __VLS_708({
    label: "字典类型",
    minWidth: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_708));
const { default: __VLS_712 } = __VLS_710.slots;
{
    const { default: __VLS_713 } = __VLS_710.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_713);
    if (scope.row.formType === __VLS_ctx.FormTypeEnum.SELECT.value) {
        const __VLS_714 = {}.ElSelect;
        /** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
        // @ts-ignore
        ElSelect;
        // @ts-ignore
        const __VLS_715 = __VLS_asFunctionalComponent(__VLS_714, new __VLS_714({
            modelValue: (scope.row.dictType),
            placeholder: "请选择",
            clearable: true,
        }));
        const __VLS_716 = __VLS_715({
            modelValue: (scope.row.dictType),
            placeholder: "请选择",
            clearable: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_715));
        const { default: __VLS_719 } = __VLS_717.slots;
        for (const [item] of __VLS_getVForSourceType((__VLS_ctx.dictOptions))) {
            const __VLS_720 = {}.ElOption;
            /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
            // @ts-ignore
            ElOption;
            // @ts-ignore
            const __VLS_721 = __VLS_asFunctionalComponent(__VLS_720, new __VLS_720({
                key: (item.dictType),
                label: (item.dictName),
                value: (item.dictType),
            }));
            const __VLS_722 = __VLS_721({
                key: (item.dictType),
                label: (item.dictName),
                value: (item.dictType),
            }, ...__VLS_functionalComponentArgsRest(__VLS_721));
            // @ts-ignore
            [FormTypeEnum, dictOptions,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_717;
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_710;
// @ts-ignore
[];
var __VLS_536;
const __VLS_726 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_727 = __VLS_asFunctionalComponent(__VLS_726, new __VLS_726({}));
const __VLS_728 = __VLS_727({}, ...__VLS_functionalComponentArgsRest(__VLS_727));
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.active == 2) }, null, null);
const { default: __VLS_731 } = __VLS_729.slots;
const __VLS_732 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_733 = __VLS_asFunctionalComponent(__VLS_732, new __VLS_732({
    span: (24),
    ...{ class: "mb-2" },
}));
const __VLS_734 = __VLS_733({
    span: (24),
    ...{ class: "mb-2" },
}, ...__VLS_functionalComponentArgsRest(__VLS_733));
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
const { default: __VLS_737 } = __VLS_735.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex-y-center gap-3" },
});
/** @type {__VLS_StyleScopedClasses['flex-y-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "text-sm color-#909399" },
});
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['color-#909399']} */ ;
const __VLS_738 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_739 = __VLS_asFunctionalComponent(__VLS_738, new __VLS_738({
    modelValue: (__VLS_ctx.previewScope),
    size: "small",
}));
const __VLS_740 = __VLS_739({
    modelValue: (__VLS_ctx.previewScope),
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_739));
const { default: __VLS_743 } = __VLS_741.slots;
const __VLS_744 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_745 = __VLS_asFunctionalComponent(__VLS_744, new __VLS_744({
    label: "all",
}));
const __VLS_746 = __VLS_745({
    label: "all",
}, ...__VLS_functionalComponentArgsRest(__VLS_745));
const { default: __VLS_749 } = __VLS_747.slots;
// @ts-ignore
[active, previewScope,];
var __VLS_747;
const __VLS_750 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_751 = __VLS_asFunctionalComponent(__VLS_750, new __VLS_750({
    label: "frontend",
}));
const __VLS_752 = __VLS_751({
    label: "frontend",
}, ...__VLS_functionalComponentArgsRest(__VLS_751));
const { default: __VLS_755 } = __VLS_753.slots;
// @ts-ignore
[];
var __VLS_753;
const __VLS_756 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_757 = __VLS_asFunctionalComponent(__VLS_756, new __VLS_756({
    label: "backend",
}));
const __VLS_758 = __VLS_757({
    label: "backend",
}, ...__VLS_functionalComponentArgsRest(__VLS_757));
const { default: __VLS_761 } = __VLS_759.slots;
// @ts-ignore
[];
var __VLS_759;
// @ts-ignore
[];
var __VLS_741;
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-3 text-sm color-#909399" },
});
/** @type {__VLS_StyleScopedClasses['ml-3']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['color-#909399']} */ ;
const __VLS_762 = {}.ElCheckboxGroup;
/** @type {[typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, ]} */ ;
// @ts-ignore
ElCheckboxGroup;
// @ts-ignore
const __VLS_763 = __VLS_asFunctionalComponent(__VLS_762, new __VLS_762({
    modelValue: (__VLS_ctx.previewTypes),
    size: "small",
}));
const __VLS_764 = __VLS_763({
    modelValue: (__VLS_ctx.previewTypes),
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_763));
const { default: __VLS_767 } = __VLS_765.slots;
for (const [t] of __VLS_getVForSourceType((__VLS_ctx.previewTypeOptions))) {
    const __VLS_768 = {}.ElCheckboxButton;
    /** @type {[typeof ___VLS_components.ElCheckboxButton, typeof ___VLS_components.elCheckboxButton, typeof ___VLS_components.ElCheckboxButton, typeof ___VLS_components.elCheckboxButton, ]} */ ;
    // @ts-ignore
    ElCheckboxButton;
    // @ts-ignore
    const __VLS_769 = __VLS_asFunctionalComponent(__VLS_768, new __VLS_768({
        key: (t),
        label: (t),
    }));
    const __VLS_770 = __VLS_769({
        key: (t),
        label: (t),
    }, ...__VLS_functionalComponentArgsRest(__VLS_769));
    const { default: __VLS_773 } = __VLS_771.slots;
    (t);
    // @ts-ignore
    [previewTypes, previewTypeOptions,];
    var __VLS_771;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_765;
// @ts-ignore
[];
var __VLS_735;
const __VLS_774 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_775 = __VLS_asFunctionalComponent(__VLS_774, new __VLS_774({
    span: (6),
}));
const __VLS_776 = __VLS_775({
    span: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_775));
const { default: __VLS_779 } = __VLS_777.slots;
const __VLS_780 = {}.ElScrollbar;
/** @type {[typeof ___VLS_components.ElScrollbar, typeof ___VLS_components.elScrollbar, typeof ___VLS_components.ElScrollbar, typeof ___VLS_components.elScrollbar, ]} */ ;
// @ts-ignore
ElScrollbar;
// @ts-ignore
const __VLS_781 = __VLS_asFunctionalComponent(__VLS_780, new __VLS_780({
    maxHeight: "72vh",
}));
const __VLS_782 = __VLS_781({
    maxHeight: "72vh",
}, ...__VLS_functionalComponentArgsRest(__VLS_781));
const { default: __VLS_785 } = __VLS_783.slots;
const __VLS_786 = {}.ElTree;
/** @type {[typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, ]} */ ;
// @ts-ignore
ElTree;
// @ts-ignore
const __VLS_787 = __VLS_asFunctionalComponent(__VLS_786, new __VLS_786({
    ...{ 'onNodeClick': {} },
    data: (__VLS_ctx.filteredTreeData),
    defaultExpandAll: true,
    highlightCurrent: true,
}));
const __VLS_788 = __VLS_787({
    ...{ 'onNodeClick': {} },
    data: (__VLS_ctx.filteredTreeData),
    defaultExpandAll: true,
    highlightCurrent: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_787));
let __VLS_791;
const __VLS_792 = ({ nodeClick: {} },
    { onNodeClick: (__VLS_ctx.handleFileTreeNodeClick) });
const { default: __VLS_793 } = __VLS_789.slots;
{
    const { default: __VLS_794 } = __VLS_789.slots;
    const [{ data }] = __VLS_getSlotParameters(__VLS_794);
    __VLS_asFunctionalElement(__VLS_intrinsics.div)({
        ...{ class: (`i-svg:${__VLS_ctx.getFileTreeNodeIcon(data.label)}`) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "ml-1" },
    });
    /** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
    (data.label);
    // @ts-ignore
    [filteredTreeData, handleFileTreeNodeClick, getFileTreeNodeIcon,];
}
// @ts-ignore
[];
var __VLS_789;
var __VLS_790;
// @ts-ignore
[];
var __VLS_783;
// @ts-ignore
[];
var __VLS_777;
const __VLS_795 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_796 = __VLS_asFunctionalComponent(__VLS_795, new __VLS_795({
    span: (18),
}));
const __VLS_797 = __VLS_796({
    span: (18),
}, ...__VLS_functionalComponentArgsRest(__VLS_796));
const { default: __VLS_800 } = __VLS_798.slots;
const __VLS_801 = {}.ElScrollbar;
/** @type {[typeof ___VLS_components.ElScrollbar, typeof ___VLS_components.elScrollbar, typeof ___VLS_components.ElScrollbar, typeof ___VLS_components.elScrollbar, ]} */ ;
// @ts-ignore
ElScrollbar;
// @ts-ignore
const __VLS_802 = __VLS_asFunctionalComponent(__VLS_801, new __VLS_801({
    maxHeight: "72vh",
}));
const __VLS_803 = __VLS_802({
    maxHeight: "72vh",
}, ...__VLS_functionalComponentArgsRest(__VLS_802));
const { default: __VLS_806 } = __VLS_804.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "absolute z-36 right-5 top-2" },
});
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['z-36']} */ ;
/** @type {__VLS_StyleScopedClasses['right-5']} */ ;
/** @type {__VLS_StyleScopedClasses['top-2']} */ ;
const __VLS_807 = {}.ElLink;
/** @type {[typeof ___VLS_components.ElLink, typeof ___VLS_components.elLink, typeof ___VLS_components.ElLink, typeof ___VLS_components.elLink, ]} */ ;
// @ts-ignore
ElLink;
// @ts-ignore
const __VLS_808 = __VLS_asFunctionalComponent(__VLS_807, new __VLS_807({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_809 = __VLS_808({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_808));
let __VLS_812;
const __VLS_813 = ({ click: {} },
    { onClick: (__VLS_ctx.handleCopyCode) });
const { default: __VLS_814 } = __VLS_810.slots;
const __VLS_815 = {}.ElIcon;
/** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
// @ts-ignore
ElIcon;
// @ts-ignore
const __VLS_816 = __VLS_asFunctionalComponent(__VLS_815, new __VLS_815({}));
const __VLS_817 = __VLS_816({}, ...__VLS_functionalComponentArgsRest(__VLS_816));
const { default: __VLS_820 } = __VLS_818.slots;
const __VLS_821 = {}.CopyDocument;
/** @type {[typeof ___VLS_components.CopyDocument, ]} */ ;
// @ts-ignore
CopyDocument;
// @ts-ignore
const __VLS_822 = __VLS_asFunctionalComponent(__VLS_821, new __VLS_821({}));
const __VLS_823 = __VLS_822({}, ...__VLS_functionalComponentArgsRest(__VLS_822));
// @ts-ignore
[handleCopyCode,];
// @ts-ignore
[];
var __VLS_818;
// @ts-ignore
[];
var __VLS_810;
var __VLS_811;
const __VLS_827 = {}.Codemirror;
/** @type {[typeof ___VLS_components.Codemirror, ]} */ ;
// @ts-ignore
Codemirror;
// @ts-ignore
const __VLS_828 = __VLS_asFunctionalComponent(__VLS_827, new __VLS_827({
    ref: "cmRef",
    value: (__VLS_ctx.code),
    options: (__VLS_ctx.cmOptions),
    border: true,
    readonly: (true),
    height: "100%",
    width: "100%",
}));
const __VLS_829 = __VLS_828({
    ref: "cmRef",
    value: (__VLS_ctx.code),
    options: (__VLS_ctx.cmOptions),
    border: true,
    readonly: (true),
    height: "100%",
    width: "100%",
}, ...__VLS_functionalComponentArgsRest(__VLS_828));
var __VLS_832 = {};
// @ts-ignore
[code, cmOptions,];
var __VLS_830;
// @ts-ignore
[];
var __VLS_804;
// @ts-ignore
[];
var __VLS_798;
// @ts-ignore
[];
var __VLS_729;
{
    const { footer: __VLS_835 } = __VLS_157.slots;
    if (__VLS_ctx.active !== 0) {
        const __VLS_836 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_837 = __VLS_asFunctionalComponent(__VLS_836, new __VLS_836({
            ...{ 'onClick': {} },
            type: "success",
        }));
        const __VLS_838 = __VLS_837({
            ...{ 'onClick': {} },
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_837));
        let __VLS_841;
        const __VLS_842 = ({ click: {} },
            { onClick: (__VLS_ctx.handlePrevClick) });
        const { default: __VLS_843 } = __VLS_839.slots;
        const __VLS_844 = {}.ElIcon;
        /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
        // @ts-ignore
        ElIcon;
        // @ts-ignore
        const __VLS_845 = __VLS_asFunctionalComponent(__VLS_844, new __VLS_844({}));
        const __VLS_846 = __VLS_845({}, ...__VLS_functionalComponentArgsRest(__VLS_845));
        const { default: __VLS_849 } = __VLS_847.slots;
        const __VLS_850 = {}.Back;
        /** @type {[typeof ___VLS_components.Back, ]} */ ;
        // @ts-ignore
        Back;
        // @ts-ignore
        const __VLS_851 = __VLS_asFunctionalComponent(__VLS_850, new __VLS_850({}));
        const __VLS_852 = __VLS_851({}, ...__VLS_functionalComponentArgsRest(__VLS_851));
        // @ts-ignore
        [active, handlePrevClick,];
        // @ts-ignore
        [];
        var __VLS_847;
        (__VLS_ctx.prevBtnText);
        // @ts-ignore
        [prevBtnText,];
        var __VLS_839;
        var __VLS_840;
    }
    const __VLS_856 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_857 = __VLS_asFunctionalComponent(__VLS_856, new __VLS_856({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_858 = __VLS_857({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_857));
    let __VLS_861;
    const __VLS_862 = ({ click: {} },
        { onClick: (__VLS_ctx.handleNextClick) });
    const { default: __VLS_863 } = __VLS_859.slots;
    (__VLS_ctx.nextBtnText);
    if (__VLS_ctx.active !== 2) {
        const __VLS_864 = {}.ElIcon;
        /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
        // @ts-ignore
        ElIcon;
        // @ts-ignore
        const __VLS_865 = __VLS_asFunctionalComponent(__VLS_864, new __VLS_864({}));
        const __VLS_866 = __VLS_865({}, ...__VLS_functionalComponentArgsRest(__VLS_865));
        const { default: __VLS_869 } = __VLS_867.slots;
        const __VLS_870 = {}.Right;
        /** @type {[typeof ___VLS_components.Right, ]} */ ;
        // @ts-ignore
        Right;
        // @ts-ignore
        const __VLS_871 = __VLS_asFunctionalComponent(__VLS_870, new __VLS_870({}));
        const __VLS_872 = __VLS_871({}, ...__VLS_functionalComponentArgsRest(__VLS_871));
        // @ts-ignore
        [active, handleNextClick, nextBtnText,];
        // @ts-ignore
        [];
        var __VLS_867;
    }
    else {
        const __VLS_876 = {}.ElIcon;
        /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
        // @ts-ignore
        ElIcon;
        // @ts-ignore
        const __VLS_877 = __VLS_asFunctionalComponent(__VLS_876, new __VLS_876({}));
        const __VLS_878 = __VLS_877({}, ...__VLS_functionalComponentArgsRest(__VLS_877));
        const { default: __VLS_881 } = __VLS_879.slots;
        const __VLS_882 = {}.Download;
        /** @type {[typeof ___VLS_components.Download, ]} */ ;
        // @ts-ignore
        Download;
        // @ts-ignore
        const __VLS_883 = __VLS_asFunctionalComponent(__VLS_882, new __VLS_882({}));
        const __VLS_884 = __VLS_883({}, ...__VLS_functionalComponentArgsRest(__VLS_883));
        // @ts-ignore
        [];
        // @ts-ignore
        [];
        var __VLS_879;
    }
    // @ts-ignore
    [];
    var __VLS_859;
    var __VLS_860;
    if (__VLS_ctx.active === 2) {
        const __VLS_888 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_889 = __VLS_asFunctionalComponent(__VLS_888, new __VLS_888({
            ...{ 'onClick': {} },
            disabled: (!__VLS_ctx.supportsFSAccess),
            type: "primary",
            plain: true,
        }));
        const __VLS_890 = __VLS_889({
            ...{ 'onClick': {} },
            disabled: (!__VLS_ctx.supportsFSAccess),
            type: "primary",
            plain: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_889));
        let __VLS_893;
        const __VLS_894 = ({ click: {} },
            { onClick: (__VLS_ctx.openWriteDialog) });
        const { default: __VLS_895 } = __VLS_891.slots;
        {
            const { icon: __VLS_896 } = __VLS_891.slots;
            const __VLS_897 = {}.ElIcon;
            /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
            // @ts-ignore
            ElIcon;
            // @ts-ignore
            const __VLS_898 = __VLS_asFunctionalComponent(__VLS_897, new __VLS_897({}));
            const __VLS_899 = __VLS_898({}, ...__VLS_functionalComponentArgsRest(__VLS_898));
            const { default: __VLS_902 } = __VLS_900.slots;
            const __VLS_903 = {}.FolderOpened;
            /** @type {[typeof ___VLS_components.FolderOpened, ]} */ ;
            // @ts-ignore
            FolderOpened;
            // @ts-ignore
            const __VLS_904 = __VLS_asFunctionalComponent(__VLS_903, new __VLS_903({}));
            const __VLS_905 = __VLS_904({}, ...__VLS_functionalComponentArgsRest(__VLS_904));
            // @ts-ignore
            [active, supportsFSAccess, openWriteDialog,];
            // @ts-ignore
            [];
            var __VLS_900;
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_891;
        var __VLS_892;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_157;
var __VLS_158;
const __VLS_909 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_910 = __VLS_asFunctionalComponent(__VLS_909, new __VLS_909({
    modelValue: (__VLS_ctx.writeDialog.visible),
    title: "写入本地",
    width: "820px",
}));
const __VLS_911 = __VLS_910({
    modelValue: (__VLS_ctx.writeDialog.visible),
    title: "写入本地",
    width: "820px",
}, ...__VLS_functionalComponentArgsRest(__VLS_910));
const { default: __VLS_914 } = __VLS_912.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "space-y-3" },
});
/** @type {__VLS_StyleScopedClasses['space-y-3']} */ ;
if (!__VLS_ctx.supportsFSAccess) {
    const __VLS_915 = {}.ElAlert;
    /** @type {[typeof ___VLS_components.ElAlert, typeof ___VLS_components.elAlert, ]} */ ;
    // @ts-ignore
    ElAlert;
    // @ts-ignore
    const __VLS_916 = __VLS_asFunctionalComponent(__VLS_915, new __VLS_915({
        title: "当前浏览器不支持 File System Access API，建议使用 Chrome/Edge 最新版",
        type: "warning",
        showIcon: true,
        closable: (false),
    }));
    const __VLS_917 = __VLS_916({
        title: "当前浏览器不支持 File System Access API，建议使用 Chrome/Edge 最新版",
        type: "warning",
        showIcon: true,
        closable: (false),
    }, ...__VLS_functionalComponentArgsRest(__VLS_916));
    // @ts-ignore
    [supportsFSAccess, writeDialog,];
}
const __VLS_921 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_922 = __VLS_asFunctionalComponent(__VLS_921, new __VLS_921({
    labelWidth: (110),
}));
const __VLS_923 = __VLS_922({
    labelWidth: (110),
}, ...__VLS_functionalComponentArgsRest(__VLS_922));
const { default: __VLS_926 } = __VLS_924.slots;
const __VLS_927 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_928 = __VLS_asFunctionalComponent(__VLS_927, new __VLS_927({
    label: "前端根目录",
}));
const __VLS_929 = __VLS_928({
    label: "前端根目录",
}, ...__VLS_functionalComponentArgsRest(__VLS_928));
const { default: __VLS_932 } = __VLS_930.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex-y-center gap-2" },
});
/** @type {__VLS_StyleScopedClasses['flex-y-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
const __VLS_933 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_934 = __VLS_asFunctionalComponent(__VLS_933, new __VLS_933({
    modelValue: (__VLS_ctx.frontendDirPath),
    placeholder: "请选择前端根目录",
    readonly: true,
}));
const __VLS_935 = __VLS_934({
    modelValue: (__VLS_ctx.frontendDirPath),
    placeholder: "请选择前端根目录",
    readonly: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_934));
// @ts-ignore
[frontendDirPath,];
const __VLS_939 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_940 = __VLS_asFunctionalComponent(__VLS_939, new __VLS_939({
    ...{ 'onClick': {} },
    disabled: (!__VLS_ctx.supportsFSAccess),
}));
const __VLS_941 = __VLS_940({
    ...{ 'onClick': {} },
    disabled: (!__VLS_ctx.supportsFSAccess),
}, ...__VLS_functionalComponentArgsRest(__VLS_940));
let __VLS_944;
const __VLS_945 = ({ click: {} },
    { onClick: (__VLS_ctx.pickFrontendDir) });
const { default: __VLS_946 } = __VLS_942.slots;
// @ts-ignore
[supportsFSAccess, pickFrontendDir,];
var __VLS_942;
var __VLS_943;
// @ts-ignore
[];
var __VLS_930;
const __VLS_947 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_948 = __VLS_asFunctionalComponent(__VLS_947, new __VLS_947({
    label: "后端根目录",
}));
const __VLS_949 = __VLS_948({
    label: "后端根目录",
}, ...__VLS_functionalComponentArgsRest(__VLS_948));
const { default: __VLS_952 } = __VLS_950.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex-y-center gap-2" },
});
/** @type {__VLS_StyleScopedClasses['flex-y-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
const __VLS_953 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_954 = __VLS_asFunctionalComponent(__VLS_953, new __VLS_953({
    modelValue: (__VLS_ctx.backendDirPath),
    placeholder: "请选择后端根目录",
    readonly: true,
}));
const __VLS_955 = __VLS_954({
    modelValue: (__VLS_ctx.backendDirPath),
    placeholder: "请选择后端根目录",
    readonly: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_954));
// @ts-ignore
[backendDirPath,];
const __VLS_959 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_960 = __VLS_asFunctionalComponent(__VLS_959, new __VLS_959({
    ...{ 'onClick': {} },
    disabled: (!__VLS_ctx.supportsFSAccess),
}));
const __VLS_961 = __VLS_960({
    ...{ 'onClick': {} },
    disabled: (!__VLS_ctx.supportsFSAccess),
}, ...__VLS_functionalComponentArgsRest(__VLS_960));
let __VLS_964;
const __VLS_965 = ({ click: {} },
    { onClick: (__VLS_ctx.pickBackendDir) });
const { default: __VLS_966 } = __VLS_962.slots;
// @ts-ignore
[supportsFSAccess, pickBackendDir,];
var __VLS_962;
var __VLS_963;
// @ts-ignore
[];
var __VLS_950;
const __VLS_967 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_968 = __VLS_asFunctionalComponent(__VLS_967, new __VLS_967({
    label: "写入范围",
}));
const __VLS_969 = __VLS_968({
    label: "写入范围",
}, ...__VLS_functionalComponentArgsRest(__VLS_968));
const { default: __VLS_972 } = __VLS_970.slots;
const __VLS_973 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_974 = __VLS_asFunctionalComponent(__VLS_973, new __VLS_973({
    modelValue: (__VLS_ctx.writeScope),
}));
const __VLS_975 = __VLS_974({
    modelValue: (__VLS_ctx.writeScope),
}, ...__VLS_functionalComponentArgsRest(__VLS_974));
const { default: __VLS_978 } = __VLS_976.slots;
const __VLS_979 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_980 = __VLS_asFunctionalComponent(__VLS_979, new __VLS_979({
    label: "all",
}));
const __VLS_981 = __VLS_980({
    label: "all",
}, ...__VLS_functionalComponentArgsRest(__VLS_980));
const { default: __VLS_984 } = __VLS_982.slots;
// @ts-ignore
[writeScope,];
var __VLS_982;
const __VLS_985 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_986 = __VLS_asFunctionalComponent(__VLS_985, new __VLS_985({
    label: "frontend",
}));
const __VLS_987 = __VLS_986({
    label: "frontend",
}, ...__VLS_functionalComponentArgsRest(__VLS_986));
const { default: __VLS_990 } = __VLS_988.slots;
// @ts-ignore
[];
var __VLS_988;
const __VLS_991 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_992 = __VLS_asFunctionalComponent(__VLS_991, new __VLS_991({
    label: "backend",
}));
const __VLS_993 = __VLS_992({
    label: "backend",
}, ...__VLS_functionalComponentArgsRest(__VLS_992));
const { default: __VLS_996 } = __VLS_994.slots;
// @ts-ignore
[];
var __VLS_994;
// @ts-ignore
[];
var __VLS_976;
// @ts-ignore
[];
var __VLS_970;
const __VLS_997 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_998 = __VLS_asFunctionalComponent(__VLS_997, new __VLS_997({
    label: "覆盖策略",
}));
const __VLS_999 = __VLS_998({
    label: "覆盖策略",
}, ...__VLS_functionalComponentArgsRest(__VLS_998));
const { default: __VLS_1002 } = __VLS_1000.slots;
const __VLS_1003 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_1004 = __VLS_asFunctionalComponent(__VLS_1003, new __VLS_1003({
    modelValue: (__VLS_ctx.overwriteMode),
}));
const __VLS_1005 = __VLS_1004({
    modelValue: (__VLS_ctx.overwriteMode),
}, ...__VLS_functionalComponentArgsRest(__VLS_1004));
const { default: __VLS_1008 } = __VLS_1006.slots;
const __VLS_1009 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_1010 = __VLS_asFunctionalComponent(__VLS_1009, new __VLS_1009({
    label: "overwrite",
}));
const __VLS_1011 = __VLS_1010({
    label: "overwrite",
}, ...__VLS_functionalComponentArgsRest(__VLS_1010));
const { default: __VLS_1014 } = __VLS_1012.slots;
// @ts-ignore
[overwriteMode,];
var __VLS_1012;
const __VLS_1015 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_1016 = __VLS_asFunctionalComponent(__VLS_1015, new __VLS_1015({
    label: "skip",
}));
const __VLS_1017 = __VLS_1016({
    label: "skip",
}, ...__VLS_functionalComponentArgsRest(__VLS_1016));
const { default: __VLS_1020 } = __VLS_1018.slots;
// @ts-ignore
[];
var __VLS_1018;
const __VLS_1021 = {}.ElRadioButton;
/** @type {[typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, typeof ___VLS_components.ElRadioButton, typeof ___VLS_components.elRadioButton, ]} */ ;
// @ts-ignore
ElRadioButton;
// @ts-ignore
const __VLS_1022 = __VLS_asFunctionalComponent(__VLS_1021, new __VLS_1021({
    label: "ifChanged",
}));
const __VLS_1023 = __VLS_1022({
    label: "ifChanged",
}, ...__VLS_functionalComponentArgsRest(__VLS_1022));
const { default: __VLS_1026 } = __VLS_1024.slots;
// @ts-ignore
[];
var __VLS_1024;
// @ts-ignore
[];
var __VLS_1006;
// @ts-ignore
[];
var __VLS_1000;
// @ts-ignore
[];
var __VLS_924;
if (__VLS_ctx.writeProgress.total > 0) {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mt-2" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
    const __VLS_1027 = {}.ElProgress;
    /** @type {[typeof ___VLS_components.ElProgress, typeof ___VLS_components.elProgress, ]} */ ;
    // @ts-ignore
    ElProgress;
    // @ts-ignore
    const __VLS_1028 = __VLS_asFunctionalComponent(__VLS_1027, new __VLS_1027({
        textInside: (true),
        strokeWidth: (16),
        percentage: (__VLS_ctx.writeProgress.percent),
    }));
    const __VLS_1029 = __VLS_1028({
        textInside: (true),
        strokeWidth: (16),
        percentage: (__VLS_ctx.writeProgress.percent),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1028));
    // @ts-ignore
    [writeProgress, writeProgress,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mt-1 text-sm color-#909399" },
    });
    /** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['color-#909399']} */ ;
    (__VLS_ctx.writeProgress.done);
    (__VLS_ctx.writeProgress.total);
    (__VLS_ctx.writeProgress.current);
}
{
    const { footer: __VLS_1033 } = __VLS_912.slots;
    const __VLS_1034 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_1035 = __VLS_asFunctionalComponent(__VLS_1034, new __VLS_1034({
        ...{ 'onClick': {} },
    }));
    const __VLS_1036 = __VLS_1035({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1035));
    let __VLS_1039;
    const __VLS_1040 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.writeDialog.visible = false;
                // @ts-ignore
                [writeDialog, writeProgress, writeProgress, writeProgress,];
            } });
    const { default: __VLS_1041 } = __VLS_1037.slots;
    // @ts-ignore
    [];
    var __VLS_1037;
    var __VLS_1038;
    const __VLS_1042 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_1043 = __VLS_asFunctionalComponent(__VLS_1042, new __VLS_1042({
        ...{ 'onClick': {} },
        type: "primary",
        disabled: (!__VLS_ctx.canWriteToLocal || __VLS_ctx.writeRunning),
    }));
    const __VLS_1044 = __VLS_1043({
        ...{ 'onClick': {} },
        type: "primary",
        disabled: (!__VLS_ctx.canWriteToLocal || __VLS_ctx.writeRunning),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1043));
    let __VLS_1047;
    const __VLS_1048 = ({ click: {} },
        { onClick: (__VLS_ctx.confirmWrite) });
    const { default: __VLS_1049 } = __VLS_1045.slots;
    // @ts-ignore
    [canWriteToLocal, writeRunning, confirmWrite,];
    var __VLS_1045;
    var __VLS_1046;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_912;
// @ts-ignore
var __VLS_6 = __VLS_5, __VLS_70 = __VLS_69, __VLS_833 = __VLS_832;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
