import { listSpel, getSpel, delSpel, addSpel, updateSpel } from '@/api/workflow/spel';
const { proxy } = getCurrentInstance();
const { sys_show_hide, sys_normal_disable } = toRefs(proxy?.useDict('sys_show_hide', 'sys_normal_disable'));
const spelList = ref([]);
const buttonLoading = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const queryFormRef = ref();
const spelFormRef = ref();
const dialog = reactive({
    visible: false,
    title: ''
});
const initFormData = {
    id: undefined,
    componentName: undefined,
    methodName: undefined,
    methodParams: undefined,
    viewSpel: undefined,
    status: '0',
    remark: undefined,
};
const data = reactive({
    form: { ...initFormData },
    queryParams: {
        pageNum: 1,
        pageSize: 10,
        componentName: undefined,
        methodName: undefined,
        methodParams: undefined,
        viewSpel: undefined,
        status: '0',
        params: {}
    },
    rules: {
        status: [
            { required: true, message: "状态不能为空", trigger: "change" }
        ],
    }
});
const { queryParams, form, rules } = toRefs(data);
/** 查询流程spel表达式定义列表 */
const getList = async () => {
    loading.value = true;
    const res = await listSpel(queryParams.value);
    spelList.value = res.rows;
    total.value = res.total;
    loading.value = false;
};
/** 取消按钮 */
const cancel = () => {
    reset();
    dialog.visible = false;
};
/** 表单重置 */
const reset = () => {
    form.value = { ...initFormData };
    spelFormRef.value?.resetFields();
};
/** 搜索按钮操作 */
const handleQuery = () => {
    queryParams.value.pageNum = 1;
    getList();
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    handleQuery();
};
/** 多选框选中数据 */
const handleSelectionChange = (selection) => {
    ids.value = selection.map(item => item.id);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
};
/** 新增按钮操作 */
const handleAdd = () => {
    reset();
    dialog.visible = true;
    dialog.title = "添加流程spel表达式定义";
};
/** 修改按钮操作 */
const handleUpdate = async (row) => {
    reset();
    const _id = row?.id || ids.value[0];
    const res = await getSpel(_id);
    Object.assign(form.value, res.data);
    dialog.visible = true;
    dialog.title = "修改流程spel表达式定义";
};
/** 提交按钮 */
const submitForm = () => {
    spelFormRef.value?.validate(async (valid) => {
        if (valid) {
            buttonLoading.value = true;
            if (form.value.id) {
                await updateSpel(form.value).finally(() => buttonLoading.value = false);
            }
            else {
                await addSpel(form.value).finally(() => buttonLoading.value = false);
            }
            proxy?.$modal.msgSuccess("操作成功");
            dialog.visible = false;
            await getList();
        }
    });
};
/** 删除按钮操作 */
const handleDelete = async (row) => {
    const _ids = row?.id || ids.value;
    await proxy?.$modal.confirm('是否确认删除流程spel表达式定义编号为"' + _ids + '"的数据项？').finally(() => loading.value = false);
    await delSpel(_ids);
    proxy?.$modal.msgSuccess("删除成功");
    await getList();
};
/** 控制是否显示 viewSpel 输入框 */
const showViewSpelInput = ref(false);
/** 更新 spel 预览值并决定是否显示输入框 */
const updateViewSpel = () => {
    const comp = (form.value.componentName || '').trim();
    const method = (form.value.methodName || '').trim();
    const paramStr = (form.value.methodParams || '').trim();
    if (!comp && !method && !paramStr) {
        form.value.viewSpel = '';
        return;
    }
    // 替换变量值：只有参数存在，组件和方法都不存在
    if (!comp && !method && paramStr) {
        const paramList = paramStr.split(',')
            .map(p => p.trim())
            .filter(p => p.length > 0);
        if (paramList.length === 1) {
            form.value.viewSpel = `\${${paramList[0]}}`;
            return;
        }
    }
    // 如果缺少组件或方法，提示填写
    if (!comp || !method) {
        form.value.viewSpel = '请填写组件名称和方法名';
        return;
    }
    let paramList = [];
    if (paramStr) {
        // 分割并过滤掉空参数
        paramList = paramStr.split(',')
            .map(p => p.trim())
            .filter(p => p.length > 0);
    }
    const paramPart = paramList.length > 0
        ? '(' + paramList.map(p => `#${p}`).join(',') + ')'
        : '()';
    form.value.viewSpel = `#{@${comp}.${method}${paramPart}}`;
};
/** 监听所有字段变化 */
watch(() => [form.value.componentName, form.value.methodName, form.value.methodParams], updateViewSpel);
onMounted(() => {
    getList();
});
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "p-2" },
});
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
const __VLS_0 = {}.transition;
/** @type {[typeof ___VLS_components.Transition, typeof ___VLS_components.transition, typeof ___VLS_components.Transition, typeof ___VLS_components.transition, ]} */ ;
// @ts-ignore
Transition;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    enterActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.enter),
    leaveActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.leave),
}));
const __VLS_2 = __VLS_1({
    enterActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.enter),
    leaveActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.leave),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mb-[10px]" },
});
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
/** @type {__VLS_StyleScopedClasses['mb-[10px]']} */ ;
const __VLS_6 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    shadow: "hover",
}));
const __VLS_8 = __VLS_7({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}));
const __VLS_14 = __VLS_13({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
var __VLS_17 = {};
const { default: __VLS_19 } = __VLS_15.slots;
const __VLS_20 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    label: "组件名称",
    prop: "componentName",
}));
const __VLS_22 = __VLS_21({
    label: "组件名称",
    prop: "componentName",
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
const { default: __VLS_25 } = __VLS_23.slots;
const __VLS_26 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.componentName),
    placeholder: "请输入组件名称",
    clearable: true,
}));
const __VLS_28 = __VLS_27({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.componentName),
    placeholder: "请输入组件名称",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
let __VLS_31;
const __VLS_32 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[proxy, proxy, showSearch, queryParams, queryParams, handleQuery,];
var __VLS_29;
var __VLS_30;
// @ts-ignore
[];
var __VLS_23;
const __VLS_34 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    label: "方法名",
    prop: "methodName",
}));
const __VLS_36 = __VLS_35({
    label: "方法名",
    prop: "methodName",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
const { default: __VLS_39 } = __VLS_37.slots;
const __VLS_40 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.methodName),
    placeholder: "请输入方法名",
    clearable: true,
}));
const __VLS_42 = __VLS_41({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.methodName),
    placeholder: "请输入方法名",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
let __VLS_45;
const __VLS_46 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_43;
var __VLS_44;
// @ts-ignore
[];
var __VLS_37;
const __VLS_48 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({}));
const __VLS_50 = __VLS_49({}, ...__VLS_functionalComponentArgsRest(__VLS_49));
const { default: __VLS_53 } = __VLS_51.slots;
const __VLS_54 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_56 = __VLS_55({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
let __VLS_59;
const __VLS_60 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_61 } = __VLS_57.slots;
// @ts-ignore
[handleQuery,];
var __VLS_57;
var __VLS_58;
const __VLS_62 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(__VLS_62, new __VLS_62({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_64 = __VLS_63({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_63));
let __VLS_67;
const __VLS_68 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_69 } = __VLS_65.slots;
// @ts-ignore
[resetQuery,];
var __VLS_65;
var __VLS_66;
// @ts-ignore
[];
var __VLS_51;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_70 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
    shadow: "never",
}));
const __VLS_72 = __VLS_71({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
const { default: __VLS_75 } = __VLS_73.slots;
{
    const { header: __VLS_76 } = __VLS_73.slots;
    const __VLS_77 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_78 = __VLS_asFunctionalComponent(__VLS_77, new __VLS_77({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_79 = __VLS_78({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_78));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_82 } = __VLS_80.slots;
    const __VLS_83 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_84 = __VLS_asFunctionalComponent(__VLS_83, new __VLS_83({
        span: (1.5),
    }));
    const __VLS_85 = __VLS_84({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_84));
    const { default: __VLS_88 } = __VLS_86.slots;
    const __VLS_89 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_90 = __VLS_asFunctionalComponent(__VLS_89, new __VLS_89({
        ...{ 'onClick': {} },
        type: "primary",
        plain: true,
        icon: "Plus",
    }));
    const __VLS_91 = __VLS_90({
        ...{ 'onClick': {} },
        type: "primary",
        plain: true,
        icon: "Plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_90));
    let __VLS_94;
    const __VLS_95 = ({ click: {} },
        { onClick: (__VLS_ctx.handleAdd) });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:spel:add']) }, null, null);
    const { default: __VLS_96 } = __VLS_92.slots;
    // @ts-ignore
    [handleAdd, vHasPermi,];
    var __VLS_92;
    var __VLS_93;
    // @ts-ignore
    [];
    var __VLS_86;
    const __VLS_97 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({
        span: (1.5),
    }));
    const __VLS_99 = __VLS_98({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_98));
    const { default: __VLS_102 } = __VLS_100.slots;
    const __VLS_103 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
        ...{ 'onClick': {} },
        type: "success",
        plain: true,
        icon: "Edit",
        disabled: (__VLS_ctx.single),
    }));
    const __VLS_105 = __VLS_104({
        ...{ 'onClick': {} },
        type: "success",
        plain: true,
        icon: "Edit",
        disabled: (__VLS_ctx.single),
    }, ...__VLS_functionalComponentArgsRest(__VLS_104));
    let __VLS_108;
    const __VLS_109 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleUpdate();
                // @ts-ignore
                [single, handleUpdate,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:spel:edit']) }, null, null);
    const { default: __VLS_110 } = __VLS_106.slots;
    // @ts-ignore
    [vHasPermi,];
    var __VLS_106;
    var __VLS_107;
    // @ts-ignore
    [];
    var __VLS_100;
    const __VLS_111 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
        span: (1.5),
    }));
    const __VLS_113 = __VLS_112({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_112));
    const { default: __VLS_116 } = __VLS_114.slots;
    const __VLS_117 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
        ...{ 'onClick': {} },
        type: "danger",
        plain: true,
        icon: "Delete",
        disabled: (__VLS_ctx.multiple),
    }));
    const __VLS_119 = __VLS_118({
        ...{ 'onClick': {} },
        type: "danger",
        plain: true,
        icon: "Delete",
        disabled: (__VLS_ctx.multiple),
    }, ...__VLS_functionalComponentArgsRest(__VLS_118));
    let __VLS_122;
    const __VLS_123 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete();
                // @ts-ignore
                [multiple, handleDelete,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:spel:remove']) }, null, null);
    const { default: __VLS_124 } = __VLS_120.slots;
    // @ts-ignore
    [vHasPermi,];
    var __VLS_120;
    var __VLS_121;
    // @ts-ignore
    [];
    var __VLS_114;
    const __VLS_125 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_127 = __VLS_126({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_126));
    let __VLS_130;
    const __VLS_131 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.getList) });
    // @ts-ignore
    [showSearch, getList,];
    var __VLS_128;
    var __VLS_129;
    // @ts-ignore
    [];
    var __VLS_80;
    // @ts-ignore
    [];
}
const __VLS_133 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_134 = __VLS_asFunctionalComponent(__VLS_133, new __VLS_133({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.spelList),
}));
const __VLS_135 = __VLS_134({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.spelList),
}, ...__VLS_functionalComponentArgsRest(__VLS_134));
let __VLS_138;
const __VLS_139 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_140 } = __VLS_136.slots;
const __VLS_141 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_142 = __VLS_asFunctionalComponent(__VLS_141, new __VLS_141({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_143 = __VLS_142({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_142));
// @ts-ignore
[spelList, handleSelectionChange, vLoading, loading,];
const __VLS_147 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_148 = __VLS_asFunctionalComponent(__VLS_147, new __VLS_147({
    label: "序号",
    type: "index",
    width: "60",
    align: "center",
}));
const __VLS_149 = __VLS_148({
    label: "序号",
    type: "index",
    width: "60",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_148));
const { default: __VLS_152 } = __VLS_150.slots;
{
    const { default: __VLS_153 } = __VLS_150.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_153);
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    ((__VLS_ctx.queryParams.pageNum - 1) * __VLS_ctx.queryParams.pageSize + scope.$index + 1);
    // @ts-ignore
    [queryParams, queryParams,];
}
// @ts-ignore
[];
var __VLS_150;
const __VLS_154 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_155 = __VLS_asFunctionalComponent(__VLS_154, new __VLS_154({
    label: "组件名称",
    align: "center",
}));
const __VLS_156 = __VLS_155({
    label: "组件名称",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_155));
const { default: __VLS_159 } = __VLS_157.slots;
{
    const { default: __VLS_160 } = __VLS_157.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_160);
    (scope.row.componentName || '-');
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_157;
const __VLS_161 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_162 = __VLS_asFunctionalComponent(__VLS_161, new __VLS_161({
    label: "方法名称",
    align: "center",
}));
const __VLS_163 = __VLS_162({
    label: "方法名称",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_162));
const { default: __VLS_166 } = __VLS_164.slots;
{
    const { default: __VLS_167 } = __VLS_164.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_167);
    (scope.row.methodName || '-');
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_164;
const __VLS_168 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
    label: "参数名称",
    align: "center",
}));
const __VLS_170 = __VLS_169({
    label: "参数名称",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_169));
const { default: __VLS_173 } = __VLS_171.slots;
{
    const { default: __VLS_174 } = __VLS_171.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_174);
    (scope.row.methodParams || '-');
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_171;
const __VLS_175 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
    label: "SPEL表达式",
    align: "center",
    prop: "viewSpel",
}));
const __VLS_177 = __VLS_176({
    label: "SPEL表达式",
    align: "center",
    prop: "viewSpel",
}, ...__VLS_functionalComponentArgsRest(__VLS_176));
// @ts-ignore
[];
const __VLS_181 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_182 = __VLS_asFunctionalComponent(__VLS_181, new __VLS_181({
    label: "状态",
    align: "center",
    prop: "status",
}));
const __VLS_183 = __VLS_182({
    label: "状态",
    align: "center",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_182));
const { default: __VLS_186 } = __VLS_184.slots;
{
    const { default: __VLS_187 } = __VLS_184.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_187);
    if (scope.row.status === '0') {
        const __VLS_188 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({}));
        const __VLS_190 = __VLS_189({}, ...__VLS_functionalComponentArgsRest(__VLS_189));
        const { default: __VLS_193 } = __VLS_191.slots;
        // @ts-ignore
        [];
        var __VLS_191;
    }
    else {
        const __VLS_194 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({}));
        const __VLS_196 = __VLS_195({}, ...__VLS_functionalComponentArgsRest(__VLS_195));
        const { default: __VLS_199 } = __VLS_197.slots;
        // @ts-ignore
        [];
        var __VLS_197;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_184;
const __VLS_200 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
    label: "备注",
    align: "center",
}));
const __VLS_202 = __VLS_201({
    label: "备注",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_201));
const { default: __VLS_205 } = __VLS_203.slots;
{
    const { default: __VLS_206 } = __VLS_203.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_206);
    (scope.row.remark || '-');
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_203;
const __VLS_207 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_208 = __VLS_asFunctionalComponent(__VLS_207, new __VLS_207({
    label: "操作",
    align: "center",
    className: "small-padding fixed-width",
}));
const __VLS_209 = __VLS_208({
    label: "操作",
    align: "center",
    className: "small-padding fixed-width",
}, ...__VLS_functionalComponentArgsRest(__VLS_208));
const { default: __VLS_212 } = __VLS_210.slots;
{
    const { default: __VLS_213 } = __VLS_210.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_213);
    const __VLS_214 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_215 = __VLS_asFunctionalComponent(__VLS_214, new __VLS_214({
        content: "修改",
        placement: "top",
    }));
    const __VLS_216 = __VLS_215({
        content: "修改",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_215));
    const { default: __VLS_219 } = __VLS_217.slots;
    const __VLS_220 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_221 = __VLS_asFunctionalComponent(__VLS_220, new __VLS_220({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Edit",
    }));
    const __VLS_222 = __VLS_221({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Edit",
    }, ...__VLS_functionalComponentArgsRest(__VLS_221));
    let __VLS_225;
    const __VLS_226 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleUpdate(scope.row);
                // @ts-ignore
                [handleUpdate,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:spel:edit']) }, null, null);
    // @ts-ignore
    [vHasPermi,];
    var __VLS_223;
    var __VLS_224;
    // @ts-ignore
    [];
    var __VLS_217;
    const __VLS_228 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_229 = __VLS_asFunctionalComponent(__VLS_228, new __VLS_228({
        content: "删除",
        placement: "top",
    }));
    const __VLS_230 = __VLS_229({
        content: "删除",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_229));
    const { default: __VLS_233 } = __VLS_231.slots;
    const __VLS_234 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_235 = __VLS_asFunctionalComponent(__VLS_234, new __VLS_234({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Delete",
    }));
    const __VLS_236 = __VLS_235({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_235));
    let __VLS_239;
    const __VLS_240 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(scope.row);
                // @ts-ignore
                [handleDelete,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:spel:remove']) }, null, null);
    // @ts-ignore
    [vHasPermi,];
    var __VLS_237;
    var __VLS_238;
    // @ts-ignore
    [];
    var __VLS_231;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_210;
// @ts-ignore
[];
var __VLS_136;
var __VLS_137;
const __VLS_242 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_243 = __VLS_asFunctionalComponent(__VLS_242, new __VLS_242({
    ...{ 'onPagination': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
}));
const __VLS_244 = __VLS_243({
    ...{ 'onPagination': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
}, ...__VLS_functionalComponentArgsRest(__VLS_243));
let __VLS_247;
const __VLS_248 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.getList) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, getList, total, total,];
var __VLS_245;
var __VLS_246;
// @ts-ignore
[];
var __VLS_73;
const __VLS_250 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_251 = __VLS_asFunctionalComponent(__VLS_250, new __VLS_250({
    title: (__VLS_ctx.dialog.title),
    modelValue: (__VLS_ctx.dialog.visible),
    width: "550px",
    appendToBody: true,
}));
const __VLS_252 = __VLS_251({
    title: (__VLS_ctx.dialog.title),
    modelValue: (__VLS_ctx.dialog.visible),
    width: "550px",
    appendToBody: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_251));
const { default: __VLS_255 } = __VLS_253.slots;
const __VLS_256 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_257 = __VLS_asFunctionalComponent(__VLS_256, new __VLS_256({
    ref: "spelFormRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}));
const __VLS_258 = __VLS_257({
    ref: "spelFormRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "100px",
}, ...__VLS_functionalComponentArgsRest(__VLS_257));
var __VLS_261 = {};
const { default: __VLS_263 } = __VLS_259.slots;
const __VLS_264 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_265 = __VLS_asFunctionalComponent(__VLS_264, new __VLS_264({
    label: "组件名称",
    prop: "componentName",
}));
const __VLS_266 = __VLS_265({
    label: "组件名称",
    prop: "componentName",
}, ...__VLS_functionalComponentArgsRest(__VLS_265));
const { default: __VLS_269 } = __VLS_267.slots;
const __VLS_270 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_271 = __VLS_asFunctionalComponent(__VLS_270, new __VLS_270({
    ...{ 'onInput': {} },
    modelValue: (__VLS_ctx.form.componentName),
    placeholder: "请输入组件名称",
}));
const __VLS_272 = __VLS_271({
    ...{ 'onInput': {} },
    modelValue: (__VLS_ctx.form.componentName),
    placeholder: "请输入组件名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_271));
let __VLS_275;
const __VLS_276 = ({ input: {} },
    { onInput: (__VLS_ctx.updateViewSpel) });
// @ts-ignore
[dialog, dialog, form, form, rules, updateViewSpel,];
var __VLS_273;
var __VLS_274;
{
    const { label: __VLS_278 } = __VLS_267.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    const __VLS_279 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_280 = __VLS_asFunctionalComponent(__VLS_279, new __VLS_279({
        content: "注册到Spring容器中的组件名，如：spelRuleComponent",
        placement: "top",
    }));
    const __VLS_281 = __VLS_280({
        content: "注册到Spring容器中的组件名，如：spelRuleComponent",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_280));
    const { default: __VLS_284 } = __VLS_282.slots;
    const __VLS_285 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_286 = __VLS_asFunctionalComponent(__VLS_285, new __VLS_285({}));
    const __VLS_287 = __VLS_286({}, ...__VLS_functionalComponentArgsRest(__VLS_286));
    const { default: __VLS_290 } = __VLS_288.slots;
    const __VLS_291 = {}.QuestionFilled;
    /** @type {[typeof ___VLS_components.QuestionFilled, typeof ___VLS_components.questionFilled, ]} */ ;
    // @ts-ignore
    QuestionFilled;
    // @ts-ignore
    const __VLS_292 = __VLS_asFunctionalComponent(__VLS_291, new __VLS_291({}));
    const __VLS_293 = __VLS_292({}, ...__VLS_functionalComponentArgsRest(__VLS_292));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_288;
    // @ts-ignore
    [];
    var __VLS_282;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_267;
const __VLS_297 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_298 = __VLS_asFunctionalComponent(__VLS_297, new __VLS_297({
    label: "方法名称",
    prop: "methodName",
}));
const __VLS_299 = __VLS_298({
    label: "方法名称",
    prop: "methodName",
}, ...__VLS_functionalComponentArgsRest(__VLS_298));
const { default: __VLS_302 } = __VLS_300.slots;
const __VLS_303 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_304 = __VLS_asFunctionalComponent(__VLS_303, new __VLS_303({
    ...{ 'onInput': {} },
    modelValue: (__VLS_ctx.form.methodName),
    placeholder: "请输入方法名称",
}));
const __VLS_305 = __VLS_304({
    ...{ 'onInput': {} },
    modelValue: (__VLS_ctx.form.methodName),
    placeholder: "请输入方法名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_304));
let __VLS_308;
const __VLS_309 = ({ input: {} },
    { onInput: (__VLS_ctx.updateViewSpel) });
// @ts-ignore
[form, updateViewSpel,];
var __VLS_306;
var __VLS_307;
{
    const { label: __VLS_311 } = __VLS_300.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    const __VLS_312 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_313 = __VLS_asFunctionalComponent(__VLS_312, new __VLS_312({
        content: "组件中的方法名称，如：selectDeptLeaderById",
        placement: "top",
    }));
    const __VLS_314 = __VLS_313({
        content: "组件中的方法名称，如：selectDeptLeaderById",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_313));
    const { default: __VLS_317 } = __VLS_315.slots;
    const __VLS_318 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_319 = __VLS_asFunctionalComponent(__VLS_318, new __VLS_318({}));
    const __VLS_320 = __VLS_319({}, ...__VLS_functionalComponentArgsRest(__VLS_319));
    const { default: __VLS_323 } = __VLS_321.slots;
    const __VLS_324 = {}.QuestionFilled;
    /** @type {[typeof ___VLS_components.QuestionFilled, typeof ___VLS_components.questionFilled, ]} */ ;
    // @ts-ignore
    QuestionFilled;
    // @ts-ignore
    const __VLS_325 = __VLS_asFunctionalComponent(__VLS_324, new __VLS_324({}));
    const __VLS_326 = __VLS_325({}, ...__VLS_functionalComponentArgsRest(__VLS_325));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_321;
    // @ts-ignore
    [];
    var __VLS_315;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_300;
const __VLS_330 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_331 = __VLS_asFunctionalComponent(__VLS_330, new __VLS_330({
    label: "方法参数",
    prop: "methodParams",
}));
const __VLS_332 = __VLS_331({
    label: "方法参数",
    prop: "methodParams",
}, ...__VLS_functionalComponentArgsRest(__VLS_331));
const { default: __VLS_335 } = __VLS_333.slots;
const __VLS_336 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_337 = __VLS_asFunctionalComponent(__VLS_336, new __VLS_336({
    ...{ 'onInput': {} },
    modelValue: (__VLS_ctx.form.methodParams),
    placeholder: "请输入方法参数",
}));
const __VLS_338 = __VLS_337({
    ...{ 'onInput': {} },
    modelValue: (__VLS_ctx.form.methodParams),
    placeholder: "请输入方法参数",
}, ...__VLS_functionalComponentArgsRest(__VLS_337));
let __VLS_341;
const __VLS_342 = ({ input: {} },
    { onInput: (__VLS_ctx.updateViewSpel) });
// @ts-ignore
[form, updateViewSpel,];
var __VLS_339;
var __VLS_340;
{
    const { label: __VLS_344 } = __VLS_333.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    const __VLS_345 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_346 = __VLS_asFunctionalComponent(__VLS_345, new __VLS_345({
        content: "方法参数，如：deptId, 多个使用 ',' 分隔，单参数变量仅支持单个方法参数",
        placement: "top",
    }));
    const __VLS_347 = __VLS_346({
        content: "方法参数，如：deptId, 多个使用 ',' 分隔，单参数变量仅支持单个方法参数",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_346));
    const { default: __VLS_350 } = __VLS_348.slots;
    const __VLS_351 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_352 = __VLS_asFunctionalComponent(__VLS_351, new __VLS_351({}));
    const __VLS_353 = __VLS_352({}, ...__VLS_functionalComponentArgsRest(__VLS_352));
    const { default: __VLS_356 } = __VLS_354.slots;
    const __VLS_357 = {}.QuestionFilled;
    /** @type {[typeof ___VLS_components.QuestionFilled, typeof ___VLS_components.questionFilled, ]} */ ;
    // @ts-ignore
    QuestionFilled;
    // @ts-ignore
    const __VLS_358 = __VLS_asFunctionalComponent(__VLS_357, new __VLS_357({}));
    const __VLS_359 = __VLS_358({}, ...__VLS_functionalComponentArgsRest(__VLS_358));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_354;
    // @ts-ignore
    [];
    var __VLS_348;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_333;
const __VLS_363 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_364 = __VLS_asFunctionalComponent(__VLS_363, new __VLS_363({
    label: "SPEL表达式",
}));
const __VLS_365 = __VLS_364({
    label: "SPEL表达式",
}, ...__VLS_functionalComponentArgsRest(__VLS_364));
const { default: __VLS_368 } = __VLS_366.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "preview-box" },
});
/** @type {__VLS_StyleScopedClasses['preview-box']} */ ;
(__VLS_ctx.form.viewSpel || '例如：#{@组件名.方法名(#方法参数)} 或 ${方法参数}');
// @ts-ignore
[form,];
var __VLS_366;
const __VLS_369 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_370 = __VLS_asFunctionalComponent(__VLS_369, new __VLS_369({
    label: "状态",
    prop: "status",
}));
const __VLS_371 = __VLS_370({
    label: "状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_370));
const { default: __VLS_374 } = __VLS_372.slots;
const __VLS_375 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_376 = __VLS_asFunctionalComponent(__VLS_375, new __VLS_375({
    modelValue: (__VLS_ctx.form.status),
}));
const __VLS_377 = __VLS_376({
    modelValue: (__VLS_ctx.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_376));
const { default: __VLS_380 } = __VLS_378.slots;
for (const [dict] of __VLS_getVForSourceType((__VLS_ctx.sys_normal_disable))) {
    const __VLS_381 = {}.ElRadio;
    /** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
    // @ts-ignore
    ElRadio;
    // @ts-ignore
    const __VLS_382 = __VLS_asFunctionalComponent(__VLS_381, new __VLS_381({
        key: (dict.value),
        label: (dict.value),
    }));
    const __VLS_383 = __VLS_382({
        key: (dict.value),
        label: (dict.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_382));
    const { default: __VLS_386 } = __VLS_384.slots;
    (dict.label);
    // @ts-ignore
    [form, sys_normal_disable,];
    var __VLS_384;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_378;
// @ts-ignore
[];
var __VLS_372;
const __VLS_387 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_388 = __VLS_asFunctionalComponent(__VLS_387, new __VLS_387({
    label: "备注",
    prop: "remark",
}));
const __VLS_389 = __VLS_388({
    label: "备注",
    prop: "remark",
}, ...__VLS_functionalComponentArgsRest(__VLS_388));
const { default: __VLS_392 } = __VLS_390.slots;
const __VLS_393 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_394 = __VLS_asFunctionalComponent(__VLS_393, new __VLS_393({
    modelValue: (__VLS_ctx.form.remark),
    type: "textarea",
    rows: (3),
    placeholder: "请输入备注",
}));
const __VLS_395 = __VLS_394({
    modelValue: (__VLS_ctx.form.remark),
    type: "textarea",
    rows: (3),
    placeholder: "请输入备注",
}, ...__VLS_functionalComponentArgsRest(__VLS_394));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_390;
// @ts-ignore
[];
var __VLS_259;
{
    const { footer: __VLS_399 } = __VLS_253.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_400 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_401 = __VLS_asFunctionalComponent(__VLS_400, new __VLS_400({
        ...{ 'onClick': {} },
        loading: (__VLS_ctx.buttonLoading),
        type: "primary",
    }));
    const __VLS_402 = __VLS_401({
        ...{ 'onClick': {} },
        loading: (__VLS_ctx.buttonLoading),
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_401));
    let __VLS_405;
    const __VLS_406 = ({ click: {} },
        { onClick: (__VLS_ctx.submitForm) });
    const { default: __VLS_407 } = __VLS_403.slots;
    // @ts-ignore
    [buttonLoading, submitForm,];
    var __VLS_403;
    var __VLS_404;
    const __VLS_408 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_409 = __VLS_asFunctionalComponent(__VLS_408, new __VLS_408({
        ...{ 'onClick': {} },
    }));
    const __VLS_410 = __VLS_409({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_409));
    let __VLS_413;
    const __VLS_414 = ({ click: {} },
        { onClick: (__VLS_ctx.cancel) });
    const { default: __VLS_415 } = __VLS_411.slots;
    // @ts-ignore
    [cancel,];
    var __VLS_411;
    var __VLS_412;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_253;
// @ts-ignore
var __VLS_18 = __VLS_17, __VLS_262 = __VLS_261;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
