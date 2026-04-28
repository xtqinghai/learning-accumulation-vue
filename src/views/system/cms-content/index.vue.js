import { ref, reactive, onMounted, onBeforeUnmount, shallowRef, nextTick } from 'vue';
import Dict from '@/components/dict/DictSelect.vue';
import DictLabel from '@/components/dict/DictLabel.vue';
import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
import '@wangeditor/editor/dist/css/style.css';
import SparkMD5 from 'spark-md5';
import { upload as directUpload } from '@/utils/request/upload.ts';
import CmsContentAPI from "@/api/sys/cms-content-api";
defineOptions({
    name: "CmsContent",
    inheritAttrs: false,
});
// ==================== 响应式数据定义 ====================
// 查询表单引用
const queryFormRef = ref();
// 数据表单引用
const dataFormRef = ref();
// 加载状态
const loading = ref(false);
// 选中待删除的ID集合
const removeIds = ref([]);
// 数据总数
const total = ref(0);
// 查询参数
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
});
// 表格数据
const pageData = ref([]);
// ✅ 详情查看弹窗状态
const detailDialog = reactive({
    title: "文章详情",
    visible: false,
});
// ✅ 详情数据
const detailData = reactive({});
// 编辑/新增弹窗状态
const dialog = reactive({
    title: "",
    visible: false,
});
// 表单数据
const formData = reactive({});
// 表单验证规则
const rules = reactive({
    type: [{ required: true, message: "请输入内容类型", trigger: "blur" }],
    title: [{ required: true, message: "请输入标题", trigger: "blur" }],
    summary: [{ required: true, message: "请输入摘要", trigger: "blur" }],
    status: [{ required: true, message: "请输入是否发布", trigger: "blur" }],
    sort: [{ required: true, message: "请输入排序", trigger: "blur" }],
});
// ==================== 富文本编辑器相关 ====================
// 控制编辑器显示/隐藏，用于完全重建编辑器实例
const editorVisible = ref(false);
// 编辑器的key，用于强制重新渲染
const editorKey = ref(0);
// 编辑器实例，必须使用 shallowRef 避免深度响应式转换
const editorRef = shallowRef(null);
// 工具栏配置
const toolbarConfig = {};
// 编辑器配置
const editorConfig = {
    placeholder: '请输入内容...',
    MENU_CONF: {
        // 图片上传配置
        uploadImage: {
            server: '/api/v1/file/upload',
            fieldName: 'file',
            maxFileSize: 10 * 1024 * 1024, // 10MB
            maxNumberOfFiles: 10,
            allowedFileTypes: ['image/*'],
            // 自定义上传逻辑
            async customUpload(file, insertFn) {
                try {
                    // 计算文件hash用于去重
                    const hash = await calcHash(file);
                    const form = new FormData();
                    form.append('file', file);
                    form.append('fileHash', hash);
                    form.append('fileName', file.name);
                    // 调用上传接口
                    const res = await directUpload('/v1/file/upload', form);
                    // 插入图片到编辑器：url, alt, href
                    insertFn(res.url + '/' + res.id, file.name, res.url + '/' + res.id);
                }
                catch (error) {
                    console.error('上传失败:', error);
                    ElMessage.error(`${file.name} 上传失败`);
                }
            },
            // 上传错误回调
            onError(file, err, res) {
                console.error('上传错误:', err, res);
                ElMessage.error(`${file.name} 上传失败`);
            },
        },
        // 视频上传配置
        uploadVideo: {
            server: '/api/v1/file/upload',
            fieldName: 'file',
            maxFileSize: 100 * 1024 * 1024, // 100MB
        }
    }
};
/**
 * 编辑器创建完成回调
 * @param editor 编辑器实例
 */
const handleCreated = (editor) => {
    editorRef.value = editor;
    console.log('编辑器创建成功', editor);
};
/**
 * 计算文件MD5哈希值
 * @param file 文件对象
 * @returns Promise<string> 文件的MD5值
 */
const calcHash = (file) => new Promise((resolve, reject) => {
    const spark = new SparkMD5.ArrayBuffer();
    const reader = new FileReader();
    reader.onload = e => {
        try {
            spark.append(e.target.result);
            resolve(spark.end());
        }
        catch (error) {
            reject(error);
        }
    };
    reader.onerror = () => {
        reject(new Error('FileReader error'));
    };
    if (!(file instanceof Blob)) {
        reject(new Error('Invalid file type'));
        return;
    }
    reader.readAsArrayBuffer(file);
});
/**
 * 销毁编辑器实例
 * 在弹窗关闭或组件卸载时调用
 */
const destroyEditor = () => {
    if (editorRef.value) {
        try {
            editorRef.value.destroy();
            console.log('编辑器已销毁');
        }
        catch (error) {
            console.error('销毁编辑器失败:', error);
        }
        editorRef.value = null;
    }
};
// 组件卸载前销毁编辑器
onBeforeUnmount(() => {
    destroyEditor();
});
// ==================== 数据查询相关 ====================
/**
 * 查询列表数据
 */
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
/**
 * 重置查询条件
 */
function handleResetQuery() {
    queryFormRef.value.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
}
/**
 * 分页大小改变
 */
function handleSizeChange(val) {
    queryParams.pageSize = val;
    handleQuery();
}
/**
 * 页码改变
 */
function handlePageChange(val) {
    queryParams.pageNum = val;
    handleQuery();
}
/**
 * 表格行选中事件
 */
function handleSelectionChange(selection) {
    removeIds.value = selection.map((item) => item.id);
}
// ==================== ✅ 详情查看相关 ====================
/**
 * 查看文章详情
 * @param id 文章ID
 */
async function handleViewDetail(id) {
    detailDialog.visible = true;
    loading.value = true;
    try {
        const data = await CmsContentAPI.getFormData(id);
        Object.assign(detailData, data);
    }
    catch (error) {
        console.error('获取详情失败:', error);
        ElMessage.error('获取详情失败');
    }
    finally {
        loading.value = false;
    }
}
/**
 * 关闭详情弹窗
 */
function handleCloseDetailDialog() {
    detailDialog.visible = false;
    // 清空详情数据
    Object.assign(detailData, {
        id: undefined,
        type: undefined,
        title: '',
        summary: '',
        content: '',
        status: undefined,
        sort: undefined,
        publishTime: undefined,
        creator: undefined,
        createTime: undefined,
        updateTime: undefined
    });
}
// ==================== 编辑/新增相关 ====================
/**
 * 打开编辑/新增弹窗
 * @param id 文章ID，不传则为新增
 */
async function handleOpenDialog(id) {
    // 先隐藏编辑器，销毁旧实例，确保每次打开都是全新的编辑器
    editorVisible.value = false;
    destroyEditor();
    dialog.visible = true;
    if (id) {
        // 编辑模式
        dialog.title = "修改系统内容管理";
        try {
            const data = await CmsContentAPI.getFormData(id);
            Object.assign(formData, data);
            // 等待 DOM 更新
            await nextTick();
            // 递增 key 并显示编辑器，强制重新创建
            editorKey.value++;
            editorVisible.value = true;
        }
        catch (error) {
            console.error('获取数据失败:', error);
            ElMessage.error('获取数据失败');
        }
    }
    else {
        // 新增模式
        dialog.title = "新增系统内容管理";
        Object.assign(formData, {
            id: undefined,
            type: 'Update_Log',
            title: '',
            summary: '',
            content: '',
            status: 1,
            sort: 0,
            top: false
        });
        await nextTick();
        // 递增 key 并显示编辑器
        editorKey.value++;
        editorVisible.value = true;
    }
}
/**
 * 提交表单
 */
function handleSubmit() {
    dataFormRef.value.validate((valid) => {
        if (valid) {
            loading.value = true;
            const id = formData.id;
            if (id) {
                // 更新
                CmsContentAPI.update(id, formData)
                    .then(() => {
                    ElMessage.success("修改成功");
                    handleCloseDialog();
                    handleResetQuery();
                })
                    .finally(() => (loading.value = false));
            }
            else {
                // 新增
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
/**
 * 关闭编辑/新增弹窗
 */
function handleCloseDialog() {
    // 先隐藏编辑器，防止状态冲突
    editorVisible.value = false;
    // 销毁编辑器
    destroyEditor();
    dialog.visible = false;
    // 重置表单
    if (dataFormRef.value) {
        dataFormRef.value.resetFields();
        dataFormRef.value.clearValidate();
    }
    // 清空表单数据
    Object.assign(formData, {
        id: undefined,
        type: undefined,
        title: '',
        summary: '',
        content: '',
        status: undefined,
        sort: undefined
    });
}
// ==================== 删除相关 ====================
/**
 * 删除数据
 * @param id 文章ID，不传则删除选中的多条数据
 */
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
        CmsContentAPI.deleteByIds(ids)
            .then(() => {
            ElMessage.success("删除成功");
            handleResetQuery();
        })
            .finally(() => (loading.value = false));
    }, () => {
        ElMessage.info("已取消删除");
    });
}
// ==================== 生命周期 ====================
onMounted(() => {
    handleQuery();
});
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
/** @type {__VLS_StyleScopedClasses['content-viewer']} */ ;
/** @type {__VLS_StyleScopedClasses['content-viewer']} */ ;
/** @type {__VLS_StyleScopedClasses['content-viewer']} */ ;
/** @type {__VLS_StyleScopedClasses['content-viewer']} */ ;
/** @type {__VLS_StyleScopedClasses['content-viewer']} */ ;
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
    label: "内容类型",
    prop: "type",
}));
const __VLS_16 = __VLS_15({
    label: "内容类型",
    prop: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
/** @type {[typeof Dict, ]} */ ;
// @ts-ignore
Dict;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(Dict, new Dict({
    modelValue: (__VLS_ctx.queryParams.type),
    code: "CMS_TYPE",
    ...{ style: {} },
}));
const __VLS_21 = __VLS_20({
    modelValue: (__VLS_ctx.queryParams.type),
    code: "CMS_TYPE",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
// @ts-ignore
[queryParams, queryParams,];
// @ts-ignore
[];
var __VLS_17;
const __VLS_25 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
    label: "标题",
    prop: "title",
}));
const __VLS_27 = __VLS_26({
    label: "标题",
    prop: "title",
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
const { default: __VLS_30 } = __VLS_28.slots;
const __VLS_31 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_32 = __VLS_asFunctionalComponent(__VLS_31, new __VLS_31({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.title),
    placeholder: "标题",
    clearable: true,
}));
const __VLS_33 = __VLS_32({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.title),
    placeholder: "标题",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_32));
let __VLS_36;
const __VLS_37 = ({ keyup: {} },
    { onKeyup: (...[$event]) => {
            __VLS_ctx.handleQuery();
            // @ts-ignore
            [queryParams, handleQuery,];
        } });
// @ts-ignore
[];
var __VLS_34;
var __VLS_35;
// @ts-ignore
[];
var __VLS_28;
const __VLS_39 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
    label: "摘要",
    prop: "summary",
}));
const __VLS_41 = __VLS_40({
    label: "摘要",
    prop: "summary",
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
const { default: __VLS_44 } = __VLS_42.slots;
const __VLS_45 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.summary),
    placeholder: "摘要",
    clearable: true,
}));
const __VLS_47 = __VLS_46({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.summary),
    placeholder: "摘要",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_46));
let __VLS_50;
const __VLS_51 = ({ keyup: {} },
    { onKeyup: (...[$event]) => {
            __VLS_ctx.handleQuery();
            // @ts-ignore
            [queryParams, handleQuery,];
        } });
// @ts-ignore
[];
var __VLS_48;
var __VLS_49;
// @ts-ignore
[];
var __VLS_42;
const __VLS_53 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_54 = __VLS_asFunctionalComponent(__VLS_53, new __VLS_53({
    label: "是否置顶",
    prop: "top",
}));
const __VLS_55 = __VLS_54({
    label: "是否置顶",
    prop: "top",
}, ...__VLS_functionalComponentArgsRest(__VLS_54));
const { default: __VLS_58 } = __VLS_56.slots;
/** @type {[typeof Dict, ]} */ ;
// @ts-ignore
Dict;
// @ts-ignore
const __VLS_59 = __VLS_asFunctionalComponent(Dict, new Dict({
    modelValue: (__VLS_ctx.queryParams.top),
    code: "YES_NO",
    ...{ style: {} },
}));
const __VLS_60 = __VLS_59({
    modelValue: (__VLS_ctx.queryParams.top),
    code: "YES_NO",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
// @ts-ignore
[queryParams,];
// @ts-ignore
[];
var __VLS_56;
const __VLS_64 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
    ...{ class: "search-buttons" },
}));
const __VLS_66 = __VLS_65({
    ...{ class: "search-buttons" },
}, ...__VLS_functionalComponentArgsRest(__VLS_65));
/** @type {__VLS_StyleScopedClasses['search-buttons']} */ ;
const { default: __VLS_69 } = __VLS_67.slots;
const __VLS_70 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "search",
}));
const __VLS_72 = __VLS_71({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "search",
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
let __VLS_75;
const __VLS_76 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_77 } = __VLS_73.slots;
// @ts-ignore
[handleQuery,];
var __VLS_73;
var __VLS_74;
const __VLS_78 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    ...{ 'onClick': {} },
    icon: "refresh",
}));
const __VLS_80 = __VLS_79({
    ...{ 'onClick': {} },
    icon: "refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
let __VLS_83;
const __VLS_84 = ({ click: {} },
    { onClick: (__VLS_ctx.handleResetQuery) });
const { default: __VLS_85 } = __VLS_81.slots;
// @ts-ignore
[handleResetQuery,];
var __VLS_81;
var __VLS_82;
const __VLS_86 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
    ...{ 'onClick': {} },
    type: "success",
    icon: "plus",
}));
const __VLS_88 = __VLS_87({
    ...{ 'onClick': {} },
    type: "success",
    icon: "plus",
}, ...__VLS_functionalComponentArgsRest(__VLS_87));
let __VLS_91;
const __VLS_92 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.handleOpenDialog();
            // @ts-ignore
            [handleOpenDialog,];
        } });
__VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:cms-content:add']) }, null, null);
const { default: __VLS_93 } = __VLS_89.slots;
// @ts-ignore
[vHasPerm,];
var __VLS_89;
var __VLS_90;
const __VLS_94 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    ...{ 'onClick': {} },
    type: "danger",
    disabled: (__VLS_ctx.removeIds.length === 0),
    icon: "delete",
}));
const __VLS_96 = __VLS_95({
    ...{ 'onClick': {} },
    type: "danger",
    disabled: (__VLS_ctx.removeIds.length === 0),
    icon: "delete",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
let __VLS_99;
const __VLS_100 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.handleDelete();
            // @ts-ignore
            [removeIds, handleDelete,];
        } });
__VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:cms-content:delete']) }, null, null);
const { default: __VLS_101 } = __VLS_97.slots;
// @ts-ignore
[vHasPerm,];
var __VLS_97;
var __VLS_98;
// @ts-ignore
[];
var __VLS_67;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_102 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    shadow: "never",
}));
const __VLS_104 = __VLS_103({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
const { default: __VLS_107 } = __VLS_105.slots;
const __VLS_108 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}));
const __VLS_110 = __VLS_109({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
let __VLS_113;
const __VLS_114 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_115 = {};
const { default: __VLS_117 } = __VLS_111.slots;
const __VLS_118 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_120 = __VLS_119({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_119));
// @ts-ignore
[pageData, handleSelectionChange, vLoading, loading,];
const __VLS_124 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
    label: "内容类型",
    width: "150",
    align: "center",
}));
const __VLS_126 = __VLS_125({
    label: "内容类型",
    width: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_125));
const { default: __VLS_129 } = __VLS_127.slots;
{
    const { default: __VLS_130 } = __VLS_127.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_130);
    /** @type {[typeof DictLabel, ]} */ ;
    // @ts-ignore
    DictLabel;
    // @ts-ignore
    const __VLS_131 = __VLS_asFunctionalComponent(DictLabel, new DictLabel({
        modelValue: (scope.row.type),
        code: "CMS_TYPE",
    }));
    const __VLS_132 = __VLS_131({
        modelValue: (scope.row.type),
        code: "CMS_TYPE",
    }, ...__VLS_functionalComponentArgsRest(__VLS_131));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_127;
const __VLS_136 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_137 = __VLS_asFunctionalComponent(__VLS_136, new __VLS_136({
    key: "title",
    label: "标题",
    prop: "title",
    minWidth: "150",
    align: "center",
}));
const __VLS_138 = __VLS_137({
    key: "title",
    label: "标题",
    prop: "title",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_137));
const { default: __VLS_141 } = __VLS_139.slots;
{
    const { default: __VLS_142 } = __VLS_139.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_142);
    const __VLS_143 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_144 = __VLS_asFunctionalComponent(__VLS_143, new __VLS_143({
        ...{ 'onClick': {} },
        type: "primary",
        link: true,
    }));
    const __VLS_145 = __VLS_144({
        ...{ 'onClick': {} },
        type: "primary",
        link: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_144));
    let __VLS_148;
    const __VLS_149 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleViewDetail(scope.row.id);
                // @ts-ignore
                [handleViewDetail,];
            } });
    const { default: __VLS_150 } = __VLS_146.slots;
    (scope.row.title);
    // @ts-ignore
    [];
    var __VLS_146;
    var __VLS_147;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_139;
const __VLS_151 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_152 = __VLS_asFunctionalComponent(__VLS_151, new __VLS_151({
    key: "summary",
    label: "摘要",
    prop: "summary",
    minWidth: "220",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_153 = __VLS_152({
    key: "summary",
    label: "摘要",
    prop: "summary",
    minWidth: "220",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_152));
// @ts-ignore
[];
const __VLS_157 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_158 = __VLS_asFunctionalComponent(__VLS_157, new __VLS_157({
    key: "top",
    label: "置顶",
    prop: "top",
    minWidth: "150",
    align: "center",
}));
const __VLS_159 = __VLS_158({
    key: "top",
    label: "置顶",
    prop: "top",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_158));
const { default: __VLS_162 } = __VLS_160.slots;
{
    const { default: __VLS_163 } = __VLS_160.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_163);
    /** @type {[typeof DictLabel, ]} */ ;
    // @ts-ignore
    DictLabel;
    // @ts-ignore
    const __VLS_164 = __VLS_asFunctionalComponent(DictLabel, new DictLabel({
        modelValue: (scope.row.top),
        code: "YES_NO",
    }));
    const __VLS_165 = __VLS_164({
        modelValue: (scope.row.top),
        code: "YES_NO",
    }, ...__VLS_functionalComponentArgsRest(__VLS_164));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_160;
const __VLS_169 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_170 = __VLS_asFunctionalComponent(__VLS_169, new __VLS_169({
    key: "status",
    label: "发布状态",
    prop: "status",
    minWidth: "150",
    align: "center",
}));
const __VLS_171 = __VLS_170({
    key: "status",
    label: "发布状态",
    prop: "status",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_170));
const { default: __VLS_174 } = __VLS_172.slots;
{
    const { default: __VLS_175 } = __VLS_172.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_175);
    /** @type {[typeof DictLabel, ]} */ ;
    // @ts-ignore
    DictLabel;
    // @ts-ignore
    const __VLS_176 = __VLS_asFunctionalComponent(DictLabel, new DictLabel({
        modelValue: (scope.row.status),
        code: "YES_NO",
    }));
    const __VLS_177 = __VLS_176({
        modelValue: (scope.row.status),
        code: "YES_NO",
    }, ...__VLS_functionalComponentArgsRest(__VLS_176));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_172;
const __VLS_181 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_182 = __VLS_asFunctionalComponent(__VLS_181, new __VLS_181({
    key: "sort",
    label: "排序",
    prop: "sort",
    minWidth: "150",
    align: "center",
}));
const __VLS_183 = __VLS_182({
    key: "sort",
    label: "排序",
    prop: "sort",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_182));
// @ts-ignore
[];
const __VLS_187 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_188 = __VLS_asFunctionalComponent(__VLS_187, new __VLS_187({
    key: "publishTime",
    label: "发布时间",
    prop: "publishTime",
    minWidth: "220",
    align: "center",
}));
const __VLS_189 = __VLS_188({
    key: "publishTime",
    label: "发布时间",
    prop: "publishTime",
    minWidth: "220",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_188));
// @ts-ignore
[];
const __VLS_193 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_194 = __VLS_asFunctionalComponent(__VLS_193, new __VLS_193({
    key: "creator",
    label: "创建人",
    prop: "creator",
    minWidth: "150",
    align: "center",
}));
const __VLS_195 = __VLS_194({
    key: "creator",
    label: "创建人",
    prop: "creator",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_194));
// @ts-ignore
[];
const __VLS_199 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_200 = __VLS_asFunctionalComponent(__VLS_199, new __VLS_199({
    key: "createTime",
    label: "创建时间",
    prop: "createTime",
    minWidth: "220",
    align: "center",
}));
const __VLS_201 = __VLS_200({
    key: "createTime",
    label: "创建时间",
    prop: "createTime",
    minWidth: "220",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_200));
// @ts-ignore
[];
const __VLS_205 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_206 = __VLS_asFunctionalComponent(__VLS_205, new __VLS_205({
    key: "updateTime",
    label: "更新时间",
    prop: "updateTime",
    minWidth: "220",
    align: "center",
}));
const __VLS_207 = __VLS_206({
    key: "updateTime",
    label: "更新时间",
    prop: "updateTime",
    minWidth: "220",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_206));
// @ts-ignore
[];
const __VLS_211 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_212 = __VLS_asFunctionalComponent(__VLS_211, new __VLS_211({
    fixed: "right",
    label: "操作",
    width: "220",
}));
const __VLS_213 = __VLS_212({
    fixed: "right",
    label: "操作",
    width: "220",
}, ...__VLS_functionalComponentArgsRest(__VLS_212));
const { default: __VLS_216 } = __VLS_214.slots;
{
    const { default: __VLS_217 } = __VLS_214.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_217);
    const __VLS_218 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_219 = __VLS_asFunctionalComponent(__VLS_218, new __VLS_218({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
        icon: "edit",
    }));
    const __VLS_220 = __VLS_219({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
        icon: "edit",
    }, ...__VLS_functionalComponentArgsRest(__VLS_219));
    let __VLS_223;
    const __VLS_224 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleOpenDialog(scope.row.id);
                // @ts-ignore
                [handleOpenDialog,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:cms-content:edit']) }, null, null);
    const { default: __VLS_225 } = __VLS_221.slots;
    // @ts-ignore
    [vHasPerm,];
    var __VLS_221;
    var __VLS_222;
    const __VLS_226 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_227 = __VLS_asFunctionalComponent(__VLS_226, new __VLS_226({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        link: true,
        icon: "delete",
    }));
    const __VLS_228 = __VLS_227({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        link: true,
        icon: "delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_227));
    let __VLS_231;
    const __VLS_232 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(scope.row.id);
                // @ts-ignore
                [handleDelete,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:cms-content:delete']) }, null, null);
    const { default: __VLS_233 } = __VLS_229.slots;
    // @ts-ignore
    [vHasPerm,];
    var __VLS_229;
    var __VLS_230;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_214;
// @ts-ignore
[];
var __VLS_111;
var __VLS_112;
const __VLS_234 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_235 = __VLS_asFunctionalComponent(__VLS_234, new __VLS_234({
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
const __VLS_236 = __VLS_235({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_235));
let __VLS_239;
const __VLS_240 = ({ sizeChange: {} },
    { onSizeChange: (__VLS_ctx.handleSizeChange) });
const __VLS_241 = ({ currentChange: {} },
    { onCurrentChange: (__VLS_ctx.handlePageChange) });
// @ts-ignore
[queryParams, queryParams, queryParams, total, disabled, background, handleSizeChange, handlePageChange,];
var __VLS_237;
var __VLS_238;
// @ts-ignore
[];
var __VLS_105;
const __VLS_243 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_244 = __VLS_asFunctionalComponent(__VLS_243, new __VLS_243({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.detailDialog.visible),
    title: (__VLS_ctx.detailDialog.title),
    width: "1200px",
}));
const __VLS_245 = __VLS_244({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.detailDialog.visible),
    title: (__VLS_ctx.detailDialog.title),
    width: "1200px",
}, ...__VLS_functionalComponentArgsRest(__VLS_244));
let __VLS_248;
const __VLS_249 = ({ close: {} },
    { onClose: (__VLS_ctx.handleCloseDetailDialog) });
const { default: __VLS_250 } = __VLS_246.slots;
const __VLS_251 = {}.ElDescriptions;
/** @type {[typeof ___VLS_components.ElDescriptions, typeof ___VLS_components.elDescriptions, typeof ___VLS_components.ElDescriptions, typeof ___VLS_components.elDescriptions, ]} */ ;
// @ts-ignore
ElDescriptions;
// @ts-ignore
const __VLS_252 = __VLS_asFunctionalComponent(__VLS_251, new __VLS_251({
    column: (2),
    border: true,
}));
const __VLS_253 = __VLS_252({
    column: (2),
    border: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_252));
const { default: __VLS_256 } = __VLS_254.slots;
const __VLS_257 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_258 = __VLS_asFunctionalComponent(__VLS_257, new __VLS_257({
    label: "内容类型",
}));
const __VLS_259 = __VLS_258({
    label: "内容类型",
}, ...__VLS_functionalComponentArgsRest(__VLS_258));
const { default: __VLS_262 } = __VLS_260.slots;
/** @type {[typeof DictLabel, ]} */ ;
// @ts-ignore
DictLabel;
// @ts-ignore
const __VLS_263 = __VLS_asFunctionalComponent(DictLabel, new DictLabel({
    modelValue: (__VLS_ctx.detailData.type),
    code: "CMS_TYPE",
}));
const __VLS_264 = __VLS_263({
    modelValue: (__VLS_ctx.detailData.type),
    code: "CMS_TYPE",
}, ...__VLS_functionalComponentArgsRest(__VLS_263));
// @ts-ignore
[detailDialog, detailDialog, handleCloseDetailDialog, detailData,];
// @ts-ignore
[];
var __VLS_260;
const __VLS_268 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_269 = __VLS_asFunctionalComponent(__VLS_268, new __VLS_268({
    label: "发布状态",
}));
const __VLS_270 = __VLS_269({
    label: "发布状态",
}, ...__VLS_functionalComponentArgsRest(__VLS_269));
const { default: __VLS_273 } = __VLS_271.slots;
/** @type {[typeof DictLabel, ]} */ ;
// @ts-ignore
DictLabel;
// @ts-ignore
const __VLS_274 = __VLS_asFunctionalComponent(DictLabel, new DictLabel({
    modelValue: (__VLS_ctx.detailData.status),
    code: "YES_NO",
}));
const __VLS_275 = __VLS_274({
    modelValue: (__VLS_ctx.detailData.status),
    code: "YES_NO",
}, ...__VLS_functionalComponentArgsRest(__VLS_274));
// @ts-ignore
[detailData,];
// @ts-ignore
[];
var __VLS_271;
const __VLS_279 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_280 = __VLS_asFunctionalComponent(__VLS_279, new __VLS_279({
    label: "标题",
    span: (2),
}));
const __VLS_281 = __VLS_280({
    label: "标题",
    span: (2),
}, ...__VLS_functionalComponentArgsRest(__VLS_280));
const { default: __VLS_284 } = __VLS_282.slots;
(__VLS_ctx.detailData.title);
// @ts-ignore
[detailData,];
var __VLS_282;
const __VLS_285 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_286 = __VLS_asFunctionalComponent(__VLS_285, new __VLS_285({
    label: "摘要",
    span: (2),
}));
const __VLS_287 = __VLS_286({
    label: "摘要",
    span: (2),
}, ...__VLS_functionalComponentArgsRest(__VLS_286));
const { default: __VLS_290 } = __VLS_288.slots;
(__VLS_ctx.detailData.summary);
// @ts-ignore
[detailData,];
var __VLS_288;
const __VLS_291 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_292 = __VLS_asFunctionalComponent(__VLS_291, new __VLS_291({
    label: "排序",
}));
const __VLS_293 = __VLS_292({
    label: "排序",
}, ...__VLS_functionalComponentArgsRest(__VLS_292));
const { default: __VLS_296 } = __VLS_294.slots;
(__VLS_ctx.detailData.sort);
// @ts-ignore
[detailData,];
var __VLS_294;
const __VLS_297 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_298 = __VLS_asFunctionalComponent(__VLS_297, new __VLS_297({
    label: "发布时间",
}));
const __VLS_299 = __VLS_298({
    label: "发布时间",
}, ...__VLS_functionalComponentArgsRest(__VLS_298));
const { default: __VLS_302 } = __VLS_300.slots;
(__VLS_ctx.detailData.publishTime);
// @ts-ignore
[detailData,];
var __VLS_300;
const __VLS_303 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_304 = __VLS_asFunctionalComponent(__VLS_303, new __VLS_303({
    label: "创建人",
}));
const __VLS_305 = __VLS_304({
    label: "创建人",
}, ...__VLS_functionalComponentArgsRest(__VLS_304));
const { default: __VLS_308 } = __VLS_306.slots;
(__VLS_ctx.detailData.creator);
// @ts-ignore
[detailData,];
var __VLS_306;
const __VLS_309 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_310 = __VLS_asFunctionalComponent(__VLS_309, new __VLS_309({
    label: "创建时间",
}));
const __VLS_311 = __VLS_310({
    label: "创建时间",
}, ...__VLS_functionalComponentArgsRest(__VLS_310));
const { default: __VLS_314 } = __VLS_312.slots;
(__VLS_ctx.detailData.createTime);
// @ts-ignore
[detailData,];
var __VLS_312;
// @ts-ignore
[];
var __VLS_254;
const __VLS_315 = {}.ElDivider;
/** @type {[typeof ___VLS_components.ElDivider, typeof ___VLS_components.elDivider, typeof ___VLS_components.ElDivider, typeof ___VLS_components.elDivider, ]} */ ;
// @ts-ignore
ElDivider;
// @ts-ignore
const __VLS_316 = __VLS_asFunctionalComponent(__VLS_315, new __VLS_315({
    contentPosition: "left",
}));
const __VLS_317 = __VLS_316({
    contentPosition: "left",
}, ...__VLS_functionalComponentArgsRest(__VLS_316));
const { default: __VLS_320 } = __VLS_318.slots;
// @ts-ignore
[];
var __VLS_318;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-viewer" },
});
__VLS_asFunctionalDirective(___VLS_directives.vHtml)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.detailData.content) }, null, null);
/** @type {__VLS_StyleScopedClasses['content-viewer']} */ ;
{
    const { footer: __VLS_321 } = __VLS_246.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_322 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_323 = __VLS_asFunctionalComponent(__VLS_322, new __VLS_322({
        ...{ 'onClick': {} },
    }));
    const __VLS_324 = __VLS_323({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_323));
    let __VLS_327;
    const __VLS_328 = ({ click: {} },
        { onClick: (__VLS_ctx.handleCloseDetailDialog) });
    const { default: __VLS_329 } = __VLS_325.slots;
    // @ts-ignore
    [handleCloseDetailDialog, detailData,];
    var __VLS_325;
    var __VLS_326;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_246;
var __VLS_247;
const __VLS_330 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_331 = __VLS_asFunctionalComponent(__VLS_330, new __VLS_330({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "1600px",
}));
const __VLS_332 = __VLS_331({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "1600px",
}, ...__VLS_functionalComponentArgsRest(__VLS_331));
let __VLS_335;
const __VLS_336 = ({ close: {} },
    { onClose: (__VLS_ctx.handleCloseDialog) });
const { default: __VLS_337 } = __VLS_333.slots;
const __VLS_338 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_339 = __VLS_asFunctionalComponent(__VLS_338, new __VLS_338({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}));
const __VLS_340 = __VLS_339({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}, ...__VLS_functionalComponentArgsRest(__VLS_339));
var __VLS_343 = {};
const { default: __VLS_345 } = __VLS_341.slots;
const __VLS_346 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_347 = __VLS_asFunctionalComponent(__VLS_346, new __VLS_346({}));
const __VLS_348 = __VLS_347({}, ...__VLS_functionalComponentArgsRest(__VLS_347));
const { default: __VLS_351 } = __VLS_349.slots;
const __VLS_352 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_353 = __VLS_asFunctionalComponent(__VLS_352, new __VLS_352({
    span: (12),
}));
const __VLS_354 = __VLS_353({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_353));
const { default: __VLS_357 } = __VLS_355.slots;
const __VLS_358 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_359 = __VLS_asFunctionalComponent(__VLS_358, new __VLS_358({
    label: "内容类型",
    prop: "type",
}));
const __VLS_360 = __VLS_359({
    label: "内容类型",
    prop: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_359));
const { default: __VLS_363 } = __VLS_361.slots;
/** @type {[typeof Dict, ]} */ ;
// @ts-ignore
Dict;
// @ts-ignore
const __VLS_364 = __VLS_asFunctionalComponent(Dict, new Dict({
    modelValue: (__VLS_ctx.formData.type),
    code: "CMS_TYPE",
}));
const __VLS_365 = __VLS_364({
    modelValue: (__VLS_ctx.formData.type),
    code: "CMS_TYPE",
}, ...__VLS_functionalComponentArgsRest(__VLS_364));
// @ts-ignore
[dialog, dialog, handleCloseDialog, formData, formData, rules,];
// @ts-ignore
[];
var __VLS_361;
// @ts-ignore
[];
var __VLS_355;
const __VLS_369 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_370 = __VLS_asFunctionalComponent(__VLS_369, new __VLS_369({
    span: (12),
}));
const __VLS_371 = __VLS_370({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_370));
const { default: __VLS_374 } = __VLS_372.slots;
const __VLS_375 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_376 = __VLS_asFunctionalComponent(__VLS_375, new __VLS_375({
    label: "标题",
    prop: "title",
}));
const __VLS_377 = __VLS_376({
    label: "标题",
    prop: "title",
}, ...__VLS_functionalComponentArgsRest(__VLS_376));
const { default: __VLS_380 } = __VLS_378.slots;
const __VLS_381 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_382 = __VLS_asFunctionalComponent(__VLS_381, new __VLS_381({
    modelValue: (__VLS_ctx.formData.title),
    placeholder: "标题",
}));
const __VLS_383 = __VLS_382({
    modelValue: (__VLS_ctx.formData.title),
    placeholder: "标题",
}, ...__VLS_functionalComponentArgsRest(__VLS_382));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_378;
// @ts-ignore
[];
var __VLS_372;
const __VLS_387 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_388 = __VLS_asFunctionalComponent(__VLS_387, new __VLS_387({
    span: (12),
}));
const __VLS_389 = __VLS_388({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_388));
const { default: __VLS_392 } = __VLS_390.slots;
const __VLS_393 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_394 = __VLS_asFunctionalComponent(__VLS_393, new __VLS_393({
    label: "发布状态",
    prop: "status",
}));
const __VLS_395 = __VLS_394({
    label: "发布状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_394));
const { default: __VLS_398 } = __VLS_396.slots;
/** @type {[typeof Dict, ]} */ ;
// @ts-ignore
Dict;
// @ts-ignore
const __VLS_399 = __VLS_asFunctionalComponent(Dict, new Dict({
    modelValue: (__VLS_ctx.formData.status),
    code: "YES_NO",
}));
const __VLS_400 = __VLS_399({
    modelValue: (__VLS_ctx.formData.status),
    code: "YES_NO",
}, ...__VLS_functionalComponentArgsRest(__VLS_399));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_396;
// @ts-ignore
[];
var __VLS_390;
const __VLS_404 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_405 = __VLS_asFunctionalComponent(__VLS_404, new __VLS_404({
    span: (12),
}));
const __VLS_406 = __VLS_405({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_405));
const { default: __VLS_409 } = __VLS_407.slots;
const __VLS_410 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_411 = __VLS_asFunctionalComponent(__VLS_410, new __VLS_410({
    label: "排序",
    prop: "sort",
}));
const __VLS_412 = __VLS_411({
    label: "排序",
    prop: "sort",
}, ...__VLS_functionalComponentArgsRest(__VLS_411));
const { default: __VLS_415 } = __VLS_413.slots;
const __VLS_416 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_417 = __VLS_asFunctionalComponent(__VLS_416, new __VLS_416({
    modelValue: (__VLS_ctx.formData.sort),
    placeholder: "排序",
}));
const __VLS_418 = __VLS_417({
    modelValue: (__VLS_ctx.formData.sort),
    placeholder: "排序",
}, ...__VLS_functionalComponentArgsRest(__VLS_417));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_413;
// @ts-ignore
[];
var __VLS_407;
const __VLS_422 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_423 = __VLS_asFunctionalComponent(__VLS_422, new __VLS_422({
    span: (12),
}));
const __VLS_424 = __VLS_423({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_423));
const { default: __VLS_427 } = __VLS_425.slots;
const __VLS_428 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_429 = __VLS_asFunctionalComponent(__VLS_428, new __VLS_428({
    label: "摘要",
    prop: "summary",
}));
const __VLS_430 = __VLS_429({
    label: "摘要",
    prop: "summary",
}, ...__VLS_functionalComponentArgsRest(__VLS_429));
const { default: __VLS_433 } = __VLS_431.slots;
const __VLS_434 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_435 = __VLS_asFunctionalComponent(__VLS_434, new __VLS_434({
    modelValue: (__VLS_ctx.formData.summary),
    ...{ style: {} },
    autosize: ({ minRows: 3, maxRows: 5 }),
    type: "textarea",
    placeholder: "摘要",
}));
const __VLS_436 = __VLS_435({
    modelValue: (__VLS_ctx.formData.summary),
    ...{ style: {} },
    autosize: ({ minRows: 3, maxRows: 5 }),
    type: "textarea",
    placeholder: "摘要",
}, ...__VLS_functionalComponentArgsRest(__VLS_435));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_431;
// @ts-ignore
[];
var __VLS_425;
const __VLS_440 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_441 = __VLS_asFunctionalComponent(__VLS_440, new __VLS_440({
    span: (12),
}));
const __VLS_442 = __VLS_441({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_441));
const { default: __VLS_445 } = __VLS_443.slots;
const __VLS_446 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_447 = __VLS_asFunctionalComponent(__VLS_446, new __VLS_446({
    label: "是否指定",
    prop: "top",
}));
const __VLS_448 = __VLS_447({
    label: "是否指定",
    prop: "top",
}, ...__VLS_functionalComponentArgsRest(__VLS_447));
const { default: __VLS_451 } = __VLS_449.slots;
const __VLS_452 = {}.ElSwitch;
/** @type {[typeof ___VLS_components.ElSwitch, typeof ___VLS_components.elSwitch, ]} */ ;
// @ts-ignore
ElSwitch;
// @ts-ignore
const __VLS_453 = __VLS_asFunctionalComponent(__VLS_452, new __VLS_452({
    modelValue: (__VLS_ctx.formData.top),
    inlinePrompt: true,
    activeText: "是",
    inactiveText: "否",
}));
const __VLS_454 = __VLS_453({
    modelValue: (__VLS_ctx.formData.top),
    inlinePrompt: true,
    activeText: "是",
    inactiveText: "否",
}, ...__VLS_functionalComponentArgsRest(__VLS_453));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_449;
// @ts-ignore
[];
var __VLS_443;
const __VLS_458 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_459 = __VLS_asFunctionalComponent(__VLS_458, new __VLS_458({
    span: (24),
}));
const __VLS_460 = __VLS_459({
    span: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_459));
const { default: __VLS_463 } = __VLS_461.slots;
const __VLS_464 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_465 = __VLS_asFunctionalComponent(__VLS_464, new __VLS_464({
    label: "正文",
    prop: "content",
}));
const __VLS_466 = __VLS_465({
    label: "正文",
    prop: "content",
}, ...__VLS_functionalComponentArgsRest(__VLS_465));
const { default: __VLS_469 } = __VLS_467.slots;
if (__VLS_ctx.editorVisible) {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        key: (__VLS_ctx.editorKey),
        ...{ style: {} },
    });
    const __VLS_470 = {}.Toolbar;
    /** @type {[typeof ___VLS_components.Toolbar, ]} */ ;
    // @ts-ignore
    Toolbar;
    // @ts-ignore
    const __VLS_471 = __VLS_asFunctionalComponent(__VLS_470, new __VLS_470({
        editor: (__VLS_ctx.editorRef),
        defaultConfig: (__VLS_ctx.toolbarConfig),
        ...{ style: {} },
    }));
    const __VLS_472 = __VLS_471({
        editor: (__VLS_ctx.editorRef),
        defaultConfig: (__VLS_ctx.toolbarConfig),
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_471));
    // @ts-ignore
    [editorVisible, editorKey, editorRef, toolbarConfig,];
    const __VLS_476 = {}.Editor;
    /** @type {[typeof ___VLS_components.Editor, ]} */ ;
    // @ts-ignore
    Editor;
    // @ts-ignore
    const __VLS_477 = __VLS_asFunctionalComponent(__VLS_476, new __VLS_476({
        ...{ 'onOnCreated': {} },
        modelValue: (__VLS_ctx.formData.content),
        defaultConfig: (__VLS_ctx.editorConfig),
        ...{ style: {} },
    }));
    const __VLS_478 = __VLS_477({
        ...{ 'onOnCreated': {} },
        modelValue: (__VLS_ctx.formData.content),
        defaultConfig: (__VLS_ctx.editorConfig),
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_477));
    let __VLS_481;
    const __VLS_482 = ({ onCreated: {} },
        { onOnCreated: (__VLS_ctx.handleCreated) });
    // @ts-ignore
    [formData, editorConfig, handleCreated,];
    var __VLS_479;
    var __VLS_480;
}
// @ts-ignore
[];
var __VLS_467;
// @ts-ignore
[];
var __VLS_461;
// @ts-ignore
[];
var __VLS_349;
// @ts-ignore
[];
var __VLS_341;
{
    const { footer: __VLS_484 } = __VLS_333.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_485 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_486 = __VLS_asFunctionalComponent(__VLS_485, new __VLS_485({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_487 = __VLS_486({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_486));
    let __VLS_490;
    const __VLS_491 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleSubmit();
                // @ts-ignore
                [handleSubmit,];
            } });
    const { default: __VLS_492 } = __VLS_488.slots;
    // @ts-ignore
    [];
    var __VLS_488;
    var __VLS_489;
    const __VLS_493 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_494 = __VLS_asFunctionalComponent(__VLS_493, new __VLS_493({
        ...{ 'onClick': {} },
    }));
    const __VLS_495 = __VLS_494({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_494));
    let __VLS_498;
    const __VLS_499 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleCloseDialog();
                // @ts-ignore
                [handleCloseDialog,];
            } });
    const { default: __VLS_500 } = __VLS_496.slots;
    // @ts-ignore
    [];
    var __VLS_496;
    var __VLS_497;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_333;
var __VLS_334;
// @ts-ignore
var __VLS_12 = __VLS_11, __VLS_116 = __VLS_115, __VLS_344 = __VLS_343;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
