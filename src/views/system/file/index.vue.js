import { ref, reactive, onMounted } from 'vue';
defineOptions({
    name: "SysFile",
    inheritAttrs: false,
});
import FileAPI from "@/api/sys/file-api";
import FileUploadBatch from './FileUploadBatch.vue';
const queryFormRef = ref();
const dataFormRef = ref();
const uploadBatchRef = ref(); // ✅ 添加上传组件的引用
const loading = ref(false);
const removeIds = ref([]);
const total = ref(0);
const uploadDialogVisible = ref(false);
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
});
// 文件管理表格数据
const pageData = ref([]);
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
    queryFormRef.value.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
}
/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection) {
    removeIds.value = selection.map((item) => item.id);
}
/** 删除文件管理 */
function handleDelete(id) {
    const ids = [id || removeIds.value].join(",");
    if (!ids) {
        ElMessage.warning("请勾选删除项");
        return;
    }
    ElMessageBox.confirm("确认删除已选中的数据项?", "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
    }).then(() => {
        loading.value = true;
        FileAPI.deleteByIds(ids)
            .then(() => {
            ElMessage.success("删除成功");
            handleResetQuery();
        })
            .finally(() => (loading.value = false));
    }, () => {
        ElMessage.info("已取消删除");
    });
}
// 预览 - 在新窗口打开 blob
const handlePreview = async (row) => {
    try {
        const response = await FileAPI.previewFile(row.id);
        const contentType = response.headers?.['content-type'] || row.contentType || 'application/octet-stream';
        const blob = new Blob([response.data], { type: contentType });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
    catch (error) {
        console.error('预览失败:', error);
        ElMessage.error('预览失败');
    }
};
// 下载
const handleDownload = async (row) => {
    try {
        const response = await FileAPI.downloadFile(row.id);
        const blob = new Blob([response.data]);
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = row.fileName;
        link.click();
        URL.revokeObjectURL(url);
    }
    catch (error) {
        console.error('下载失败:', error);
        ElMessage.error('下载失败');
    }
};
// 格式化文件大小
const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0)
        return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const k = 1024;
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + units[i];
};
// ✅ 上传成功回调
const handleUploadSuccess = () => {
    handleQuery();
    // 可选：上传成功后关闭弹窗
    // uploadDialogVisible.value = false
};
// ✅ 关闭上传对话框 - 重置组件状态
const handleCloseUploadDialog = () => {
    uploadDialogVisible.value = false;
    // 延迟重置，确保弹窗关闭动画完成
    setTimeout(() => {
        if (uploadBatchRef.value && uploadBatchRef.value.resetComponent) {
            uploadBatchRef.value.resetComponent();
        }
    }, 300);
};
onMounted(() => {
    handleQuery();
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
const __VLS_0 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: "mb-2" },
    ...{ style: {} },
}));
const __VLS_2 = __VLS_1({
    ...{ class: "mb-2" },
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}));
const __VLS_8 = __VLS_7({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
var __VLS_11 = {};
const { default: __VLS_13 } = __VLS_9.slots;
const __VLS_14 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
    label: "原始文件名",
    prop: "fileName",
}));
const __VLS_16 = __VLS_15({
    label: "原始文件名",
    prop: "fileName",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.fileName),
    placeholder: "原始文件名",
    clearable: true,
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.fileName),
    placeholder: "原始文件名",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
let __VLS_25;
const __VLS_26 = ({ keyup: {} },
    { onKeyup: (...[$event]) => {
            __VLS_ctx.handleQuery();
            // @ts-ignore
            [queryParams, queryParams, handleQuery,];
        } });
// @ts-ignore
[];
var __VLS_23;
var __VLS_24;
// @ts-ignore
[];
var __VLS_17;
const __VLS_28 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
    ...{ class: "search-buttons" },
}));
const __VLS_30 = __VLS_29({
    ...{ class: "search-buttons" },
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
/** @type {__VLS_StyleScopedClasses['search-buttons']} */ ;
const { default: __VLS_33 } = __VLS_31.slots;
const __VLS_34 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "search",
}));
const __VLS_36 = __VLS_35({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "search",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
let __VLS_39;
const __VLS_40 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_41 } = __VLS_37.slots;
// @ts-ignore
[handleQuery,];
var __VLS_37;
var __VLS_38;
const __VLS_42 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    ...{ 'onClick': {} },
    icon: "refresh",
}));
const __VLS_44 = __VLS_43({
    ...{ 'onClick': {} },
    icon: "refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
let __VLS_47;
const __VLS_48 = ({ click: {} },
    { onClick: (__VLS_ctx.handleResetQuery) });
const { default: __VLS_49 } = __VLS_45.slots;
// @ts-ignore
[handleResetQuery,];
var __VLS_45;
var __VLS_46;
const __VLS_50 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
    ...{ 'onClick': {} },
    type: "success",
    icon: "Upload",
    ...{ style: {} },
}));
const __VLS_52 = __VLS_51({
    ...{ 'onClick': {} },
    type: "success",
    icon: "Upload",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
let __VLS_55;
const __VLS_56 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.uploadDialogVisible = true;
            // @ts-ignore
            [uploadDialogVisible,];
        } });
const { default: __VLS_57 } = __VLS_53.slots;
// @ts-ignore
[];
var __VLS_53;
var __VLS_54;
const __VLS_58 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
    ...{ 'onClick': {} },
    type: "danger",
    disabled: (__VLS_ctx.removeIds.length === 0),
    icon: "delete",
}));
const __VLS_60 = __VLS_59({
    ...{ 'onClick': {} },
    type: "danger",
    disabled: (__VLS_ctx.removeIds.length === 0),
    icon: "delete",
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
let __VLS_63;
const __VLS_64 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.handleDelete();
            // @ts-ignore
            [removeIds, handleDelete,];
        } });
__VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:file:delete']) }, null, null);
const { default: __VLS_65 } = __VLS_61.slots;
// @ts-ignore
[vHasPerm,];
var __VLS_61;
var __VLS_62;
// @ts-ignore
[];
var __VLS_31;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_66 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    shadow: "never",
}));
const __VLS_68 = __VLS_67({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
const { default: __VLS_71 } = __VLS_69.slots;
const __VLS_72 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}));
const __VLS_74 = __VLS_73({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
let __VLS_77;
const __VLS_78 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_79 = {};
const { default: __VLS_81 } = __VLS_75.slots;
const __VLS_82 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_84 = __VLS_83({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
// @ts-ignore
[pageData, handleSelectionChange, vLoading, loading,];
const __VLS_88 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    key: "fileName",
    label: "原始文件名",
    prop: "fileName",
    minWidth: "300",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_90 = __VLS_89({
    key: "fileName",
    label: "原始文件名",
    prop: "fileName",
    minWidth: "300",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
// @ts-ignore
[];
const __VLS_94 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    key: "fileExt",
    label: "扩展名",
    prop: "fileExt",
    minWidth: "80",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_96 = __VLS_95({
    key: "fileExt",
    label: "扩展名",
    prop: "fileExt",
    minWidth: "80",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
// @ts-ignore
[];
const __VLS_100 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    key: "contentType",
    label: "MIME类型",
    prop: "contentType",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_102 = __VLS_101({
    key: "contentType",
    label: "MIME类型",
    prop: "contentType",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
// @ts-ignore
[];
const __VLS_106 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
    key: "fileSize",
    label: "文件大小",
    prop: "fileSize",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_108 = __VLS_107({
    key: "fileSize",
    label: "文件大小",
    prop: "fileSize",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
const { default: __VLS_111 } = __VLS_109.slots;
{
    const { default: __VLS_112 } = __VLS_109.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_112);
    (__VLS_ctx.formatFileSize(scope.row.fileSize));
    // @ts-ignore
    [formatFileSize,];
}
// @ts-ignore
[];
var __VLS_109;
const __VLS_113 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_114 = __VLS_asFunctionalComponent(__VLS_113, new __VLS_113({
    key: "fileHash",
    label: "文件hash",
    prop: "fileHash",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_115 = __VLS_114({
    key: "fileHash",
    label: "文件hash",
    prop: "fileHash",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_114));
// @ts-ignore
[];
const __VLS_119 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_120 = __VLS_asFunctionalComponent(__VLS_119, new __VLS_119({
    key: "storageType",
    label: "存储类型",
    prop: "storageType",
    minWidth: "80",
    align: "center",
}));
const __VLS_121 = __VLS_120({
    key: "storageType",
    label: "存储类型",
    prop: "storageType",
    minWidth: "80",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
// @ts-ignore
[];
const __VLS_125 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
    key: "storagePath",
    label: "存储路径或对象key",
    prop: "storagePath",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_127 = __VLS_126({
    key: "storagePath",
    label: "存储路径或对象key",
    prop: "storagePath",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_126));
// @ts-ignore
[];
const __VLS_131 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
    key: "url",
    label: "访问URL",
    prop: "url",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_133 = __VLS_132({
    key: "url",
    label: "访问URL",
    prop: "url",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
// @ts-ignore
[];
const __VLS_137 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_138 = __VLS_asFunctionalComponent(__VLS_137, new __VLS_137({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "150",
    align: "center",
}));
const __VLS_139 = __VLS_138({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_138));
const { default: __VLS_142 } = __VLS_140.slots;
{
    const { default: __VLS_143 } = __VLS_140.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_143);
    if (scope.row.status === 1) {
        const __VLS_144 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
            type: "success",
        }));
        const __VLS_146 = __VLS_145({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_145));
        const { default: __VLS_149 } = __VLS_147.slots;
        // @ts-ignore
        [];
        var __VLS_147;
    }
    else {
        const __VLS_150 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({
            type: "danger",
        }));
        const __VLS_152 = __VLS_151({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_151));
        const { default: __VLS_155 } = __VLS_153.slots;
        // @ts-ignore
        [];
        var __VLS_153;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_140;
const __VLS_156 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
    key: "createTime",
    label: "创建时间",
    prop: "createTime",
    minWidth: "120",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_158 = __VLS_157({
    key: "createTime",
    label: "创建时间",
    prop: "createTime",
    minWidth: "120",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_157));
// @ts-ignore
[];
const __VLS_162 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
    key: "updateTime",
    label: "更新时间",
    prop: "updateTime",
    minWidth: "120",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_164 = __VLS_163({
    key: "updateTime",
    label: "更新时间",
    prop: "updateTime",
    minWidth: "120",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_163));
// @ts-ignore
[];
const __VLS_168 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
    fixed: "right",
    label: "操作",
    width: "220",
}));
const __VLS_170 = __VLS_169({
    fixed: "right",
    label: "操作",
    width: "220",
}, ...__VLS_functionalComponentArgsRest(__VLS_169));
const { default: __VLS_173 } = __VLS_171.slots;
{
    const { default: __VLS_174 } = __VLS_171.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_174);
    const __VLS_175 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
        icon: "View",
    }));
    const __VLS_177 = __VLS_176({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
        icon: "View",
    }, ...__VLS_functionalComponentArgsRest(__VLS_176));
    let __VLS_180;
    const __VLS_181 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handlePreview(scope.row);
                // @ts-ignore
                [handlePreview,];
            } });
    const { default: __VLS_182 } = __VLS_178.slots;
    // @ts-ignore
    [];
    var __VLS_178;
    var __VLS_179;
    const __VLS_183 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_184 = __VLS_asFunctionalComponent(__VLS_183, new __VLS_183({
        ...{ 'onClick': {} },
        type: "success",
        size: "small",
        link: true,
        icon: "Download",
    }));
    const __VLS_185 = __VLS_184({
        ...{ 'onClick': {} },
        type: "success",
        size: "small",
        link: true,
        icon: "Download",
    }, ...__VLS_functionalComponentArgsRest(__VLS_184));
    let __VLS_188;
    const __VLS_189 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDownload(scope.row);
                // @ts-ignore
                [handleDownload,];
            } });
    const { default: __VLS_190 } = __VLS_186.slots;
    // @ts-ignore
    [];
    var __VLS_186;
    var __VLS_187;
    const __VLS_191 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_192 = __VLS_asFunctionalComponent(__VLS_191, new __VLS_191({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        link: true,
        icon: "delete",
    }));
    const __VLS_193 = __VLS_192({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        link: true,
        icon: "delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_192));
    let __VLS_196;
    const __VLS_197 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(scope.row.id);
                // @ts-ignore
                [handleDelete,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:file:delete']) }, null, null);
    const { default: __VLS_198 } = __VLS_194.slots;
    // @ts-ignore
    [vHasPerm,];
    var __VLS_194;
    var __VLS_195;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_171;
// @ts-ignore
[];
var __VLS_75;
var __VLS_76;
const __VLS_199 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_200 = __VLS_asFunctionalComponent(__VLS_199, new __VLS_199({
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
const __VLS_201 = __VLS_200({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_200));
let __VLS_204;
const __VLS_205 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.handleQuery(); }) });
const __VLS_206 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.handleQuery(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, handleQuery, handleQuery, total, disabled, background,];
var __VLS_202;
var __VLS_203;
// @ts-ignore
[];
var __VLS_69;
const __VLS_208 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_209 = __VLS_asFunctionalComponent(__VLS_208, new __VLS_208({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.uploadDialogVisible),
    title: "批量上传文件",
    width: "900px",
    closeOnClickModal: (false),
}));
const __VLS_210 = __VLS_209({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.uploadDialogVisible),
    title: "批量上传文件",
    width: "900px",
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_209));
let __VLS_213;
const __VLS_214 = ({ close: {} },
    { onClose: (__VLS_ctx.handleCloseUploadDialog) });
const { default: __VLS_215 } = __VLS_211.slots;
/** @type {[typeof FileUploadBatch, ]} */ ;
// @ts-ignore
FileUploadBatch;
// @ts-ignore
const __VLS_216 = __VLS_asFunctionalComponent(FileUploadBatch, new FileUploadBatch({
    ...{ 'onSuccess': {} },
    ref: "uploadBatchRef",
}));
const __VLS_217 = __VLS_216({
    ...{ 'onSuccess': {} },
    ref: "uploadBatchRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_216));
let __VLS_220;
const __VLS_221 = ({ success: {} },
    { onSuccess: (__VLS_ctx.handleUploadSuccess) });
var __VLS_222 = {};
// @ts-ignore
[uploadDialogVisible, handleCloseUploadDialog, handleUploadSuccess,];
var __VLS_218;
var __VLS_219;
// @ts-ignore
[];
var __VLS_211;
var __VLS_212;
// @ts-ignore
var __VLS_12 = __VLS_11, __VLS_80 = __VLS_79, __VLS_223 = __VLS_222;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
