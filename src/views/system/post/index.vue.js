import { ref, reactive, onMounted } from 'vue';
import PostAPI from "@/api/sys/post";
import { ElTreeSelect } from 'element-plus';
import { getDeptTree } from '@/api/sys/dept.ts';
defineOptions({
    name: "SysPost",
    inheritAttrs: false,
});
const queryFormRef = ref();
const dataFormRef = ref();
const deptTree = ref([]);
const loading = ref(false);
const removeIds = ref([]);
const total = ref(0);
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
});
// 岗位信息表格数据
const pageData = ref([]);
// 弹窗
const dialog = reactive({
    title: "",
    visible: false,
});
// 岗位信息表单数据
const formData = reactive({});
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
    queryFormRef.value.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
}
/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection) {
    removeIds.value = selection.map((item) => item.id);
}
/** 打开岗位信息弹窗 */
async function handleOpenDialog(id) {
    dialog.visible = true;
    const treeData = await getDeptTree();
    deptTree.value = [{ id: 0, name: "顶级机构", children: treeData }];
    if (id) {
        dialog.title = "修改岗位信息";
        PostAPI.getFormData(id).then((data) => {
            Object.assign(formData, data);
        });
    }
    else {
        dialog.title = "新增岗位信息";
    }
}
/** 提交岗位信息表单 */
function handleSubmit() {
    dataFormRef.value.validate((valid) => {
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
            }
            else {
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
        PostAPI.deleteByIds(ids)
            .then(() => {
            ElMessage.success("删除成功");
            handleResetQuery();
        })
            .finally(() => (loading.value = false));
    }, () => {
        ElMessage.info("已取消删除");
    });
}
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
    label: "岗位名称",
    prop: "postName",
}));
const __VLS_16 = __VLS_15({
    label: "岗位名称",
    prop: "postName",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.postName),
    placeholder: "岗位名称",
    clearable: true,
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.postName),
    placeholder: "岗位名称",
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
    icon: "plus",
}));
const __VLS_52 = __VLS_51({
    ...{ 'onClick': {} },
    type: "success",
    icon: "plus",
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
let __VLS_55;
const __VLS_56 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.handleOpenDialog();
            // @ts-ignore
            [handleOpenDialog,];
        } });
__VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:post:add']) }, null, null);
const { default: __VLS_57 } = __VLS_53.slots;
// @ts-ignore
[vHasPerm,];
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
__VLS_asFunctionalDirective(___VLS_directives.vHasPerm)(null, { ...__VLS_directiveBindingRestFields, value: (['system:post:delete']) }, null, null);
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
    key: "deptName",
    label: "部门",
    prop: "deptName",
    minWidth: "150",
    align: "center",
}));
const __VLS_90 = __VLS_89({
    key: "deptName",
    label: "部门",
    prop: "deptName",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
// @ts-ignore
[];
const __VLS_94 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    key: "postCategory",
    label: "岗位类别编码",
    prop: "postCategory",
    minWidth: "150",
    align: "center",
}));
const __VLS_96 = __VLS_95({
    key: "postCategory",
    label: "岗位类别编码",
    prop: "postCategory",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
// @ts-ignore
[];
const __VLS_100 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    key: "postCode",
    label: "岗位编码",
    prop: "postCode",
    minWidth: "150",
    align: "center",
}));
const __VLS_102 = __VLS_101({
    key: "postCode",
    label: "岗位编码",
    prop: "postCode",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
// @ts-ignore
[];
const __VLS_106 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
    key: "postName",
    label: "岗位名称",
    prop: "postName",
    minWidth: "150",
    align: "center",
}));
const __VLS_108 = __VLS_107({
    key: "postName",
    label: "岗位名称",
    prop: "postName",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
// @ts-ignore
[];
const __VLS_112 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
    key: "postSort",
    label: "显示顺序",
    prop: "postSort",
    minWidth: "150",
    align: "center",
}));
const __VLS_114 = __VLS_113({
    key: "postSort",
    label: "显示顺序",
    prop: "postSort",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_113));
// @ts-ignore
[];
const __VLS_118 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "150",
    align: "center",
}));
const __VLS_120 = __VLS_119({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_119));
const { default: __VLS_123 } = __VLS_121.slots;
{
    const { default: __VLS_124 } = __VLS_121.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_124);
    const __VLS_125 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
        type: (row.status === 1 ? 'success' : 'danger'),
    }));
    const __VLS_127 = __VLS_126({
        type: (row.status === 1 ? 'success' : 'danger'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_126));
    const { default: __VLS_130 } = __VLS_128.slots;
    (row.status === 1 ? '正常' : '禁用');
    // @ts-ignore
    [];
    var __VLS_128;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_121;
const __VLS_131 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
    key: "remark",
    label: "备注",
    prop: "remark",
    minWidth: "150",
    align: "center",
}));
const __VLS_133 = __VLS_132({
    key: "remark",
    label: "备注",
    prop: "remark",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
// @ts-ignore
[];
const __VLS_137 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_138 = __VLS_asFunctionalComponent(__VLS_137, new __VLS_137({
    fixed: "right",
    label: "操作",
    width: "220",
}));
const __VLS_139 = __VLS_138({
    fixed: "right",
    label: "操作",
    width: "220",
}, ...__VLS_functionalComponentArgsRest(__VLS_138));
const { default: __VLS_142 } = __VLS_140.slots;
{
    const { default: __VLS_143 } = __VLS_140.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_143);
    const __VLS_144 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
        icon: "edit",
    }));
    const __VLS_146 = __VLS_145({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        link: true,
        icon: "edit",
    }, ...__VLS_functionalComponentArgsRest(__VLS_145));
    let __VLS_149;
    const __VLS_150 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleOpenDialog(scope.row.id);
                // @ts-ignore
                [handleOpenDialog,];
            } });
    const { default: __VLS_151 } = __VLS_147.slots;
    // @ts-ignore
    [];
    var __VLS_147;
    var __VLS_148;
    const __VLS_152 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        link: true,
        icon: "delete",
    }));
    const __VLS_154 = __VLS_153({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        link: true,
        icon: "delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_153));
    let __VLS_157;
    const __VLS_158 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(scope.row.id);
                // @ts-ignore
                [handleDelete,];
            } });
    const { default: __VLS_159 } = __VLS_155.slots;
    // @ts-ignore
    [];
    var __VLS_155;
    var __VLS_156;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_140;
// @ts-ignore
[];
var __VLS_75;
var __VLS_76;
const __VLS_160 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_161 = __VLS_asFunctionalComponent(__VLS_160, new __VLS_160({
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
const __VLS_162 = __VLS_161({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_161));
let __VLS_165;
const __VLS_166 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.handleQuery(); }) });
const __VLS_167 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.handleQuery(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, handleQuery, handleQuery, total, disabled, background,];
var __VLS_163;
var __VLS_164;
// @ts-ignore
[];
var __VLS_69;
const __VLS_169 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_170 = __VLS_asFunctionalComponent(__VLS_169, new __VLS_169({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "500px",
}));
const __VLS_171 = __VLS_170({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "500px",
}, ...__VLS_functionalComponentArgsRest(__VLS_170));
let __VLS_174;
const __VLS_175 = ({ close: {} },
    { onClose: (__VLS_ctx.handleCloseDialog) });
const { default: __VLS_176 } = __VLS_172.slots;
const __VLS_177 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_178 = __VLS_asFunctionalComponent(__VLS_177, new __VLS_177({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}));
const __VLS_179 = __VLS_178({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}, ...__VLS_functionalComponentArgsRest(__VLS_178));
var __VLS_182 = {};
const { default: __VLS_184 } = __VLS_180.slots;
const __VLS_185 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_186 = __VLS_asFunctionalComponent(__VLS_185, new __VLS_185({
    label: "部门",
    prop: "deptId",
}));
const __VLS_187 = __VLS_186({
    label: "部门",
    prop: "deptId",
}, ...__VLS_functionalComponentArgsRest(__VLS_186));
const { default: __VLS_190 } = __VLS_188.slots;
const __VLS_191 = {}.ElTreeSelect;
/** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
// @ts-ignore
ElTreeSelect;
// @ts-ignore
const __VLS_192 = __VLS_asFunctionalComponent(__VLS_191, new __VLS_191({
    modelValue: (__VLS_ctx.formData.deptId),
    data: (__VLS_ctx.deptTree),
    checkStrictly: true,
    placeholder: "请选择上级机构",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}));
const __VLS_193 = __VLS_192({
    modelValue: (__VLS_ctx.formData.deptId),
    data: (__VLS_ctx.deptTree),
    checkStrictly: true,
    placeholder: "请选择上级机构",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_192));
// @ts-ignore
[dialog, dialog, handleCloseDialog, formData, formData, rules, deptTree,];
// @ts-ignore
[];
var __VLS_188;
const __VLS_197 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_198 = __VLS_asFunctionalComponent(__VLS_197, new __VLS_197({
    label: "岗位类别编码",
    prop: "postCategory",
}));
const __VLS_199 = __VLS_198({
    label: "岗位类别编码",
    prop: "postCategory",
}, ...__VLS_functionalComponentArgsRest(__VLS_198));
const { default: __VLS_202 } = __VLS_200.slots;
const __VLS_203 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_204 = __VLS_asFunctionalComponent(__VLS_203, new __VLS_203({
    modelValue: (__VLS_ctx.formData.postCategory),
    placeholder: "岗位类别编码",
}));
const __VLS_205 = __VLS_204({
    modelValue: (__VLS_ctx.formData.postCategory),
    placeholder: "岗位类别编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_204));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_200;
const __VLS_209 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_210 = __VLS_asFunctionalComponent(__VLS_209, new __VLS_209({
    label: "岗位编码",
    prop: "postCode",
}));
const __VLS_211 = __VLS_210({
    label: "岗位编码",
    prop: "postCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_210));
const { default: __VLS_214 } = __VLS_212.slots;
const __VLS_215 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_216 = __VLS_asFunctionalComponent(__VLS_215, new __VLS_215({
    modelValue: (__VLS_ctx.formData.postCode),
    placeholder: "岗位编码",
}));
const __VLS_217 = __VLS_216({
    modelValue: (__VLS_ctx.formData.postCode),
    placeholder: "岗位编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_216));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_212;
const __VLS_221 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_222 = __VLS_asFunctionalComponent(__VLS_221, new __VLS_221({
    label: "岗位名称",
    prop: "postName",
}));
const __VLS_223 = __VLS_222({
    label: "岗位名称",
    prop: "postName",
}, ...__VLS_functionalComponentArgsRest(__VLS_222));
const { default: __VLS_226 } = __VLS_224.slots;
const __VLS_227 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_228 = __VLS_asFunctionalComponent(__VLS_227, new __VLS_227({
    modelValue: (__VLS_ctx.formData.postName),
    placeholder: "岗位名称",
}));
const __VLS_229 = __VLS_228({
    modelValue: (__VLS_ctx.formData.postName),
    placeholder: "岗位名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_228));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_224;
const __VLS_233 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_234 = __VLS_asFunctionalComponent(__VLS_233, new __VLS_233({
    label: "显示顺序",
    prop: "postSort",
}));
const __VLS_235 = __VLS_234({
    label: "显示顺序",
    prop: "postSort",
}, ...__VLS_functionalComponentArgsRest(__VLS_234));
const { default: __VLS_238 } = __VLS_236.slots;
const __VLS_239 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_240 = __VLS_asFunctionalComponent(__VLS_239, new __VLS_239({
    modelValue: (__VLS_ctx.formData.postSort),
    placeholder: "显示顺序",
}));
const __VLS_241 = __VLS_240({
    modelValue: (__VLS_ctx.formData.postSort),
    placeholder: "显示顺序",
}, ...__VLS_functionalComponentArgsRest(__VLS_240));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_236;
const __VLS_245 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_246 = __VLS_asFunctionalComponent(__VLS_245, new __VLS_245({
    label: "状态",
    prop: "status",
}));
const __VLS_247 = __VLS_246({
    label: "状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_246));
const { default: __VLS_250 } = __VLS_248.slots;
const __VLS_251 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_252 = __VLS_asFunctionalComponent(__VLS_251, new __VLS_251({
    modelValue: (__VLS_ctx.formData.status),
}));
const __VLS_253 = __VLS_252({
    modelValue: (__VLS_ctx.formData.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_252));
const { default: __VLS_256 } = __VLS_254.slots;
const __VLS_257 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_258 = __VLS_asFunctionalComponent(__VLS_257, new __VLS_257({
    value: (1),
}));
const __VLS_259 = __VLS_258({
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_258));
const { default: __VLS_262 } = __VLS_260.slots;
// @ts-ignore
[formData,];
var __VLS_260;
const __VLS_263 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_264 = __VLS_asFunctionalComponent(__VLS_263, new __VLS_263({
    value: (0),
}));
const __VLS_265 = __VLS_264({
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_264));
const { default: __VLS_268 } = __VLS_266.slots;
// @ts-ignore
[];
var __VLS_266;
// @ts-ignore
[];
var __VLS_254;
// @ts-ignore
[];
var __VLS_248;
// @ts-ignore
[];
var __VLS_180;
{
    const { footer: __VLS_269 } = __VLS_172.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_270 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_271 = __VLS_asFunctionalComponent(__VLS_270, new __VLS_270({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_272 = __VLS_271({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_271));
    let __VLS_275;
    const __VLS_276 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleSubmit();
                // @ts-ignore
                [handleSubmit,];
            } });
    const { default: __VLS_277 } = __VLS_273.slots;
    // @ts-ignore
    [];
    var __VLS_273;
    var __VLS_274;
    const __VLS_278 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_279 = __VLS_asFunctionalComponent(__VLS_278, new __VLS_278({
        ...{ 'onClick': {} },
    }));
    const __VLS_280 = __VLS_279({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_279));
    let __VLS_283;
    const __VLS_284 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleCloseDialog();
                // @ts-ignore
                [handleCloseDialog,];
            } });
    const { default: __VLS_285 } = __VLS_281.slots;
    // @ts-ignore
    [];
    var __VLS_281;
    var __VLS_282;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_172;
var __VLS_173;
// @ts-ignore
var __VLS_12 = __VLS_11, __VLS_80 = __VLS_79, __VLS_183 = __VLS_182;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
