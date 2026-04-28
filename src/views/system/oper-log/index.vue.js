import { ref, reactive, onMounted } from 'vue';
defineOptions({
    name: "OperLog",
    inheritAttrs: false,
});
import OperLogAPI from "@/api/sys/oper-log-api";
const queryFormRef = ref();
const dataFormRef = ref();
const loading = ref(false);
const removeIds = ref([]);
const total = ref(0);
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
});
// 系统操作日志表格数据
const pageData = ref([]);
// 弹窗
const dialog = reactive({
    title: "",
    visible: false,
});
// 系统操作日志表单数据
const formData = reactive({});
// 系统操作日志表单校验规则
const rules = reactive({});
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
    queryFormRef.value.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
}
/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection) {
    removeIds.value = selection.map((item) => item.id);
}
/** 打开系统操作日志弹窗 */
function handleOpenDialog(id) {
    dialog.visible = true;
    if (id) {
        dialog.title = "修改系统操作日志";
        OperLogAPI.getFormData(id).then((data) => {
            Object.assign(formData, data);
        });
    }
    else {
        dialog.title = "新增系统操作日志";
    }
}
/** 提交系统操作日志表单 */
function handleSubmit() {
    dataFormRef.value.validate((valid) => {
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
            }
            else {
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
        OperLogAPI.deleteByIds(ids)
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
    label: "模块名称",
    prop: "module",
}));
const __VLS_16 = __VLS_15({
    label: "模块名称",
    prop: "module",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.module),
    placeholder: "模块名称",
    clearable: true,
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.module),
    placeholder: "模块名称",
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
    label: "方法名",
    prop: "method",
}));
const __VLS_30 = __VLS_29({
    label: "方法名",
    prop: "method",
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
const { default: __VLS_33 } = __VLS_31.slots;
const __VLS_34 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.method),
    placeholder: "方法名",
    clearable: true,
}));
const __VLS_36 = __VLS_35({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.method),
    placeholder: "方法名",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
let __VLS_39;
const __VLS_40 = ({ keyup: {} },
    { onKeyup: (...[$event]) => {
            __VLS_ctx.handleQuery();
            // @ts-ignore
            [queryParams, handleQuery,];
        } });
// @ts-ignore
[];
var __VLS_37;
var __VLS_38;
// @ts-ignore
[];
var __VLS_31;
const __VLS_42 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    label: "请求方式",
    prop: "requestMethod",
}));
const __VLS_44 = __VLS_43({
    label: "请求方式",
    prop: "requestMethod",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
const { default: __VLS_47 } = __VLS_45.slots;
const __VLS_48 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.requestMethod),
    placeholder: "请求方式",
    clearable: true,
}));
const __VLS_50 = __VLS_49({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.requestMethod),
    placeholder: "请求方式",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
let __VLS_53;
const __VLS_54 = ({ keyup: {} },
    { onKeyup: (...[$event]) => {
            __VLS_ctx.handleQuery();
            // @ts-ignore
            [queryParams, handleQuery,];
        } });
// @ts-ignore
[];
var __VLS_51;
var __VLS_52;
// @ts-ignore
[];
var __VLS_45;
const __VLS_56 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
    ...{ class: "search-buttons" },
}));
const __VLS_58 = __VLS_57({
    ...{ class: "search-buttons" },
}, ...__VLS_functionalComponentArgsRest(__VLS_57));
/** @type {__VLS_StyleScopedClasses['search-buttons']} */ ;
const { default: __VLS_61 } = __VLS_59.slots;
const __VLS_62 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(__VLS_62, new __VLS_62({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "search",
}));
const __VLS_64 = __VLS_63({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "search",
}, ...__VLS_functionalComponentArgsRest(__VLS_63));
let __VLS_67;
const __VLS_68 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_69 } = __VLS_65.slots;
// @ts-ignore
[handleQuery,];
var __VLS_65;
var __VLS_66;
const __VLS_70 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
    ...{ 'onClick': {} },
    icon: "refresh",
}));
const __VLS_72 = __VLS_71({
    ...{ 'onClick': {} },
    icon: "refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
let __VLS_75;
const __VLS_76 = ({ click: {} },
    { onClick: (__VLS_ctx.handleResetQuery) });
const { default: __VLS_77 } = __VLS_73.slots;
// @ts-ignore
[handleResetQuery,];
var __VLS_73;
var __VLS_74;
// @ts-ignore
[];
var __VLS_59;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_78 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    shadow: "never",
}));
const __VLS_80 = __VLS_79({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
const { default: __VLS_83 } = __VLS_81.slots;
const __VLS_84 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}));
const __VLS_86 = __VLS_85({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
let __VLS_89;
const __VLS_90 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_91 = {};
const { default: __VLS_93 } = __VLS_87.slots;
const __VLS_94 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    key: "module",
    label: "模块名称",
    prop: "module",
    minWidth: "150",
    align: "center",
}));
const __VLS_96 = __VLS_95({
    key: "module",
    label: "模块名称",
    prop: "module",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
// @ts-ignore
[pageData, handleSelectionChange, vLoading, loading,];
const __VLS_100 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    key: "type",
    label: "操作类型",
    prop: "type",
    minWidth: "150",
    align: "center",
}));
const __VLS_102 = __VLS_101({
    key: "type",
    label: "操作类型",
    prop: "type",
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
    key: "method",
    label: "方法名",
    prop: "method",
    minWidth: "200",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_108 = __VLS_107({
    key: "method",
    label: "方法名",
    prop: "method",
    minWidth: "200",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
// @ts-ignore
[];
const __VLS_112 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
    key: "requestMethod",
    label: "请求方式",
    prop: "requestMethod",
    minWidth: "100",
    align: "center",
}));
const __VLS_114 = __VLS_113({
    key: "requestMethod",
    label: "请求方式",
    prop: "requestMethod",
    minWidth: "100",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_113));
// @ts-ignore
[];
const __VLS_118 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
    key: "operName",
    label: "操作人",
    prop: "operName",
    minWidth: "100",
    align: "center",
}));
const __VLS_120 = __VLS_119({
    key: "operName",
    label: "操作人",
    prop: "operName",
    minWidth: "100",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_119));
// @ts-ignore
[];
const __VLS_124 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
    key: "operIp",
    label: "操作IP",
    prop: "operIp",
    minWidth: "110",
    align: "center",
}));
const __VLS_126 = __VLS_125({
    key: "operIp",
    label: "操作IP",
    prop: "operIp",
    minWidth: "110",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_125));
// @ts-ignore
[];
const __VLS_130 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_131 = __VLS_asFunctionalComponent(__VLS_130, new __VLS_130({
    key: "operUrl",
    label: "请求URL",
    prop: "operUrl",
    minWidth: "180",
    align: "center",
}));
const __VLS_132 = __VLS_131({
    key: "operUrl",
    label: "请求URL",
    prop: "operUrl",
    minWidth: "180",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_131));
// @ts-ignore
[];
const __VLS_136 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_137 = __VLS_asFunctionalComponent(__VLS_136, new __VLS_136({
    key: "operParam",
    label: "请求参数",
    prop: "operParam",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_138 = __VLS_137({
    key: "operParam",
    label: "请求参数",
    prop: "operParam",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_137));
// @ts-ignore
[];
const __VLS_142 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_143 = __VLS_asFunctionalComponent(__VLS_142, new __VLS_142({
    key: "jsonResult",
    label: "返回结果",
    prop: "jsonResult",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_144 = __VLS_143({
    key: "jsonResult",
    label: "返回结果",
    prop: "jsonResult",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_143));
// @ts-ignore
[];
const __VLS_148 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_149 = __VLS_asFunctionalComponent(__VLS_148, new __VLS_148({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "90",
    align: "center",
}));
const __VLS_150 = __VLS_149({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "90",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_149));
const { default: __VLS_153 } = __VLS_151.slots;
{
    const { default: __VLS_154 } = __VLS_151.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_154);
    if (scope.row.status === 0) {
        const __VLS_155 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_156 = __VLS_asFunctionalComponent(__VLS_155, new __VLS_155({
            type: "danger",
        }));
        const __VLS_157 = __VLS_156({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_156));
        const { default: __VLS_160 } = __VLS_158.slots;
        // @ts-ignore
        [];
        var __VLS_158;
    }
    else {
        const __VLS_161 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_162 = __VLS_asFunctionalComponent(__VLS_161, new __VLS_161({}));
        const __VLS_163 = __VLS_162({}, ...__VLS_functionalComponentArgsRest(__VLS_162));
        const { default: __VLS_166 } = __VLS_164.slots;
        // @ts-ignore
        [];
        var __VLS_164;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_151;
const __VLS_167 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_168 = __VLS_asFunctionalComponent(__VLS_167, new __VLS_167({
    key: "errorMsg",
    label: "错误信息",
    prop: "errorMsg",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_169 = __VLS_168({
    key: "errorMsg",
    label: "错误信息",
    prop: "errorMsg",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_168));
// @ts-ignore
[];
const __VLS_173 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_174 = __VLS_asFunctionalComponent(__VLS_173, new __VLS_173({
    key: "operTime",
    label: "操作时间",
    prop: "operTime",
    minWidth: "180",
    align: "center",
}));
const __VLS_175 = __VLS_174({
    key: "operTime",
    label: "操作时间",
    prop: "operTime",
    minWidth: "180",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_174));
// @ts-ignore
[];
const __VLS_179 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_180 = __VLS_asFunctionalComponent(__VLS_179, new __VLS_179({
    key: "executionTime",
    label: "执行时间(ms)",
    prop: "executionTime",
    minWidth: "180",
    align: "center",
}));
const __VLS_181 = __VLS_180({
    key: "executionTime",
    label: "执行时间(ms)",
    prop: "executionTime",
    minWidth: "180",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_180));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_87;
var __VLS_88;
const __VLS_185 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_186 = __VLS_asFunctionalComponent(__VLS_185, new __VLS_185({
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
const __VLS_187 = __VLS_186({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_186));
let __VLS_190;
const __VLS_191 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.handleQuery(); }) });
const __VLS_192 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.handleQuery(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, handleQuery, handleQuery, total, disabled, background,];
var __VLS_188;
var __VLS_189;
// @ts-ignore
[];
var __VLS_81;
const __VLS_194 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "500px",
}));
const __VLS_196 = __VLS_195({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "500px",
}, ...__VLS_functionalComponentArgsRest(__VLS_195));
let __VLS_199;
const __VLS_200 = ({ close: {} },
    { onClose: (__VLS_ctx.handleCloseDialog) });
const { default: __VLS_201 } = __VLS_197.slots;
const __VLS_202 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_203 = __VLS_asFunctionalComponent(__VLS_202, new __VLS_202({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}));
const __VLS_204 = __VLS_203({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}, ...__VLS_functionalComponentArgsRest(__VLS_203));
var __VLS_207 = {};
const { default: __VLS_209 } = __VLS_205.slots;
const __VLS_210 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_211 = __VLS_asFunctionalComponent(__VLS_210, new __VLS_210({
    label: "模块名称",
    prop: "module",
}));
const __VLS_212 = __VLS_211({
    label: "模块名称",
    prop: "module",
}, ...__VLS_functionalComponentArgsRest(__VLS_211));
const { default: __VLS_215 } = __VLS_213.slots;
const __VLS_216 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_217 = __VLS_asFunctionalComponent(__VLS_216, new __VLS_216({
    modelValue: (__VLS_ctx.formData.module),
    placeholder: "模块名称",
}));
const __VLS_218 = __VLS_217({
    modelValue: (__VLS_ctx.formData.module),
    placeholder: "模块名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_217));
// @ts-ignore
[dialog, dialog, handleCloseDialog, formData, formData, rules,];
// @ts-ignore
[];
var __VLS_213;
const __VLS_222 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_223 = __VLS_asFunctionalComponent(__VLS_222, new __VLS_222({
    label: "操作类型",
    prop: "type",
}));
const __VLS_224 = __VLS_223({
    label: "操作类型",
    prop: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_223));
const { default: __VLS_227 } = __VLS_225.slots;
const __VLS_228 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_229 = __VLS_asFunctionalComponent(__VLS_228, new __VLS_228({
    modelValue: (__VLS_ctx.formData.type),
    placeholder: "操作类型",
}));
const __VLS_230 = __VLS_229({
    modelValue: (__VLS_ctx.formData.type),
    placeholder: "操作类型",
}, ...__VLS_functionalComponentArgsRest(__VLS_229));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_225;
const __VLS_234 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_235 = __VLS_asFunctionalComponent(__VLS_234, new __VLS_234({
    label: "方法名",
    prop: "method",
}));
const __VLS_236 = __VLS_235({
    label: "方法名",
    prop: "method",
}, ...__VLS_functionalComponentArgsRest(__VLS_235));
const { default: __VLS_239 } = __VLS_237.slots;
const __VLS_240 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_241 = __VLS_asFunctionalComponent(__VLS_240, new __VLS_240({
    modelValue: (__VLS_ctx.formData.method),
    placeholder: "方法名",
}));
const __VLS_242 = __VLS_241({
    modelValue: (__VLS_ctx.formData.method),
    placeholder: "方法名",
}, ...__VLS_functionalComponentArgsRest(__VLS_241));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_237;
const __VLS_246 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_247 = __VLS_asFunctionalComponent(__VLS_246, new __VLS_246({
    label: "请求方式",
    prop: "requestMethod",
}));
const __VLS_248 = __VLS_247({
    label: "请求方式",
    prop: "requestMethod",
}, ...__VLS_functionalComponentArgsRest(__VLS_247));
const { default: __VLS_251 } = __VLS_249.slots;
const __VLS_252 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_253 = __VLS_asFunctionalComponent(__VLS_252, new __VLS_252({
    modelValue: (__VLS_ctx.formData.requestMethod),
    placeholder: "请求方式",
}));
const __VLS_254 = __VLS_253({
    modelValue: (__VLS_ctx.formData.requestMethod),
    placeholder: "请求方式",
}, ...__VLS_functionalComponentArgsRest(__VLS_253));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_249;
const __VLS_258 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_259 = __VLS_asFunctionalComponent(__VLS_258, new __VLS_258({
    label: "操作人",
    prop: "operName",
}));
const __VLS_260 = __VLS_259({
    label: "操作人",
    prop: "operName",
}, ...__VLS_functionalComponentArgsRest(__VLS_259));
const { default: __VLS_263 } = __VLS_261.slots;
const __VLS_264 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_265 = __VLS_asFunctionalComponent(__VLS_264, new __VLS_264({
    modelValue: (__VLS_ctx.formData.operName),
    placeholder: "操作人",
}));
const __VLS_266 = __VLS_265({
    modelValue: (__VLS_ctx.formData.operName),
    placeholder: "操作人",
}, ...__VLS_functionalComponentArgsRest(__VLS_265));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_261;
const __VLS_270 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_271 = __VLS_asFunctionalComponent(__VLS_270, new __VLS_270({
    label: "操作IP",
    prop: "operIp",
}));
const __VLS_272 = __VLS_271({
    label: "操作IP",
    prop: "operIp",
}, ...__VLS_functionalComponentArgsRest(__VLS_271));
const { default: __VLS_275 } = __VLS_273.slots;
const __VLS_276 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_277 = __VLS_asFunctionalComponent(__VLS_276, new __VLS_276({
    modelValue: (__VLS_ctx.formData.operIp),
    placeholder: "操作IP",
}));
const __VLS_278 = __VLS_277({
    modelValue: (__VLS_ctx.formData.operIp),
    placeholder: "操作IP",
}, ...__VLS_functionalComponentArgsRest(__VLS_277));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_273;
const __VLS_282 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_283 = __VLS_asFunctionalComponent(__VLS_282, new __VLS_282({
    label: "请求URL",
    prop: "operUrl",
}));
const __VLS_284 = __VLS_283({
    label: "请求URL",
    prop: "operUrl",
}, ...__VLS_functionalComponentArgsRest(__VLS_283));
const { default: __VLS_287 } = __VLS_285.slots;
const __VLS_288 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_289 = __VLS_asFunctionalComponent(__VLS_288, new __VLS_288({
    modelValue: (__VLS_ctx.formData.operUrl),
    placeholder: "请求URL",
}));
const __VLS_290 = __VLS_289({
    modelValue: (__VLS_ctx.formData.operUrl),
    placeholder: "请求URL",
}, ...__VLS_functionalComponentArgsRest(__VLS_289));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_285;
const __VLS_294 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_295 = __VLS_asFunctionalComponent(__VLS_294, new __VLS_294({
    label: "请求参数",
    prop: "operParam",
}));
const __VLS_296 = __VLS_295({
    label: "请求参数",
    prop: "operParam",
}, ...__VLS_functionalComponentArgsRest(__VLS_295));
const { default: __VLS_299 } = __VLS_297.slots;
const __VLS_300 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_301 = __VLS_asFunctionalComponent(__VLS_300, new __VLS_300({
    modelValue: (__VLS_ctx.formData.operParam),
    placeholder: "请求参数",
}));
const __VLS_302 = __VLS_301({
    modelValue: (__VLS_ctx.formData.operParam),
    placeholder: "请求参数",
}, ...__VLS_functionalComponentArgsRest(__VLS_301));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_297;
const __VLS_306 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_307 = __VLS_asFunctionalComponent(__VLS_306, new __VLS_306({
    label: "返回结果",
    prop: "jsonResult",
}));
const __VLS_308 = __VLS_307({
    label: "返回结果",
    prop: "jsonResult",
}, ...__VLS_functionalComponentArgsRest(__VLS_307));
const { default: __VLS_311 } = __VLS_309.slots;
const __VLS_312 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_313 = __VLS_asFunctionalComponent(__VLS_312, new __VLS_312({
    modelValue: (__VLS_ctx.formData.jsonResult),
    placeholder: "返回结果",
}));
const __VLS_314 = __VLS_313({
    modelValue: (__VLS_ctx.formData.jsonResult),
    placeholder: "返回结果",
}, ...__VLS_functionalComponentArgsRest(__VLS_313));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_309;
const __VLS_318 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_319 = __VLS_asFunctionalComponent(__VLS_318, new __VLS_318({
    label: "0失败 1成功",
    prop: "status",
}));
const __VLS_320 = __VLS_319({
    label: "0失败 1成功",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_319));
const { default: __VLS_323 } = __VLS_321.slots;
const __VLS_324 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_325 = __VLS_asFunctionalComponent(__VLS_324, new __VLS_324({
    modelValue: (__VLS_ctx.formData.status),
    placeholder: "0失败 1成功",
}));
const __VLS_326 = __VLS_325({
    modelValue: (__VLS_ctx.formData.status),
    placeholder: "0失败 1成功",
}, ...__VLS_functionalComponentArgsRest(__VLS_325));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_321;
const __VLS_330 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_331 = __VLS_asFunctionalComponent(__VLS_330, new __VLS_330({
    label: "错误信息",
    prop: "errorMsg",
}));
const __VLS_332 = __VLS_331({
    label: "错误信息",
    prop: "errorMsg",
}, ...__VLS_functionalComponentArgsRest(__VLS_331));
const { default: __VLS_335 } = __VLS_333.slots;
const __VLS_336 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_337 = __VLS_asFunctionalComponent(__VLS_336, new __VLS_336({
    modelValue: (__VLS_ctx.formData.errorMsg),
    placeholder: "错误信息",
}));
const __VLS_338 = __VLS_337({
    modelValue: (__VLS_ctx.formData.errorMsg),
    placeholder: "错误信息",
}, ...__VLS_functionalComponentArgsRest(__VLS_337));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_333;
const __VLS_342 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_343 = __VLS_asFunctionalComponent(__VLS_342, new __VLS_342({
    label: "操作时间",
    prop: "operTime",
}));
const __VLS_344 = __VLS_343({
    label: "操作时间",
    prop: "operTime",
}, ...__VLS_functionalComponentArgsRest(__VLS_343));
const { default: __VLS_347 } = __VLS_345.slots;
const __VLS_348 = {}.ElDatePicker;
/** @type {[typeof ___VLS_components.ElDatePicker, typeof ___VLS_components.elDatePicker, ]} */ ;
// @ts-ignore
ElDatePicker;
// @ts-ignore
const __VLS_349 = __VLS_asFunctionalComponent(__VLS_348, new __VLS_348({
    modelValue: (__VLS_ctx.formData.operTime),
    type: "datetime",
    placeholder: "操作时间",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
}));
const __VLS_350 = __VLS_349({
    modelValue: (__VLS_ctx.formData.operTime),
    type: "datetime",
    placeholder: "操作时间",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
}, ...__VLS_functionalComponentArgsRest(__VLS_349));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_345;
// @ts-ignore
[];
var __VLS_205;
{
    const { footer: __VLS_354 } = __VLS_197.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_355 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_356 = __VLS_asFunctionalComponent(__VLS_355, new __VLS_355({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_357 = __VLS_356({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_356));
    let __VLS_360;
    const __VLS_361 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleSubmit();
                // @ts-ignore
                [handleSubmit,];
            } });
    const { default: __VLS_362 } = __VLS_358.slots;
    // @ts-ignore
    [];
    var __VLS_358;
    var __VLS_359;
    const __VLS_363 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_364 = __VLS_asFunctionalComponent(__VLS_363, new __VLS_363({
        ...{ 'onClick': {} },
    }));
    const __VLS_365 = __VLS_364({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_364));
    let __VLS_368;
    const __VLS_369 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleCloseDialog();
                // @ts-ignore
                [handleCloseDialog,];
            } });
    const { default: __VLS_370 } = __VLS_366.slots;
    // @ts-ignore
    [];
    var __VLS_366;
    var __VLS_367;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_197;
var __VLS_198;
// @ts-ignore
var __VLS_12 = __VLS_11, __VLS_92 = __VLS_91, __VLS_208 = __VLS_207;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
