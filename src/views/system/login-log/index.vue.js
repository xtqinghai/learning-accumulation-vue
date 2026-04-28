import { ref, reactive, onMounted } from 'vue';
defineOptions({
    name: "LoginLog",
    inheritAttrs: false,
});
import LoginLogAPI from "@/api/sys/login-log-api";
const queryFormRef = ref();
const dataFormRef = ref();
const loading = ref(false);
const removeIds = ref([]);
const total = ref(0);
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
});
// 系统登录日志表格数据
const pageData = ref([]);
// 弹窗
const dialog = reactive({
    title: "",
    visible: false,
});
// 系统登录日志表单数据
const formData = reactive({});
// 系统登录日志表单校验规则
const rules = reactive({
    username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
});
/** 查询系统登录日志 */
function handleQuery() {
    loading.value = true;
    LoginLogAPI.getPage(queryParams)
        .then((data) => {
        console.log("getPage");
        console.log(data);
        pageData.value = data.records;
        total.value = data.total;
    })
        .finally(() => {
        loading.value = false;
    });
}
/** 重置系统登录日志查询 */
function handleResetQuery() {
    queryFormRef.value.resetFields();
    queryParams.pageNum = 1;
    handleQuery();
}
/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection) {
    removeIds.value = selection.map((item) => item.id);
}
/** 打开系统登录日志弹窗 */
function handleOpenDialog(id) {
    dialog.visible = true;
    if (id) {
        dialog.title = "修改系统登录日志";
        LoginLogAPI.getFormData(id).then((data) => {
            Object.assign(formData, data);
        });
    }
    else {
        dialog.title = "新增系统登录日志";
    }
}
/** 提交系统登录日志表单 */
function handleSubmit() {
    dataFormRef.value.validate((valid) => {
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
            }
            else {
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
        LoginLogAPI.deleteByIds(ids)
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
    label: "用户名",
    prop: "username",
}));
const __VLS_16 = __VLS_15({
    label: "用户名",
    prop: "username",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.username),
    placeholder: "用户名",
    clearable: true,
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.username),
    placeholder: "用户名",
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
// @ts-ignore
[];
var __VLS_31;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_50 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
    shadow: "never",
}));
const __VLS_52 = __VLS_51({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
const { default: __VLS_55 } = __VLS_53.slots;
const __VLS_56 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}));
const __VLS_58 = __VLS_57({
    ...{ 'onSelectionChange': {} },
    ref: "dataTableRef",
    data: (__VLS_ctx.pageData),
    highlightCurrentRow: true,
    border: true,
    height: "calc(100vh - 235px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_57));
let __VLS_61;
const __VLS_62 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_63 = {};
const { default: __VLS_65 } = __VLS_59.slots;
const __VLS_66 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    key: "username",
    label: "用户名",
    prop: "username",
    minWidth: "150",
    align: "center",
}));
const __VLS_68 = __VLS_67({
    key: "username",
    label: "用户名",
    prop: "username",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
// @ts-ignore
[pageData, handleSelectionChange, vLoading, loading,];
const __VLS_72 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    key: "ip",
    label: "登录IP",
    prop: "ip",
    minWidth: "150",
    align: "center",
}));
const __VLS_74 = __VLS_73({
    key: "ip",
    label: "登录IP",
    prop: "ip",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
// @ts-ignore
[];
const __VLS_78 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    key: "location",
    label: "IP归属地",
    prop: "location",
    minWidth: "150",
    align: "center",
}));
const __VLS_80 = __VLS_79({
    key: "location",
    label: "IP归属地",
    prop: "location",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
// @ts-ignore
[];
const __VLS_84 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    key: "browser",
    label: "浏览器",
    prop: "browser",
    minWidth: "180",
    align: "center",
}));
const __VLS_86 = __VLS_85({
    key: "browser",
    label: "浏览器",
    prop: "browser",
    minWidth: "180",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
// @ts-ignore
[];
const __VLS_90 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    key: "os",
    label: "操作系统",
    prop: "os",
    minWidth: "180",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_92 = __VLS_91({
    key: "os",
    label: "操作系统",
    prop: "os",
    minWidth: "180",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
// @ts-ignore
[];
const __VLS_96 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "110",
    align: "center",
}));
const __VLS_98 = __VLS_97({
    key: "status",
    label: "状态",
    prop: "status",
    minWidth: "110",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
const { default: __VLS_101 } = __VLS_99.slots;
{
    const { default: __VLS_102 } = __VLS_99.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_102);
    if (scope.row.status === 1) {
        const __VLS_103 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
            type: "success",
        }));
        const __VLS_105 = __VLS_104({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_104));
        const { default: __VLS_108 } = __VLS_106.slots;
        // @ts-ignore
        [];
        var __VLS_106;
    }
    else {
        const __VLS_109 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_110 = __VLS_asFunctionalComponent(__VLS_109, new __VLS_109({
            type: "danger",
        }));
        const __VLS_111 = __VLS_110({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_110));
        const { default: __VLS_114 } = __VLS_112.slots;
        // @ts-ignore
        [];
        var __VLS_112;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_99;
const __VLS_115 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_116 = __VLS_asFunctionalComponent(__VLS_115, new __VLS_115({
    key: "msg",
    label: "提示信息",
    prop: "msg",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}));
const __VLS_117 = __VLS_116({
    key: "msg",
    label: "提示信息",
    prop: "msg",
    minWidth: "150",
    align: "center",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_116));
// @ts-ignore
[];
const __VLS_121 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_122 = __VLS_asFunctionalComponent(__VLS_121, new __VLS_121({
    key: "loginTime",
    label: "登录时间",
    prop: "loginTime",
    minWidth: "150",
    align: "center",
}));
const __VLS_123 = __VLS_122({
    key: "loginTime",
    label: "登录时间",
    prop: "loginTime",
    minWidth: "150",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_122));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_59;
var __VLS_60;
const __VLS_127 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_128 = __VLS_asFunctionalComponent(__VLS_127, new __VLS_127({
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
const __VLS_129 = __VLS_128({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_128));
let __VLS_132;
const __VLS_133 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.handleQuery(); }) });
const __VLS_134 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.handleQuery(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, handleQuery, handleQuery, total, disabled, background,];
var __VLS_130;
var __VLS_131;
// @ts-ignore
[];
var __VLS_53;
const __VLS_136 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_137 = __VLS_asFunctionalComponent(__VLS_136, new __VLS_136({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "500px",
}));
const __VLS_138 = __VLS_137({
    ...{ 'onClose': {} },
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "500px",
}, ...__VLS_functionalComponentArgsRest(__VLS_137));
let __VLS_141;
const __VLS_142 = ({ close: {} },
    { onClose: (__VLS_ctx.handleCloseDialog) });
const { default: __VLS_143 } = __VLS_139.slots;
const __VLS_144 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}));
const __VLS_146 = __VLS_145({
    ref: "dataFormRef",
    model: (__VLS_ctx.formData),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}, ...__VLS_functionalComponentArgsRest(__VLS_145));
var __VLS_149 = {};
const { default: __VLS_151 } = __VLS_147.slots;
const __VLS_152 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({
    label: "用户名",
    prop: "username",
}));
const __VLS_154 = __VLS_153({
    label: "用户名",
    prop: "username",
}, ...__VLS_functionalComponentArgsRest(__VLS_153));
const { default: __VLS_157 } = __VLS_155.slots;
const __VLS_158 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_159 = __VLS_asFunctionalComponent(__VLS_158, new __VLS_158({
    modelValue: (__VLS_ctx.formData.username),
    placeholder: "用户名",
}));
const __VLS_160 = __VLS_159({
    modelValue: (__VLS_ctx.formData.username),
    placeholder: "用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_159));
// @ts-ignore
[dialog, dialog, handleCloseDialog, formData, formData, rules,];
// @ts-ignore
[];
var __VLS_155;
const __VLS_164 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_165 = __VLS_asFunctionalComponent(__VLS_164, new __VLS_164({
    label: "登录IP",
    prop: "ip",
}));
const __VLS_166 = __VLS_165({
    label: "登录IP",
    prop: "ip",
}, ...__VLS_functionalComponentArgsRest(__VLS_165));
const { default: __VLS_169 } = __VLS_167.slots;
const __VLS_170 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_171 = __VLS_asFunctionalComponent(__VLS_170, new __VLS_170({
    modelValue: (__VLS_ctx.formData.ip),
    placeholder: "登录IP",
}));
const __VLS_172 = __VLS_171({
    modelValue: (__VLS_ctx.formData.ip),
    placeholder: "登录IP",
}, ...__VLS_functionalComponentArgsRest(__VLS_171));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_167;
const __VLS_176 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_177 = __VLS_asFunctionalComponent(__VLS_176, new __VLS_176({
    label: "IP归属地",
    prop: "location",
}));
const __VLS_178 = __VLS_177({
    label: "IP归属地",
    prop: "location",
}, ...__VLS_functionalComponentArgsRest(__VLS_177));
const { default: __VLS_181 } = __VLS_179.slots;
const __VLS_182 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_183 = __VLS_asFunctionalComponent(__VLS_182, new __VLS_182({
    modelValue: (__VLS_ctx.formData.location),
    placeholder: "IP归属地",
}));
const __VLS_184 = __VLS_183({
    modelValue: (__VLS_ctx.formData.location),
    placeholder: "IP归属地",
}, ...__VLS_functionalComponentArgsRest(__VLS_183));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_179;
const __VLS_188 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({
    label: "浏览器",
    prop: "browser",
}));
const __VLS_190 = __VLS_189({
    label: "浏览器",
    prop: "browser",
}, ...__VLS_functionalComponentArgsRest(__VLS_189));
const { default: __VLS_193 } = __VLS_191.slots;
const __VLS_194 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({
    modelValue: (__VLS_ctx.formData.browser),
    placeholder: "浏览器",
}));
const __VLS_196 = __VLS_195({
    modelValue: (__VLS_ctx.formData.browser),
    placeholder: "浏览器",
}, ...__VLS_functionalComponentArgsRest(__VLS_195));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_191;
const __VLS_200 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
    label: "操作系统",
    prop: "os",
}));
const __VLS_202 = __VLS_201({
    label: "操作系统",
    prop: "os",
}, ...__VLS_functionalComponentArgsRest(__VLS_201));
const { default: __VLS_205 } = __VLS_203.slots;
const __VLS_206 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_207 = __VLS_asFunctionalComponent(__VLS_206, new __VLS_206({
    modelValue: (__VLS_ctx.formData.os),
    placeholder: "操作系统",
}));
const __VLS_208 = __VLS_207({
    modelValue: (__VLS_ctx.formData.os),
    placeholder: "操作系统",
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_203;
const __VLS_212 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_213 = __VLS_asFunctionalComponent(__VLS_212, new __VLS_212({
    label: "0失败 1成功",
    prop: "status",
}));
const __VLS_214 = __VLS_213({
    label: "0失败 1成功",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_213));
const { default: __VLS_217 } = __VLS_215.slots;
const __VLS_218 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_219 = __VLS_asFunctionalComponent(__VLS_218, new __VLS_218({
    modelValue: (__VLS_ctx.formData.status),
    placeholder: "0失败 1成功",
}));
const __VLS_220 = __VLS_219({
    modelValue: (__VLS_ctx.formData.status),
    placeholder: "0失败 1成功",
}, ...__VLS_functionalComponentArgsRest(__VLS_219));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_215;
const __VLS_224 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_225 = __VLS_asFunctionalComponent(__VLS_224, new __VLS_224({
    label: "提示信息",
    prop: "msg",
}));
const __VLS_226 = __VLS_225({
    label: "提示信息",
    prop: "msg",
}, ...__VLS_functionalComponentArgsRest(__VLS_225));
const { default: __VLS_229 } = __VLS_227.slots;
const __VLS_230 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_231 = __VLS_asFunctionalComponent(__VLS_230, new __VLS_230({
    modelValue: (__VLS_ctx.formData.msg),
    placeholder: "提示信息",
}));
const __VLS_232 = __VLS_231({
    modelValue: (__VLS_ctx.formData.msg),
    placeholder: "提示信息",
}, ...__VLS_functionalComponentArgsRest(__VLS_231));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_227;
const __VLS_236 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_237 = __VLS_asFunctionalComponent(__VLS_236, new __VLS_236({
    label: "登录时间",
    prop: "loginTime",
}));
const __VLS_238 = __VLS_237({
    label: "登录时间",
    prop: "loginTime",
}, ...__VLS_functionalComponentArgsRest(__VLS_237));
const { default: __VLS_241 } = __VLS_239.slots;
const __VLS_242 = {}.ElDatePicker;
/** @type {[typeof ___VLS_components.ElDatePicker, typeof ___VLS_components.elDatePicker, ]} */ ;
// @ts-ignore
ElDatePicker;
// @ts-ignore
const __VLS_243 = __VLS_asFunctionalComponent(__VLS_242, new __VLS_242({
    modelValue: (__VLS_ctx.formData.loginTime),
    type: "datetime",
    placeholder: "登录时间",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
}));
const __VLS_244 = __VLS_243({
    modelValue: (__VLS_ctx.formData.loginTime),
    type: "datetime",
    placeholder: "登录时间",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
}, ...__VLS_functionalComponentArgsRest(__VLS_243));
// @ts-ignore
[formData,];
// @ts-ignore
[];
var __VLS_239;
// @ts-ignore
[];
var __VLS_147;
{
    const { footer: __VLS_248 } = __VLS_139.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_249 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_250 = __VLS_asFunctionalComponent(__VLS_249, new __VLS_249({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_251 = __VLS_250({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_250));
    let __VLS_254;
    const __VLS_255 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleSubmit();
                // @ts-ignore
                [handleSubmit,];
            } });
    const { default: __VLS_256 } = __VLS_252.slots;
    // @ts-ignore
    [];
    var __VLS_252;
    var __VLS_253;
    const __VLS_257 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_258 = __VLS_asFunctionalComponent(__VLS_257, new __VLS_257({
        ...{ 'onClick': {} },
    }));
    const __VLS_259 = __VLS_258({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_258));
    let __VLS_262;
    const __VLS_263 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleCloseDialog();
                // @ts-ignore
                [handleCloseDialog,];
            } });
    const { default: __VLS_264 } = __VLS_260.slots;
    // @ts-ignore
    [];
    var __VLS_260;
    var __VLS_261;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_139;
var __VLS_140;
// @ts-ignore
var __VLS_12 = __VLS_11, __VLS_64 = __VLS_63, __VLS_150 = __VLS_149;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
