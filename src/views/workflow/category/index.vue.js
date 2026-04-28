import { listCategory, getCategory, delCategory, addCategory, updateCategory } from '@/api/workflow/category';
import { handleTree } from '@/utils/ruoyi.ts';
import { ref, reactive, toRefs, onMounted } from "vue";
const { proxy } = getCurrentInstance();
const categoryList = ref([]);
const categoryOptions = ref([]);
const buttonLoading = ref(false);
const showSearch = ref(true);
const isExpandAll = ref(true);
const loading = ref(false);
const queryFormRef = ref();
const categoryFormRef = ref();
const categoryTableRef = ref();
const dialog = reactive({
    visible: false,
    title: ''
});
const initFormData = {
    categoryId: undefined,
    categoryName: '',
    parentId: undefined,
    orderNum: 0
};
const data = reactive({
    form: { ...initFormData },
    queryParams: {
        categoryName: undefined
    },
    rules: {
        categoryId: [{ required: true, message: '流程分类ID不能为空', trigger: 'blur' }],
        parentId: [{ required: true, message: '请选择上级分类', trigger: 'change' }],
        categoryName: [{ required: true, message: '请输入分类名称', trigger: 'blur' }]
    }
});
const { queryParams, form, rules } = toRefs(data);
/** 查询流程分类列表 */
const getList = async () => {
    loading.value = true;
    const res = await listCategory(queryParams.value);
    const data = handleTree(res, 'categoryId', 'parentId');
    if (data) {
        categoryList.value = data;
        loading.value = false;
    }
};
/** 查询流程分类下拉树结构 */
const getTreeselect = async () => {
    const res = await listCategory();
    categoryOptions.value = [];
    // 处理树形数据
    const data = handleTree(res, 'categoryId', 'parentId');
    if (data) {
        categoryOptions.value = data; // 将处理后的树形数据赋值
    }
};
// 取消按钮
const cancel = () => {
    reset();
    dialog.visible = false;
};
// 表单重置
const reset = () => {
    form.value = { ...initFormData };
    categoryFormRef.value?.resetFields();
};
/** 搜索按钮操作 */
const handleQuery = () => {
    getList();
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    handleQuery();
};
/** 新增按钮操作 */
const handleAdd = (row) => {
    reset();
    getTreeselect();
    if (row?.categoryId) {
        form.value.parentId = row.categoryId;
    }
    else {
        form.value.parentId = undefined;
    }
    dialog.visible = true;
    dialog.title = '添加流程分类';
};
/** 展开/折叠操作 */
const handleToggleExpandAll = () => {
    isExpandAll.value = !isExpandAll.value;
    toggleExpandAll(categoryList.value, isExpandAll.value);
};
/** 展开/折叠操作 */
const toggleExpandAll = (data, status) => {
    data.forEach((item) => {
        categoryTableRef.value?.toggleRowExpansion(item, status);
        if (item.children && item.children.length > 0)
            toggleExpandAll(item.children, status);
    });
};
/** 修改按钮操作 */
const handleUpdate = async (row) => {
    reset();
    await getTreeselect();
    if (row != null) {
        form.value.parentId = row.parentId;
    }
    const res = await getCategory(row.categoryId);
    Object.assign(form.value, res);
    dialog.visible = true;
    dialog.title = '修改流程分类';
};
/** 提交按钮 */
const submitForm = () => {
    categoryFormRef.value?.validate(async (valid) => {
        if (valid) {
            buttonLoading.value = true;
            if (form.value.categoryId) {
                await updateCategory(form.value).finally(() => (buttonLoading.value = false));
            }
            else {
                await addCategory(form.value).finally(() => (buttonLoading.value = false));
            }
            proxy?.$modal.msgSuccess('操作成功');
            dialog.visible = false;
            getList();
        }
    });
};
/** 删除按钮操作 */
const handleDelete = async (row) => {
    await proxy?.$modal.confirm('是否确认删除"' + row.categoryName + '"的分类？');
    loading.value = true;
    await delCategory(row.categoryId).finally(() => (loading.value = false));
    await getList();
    proxy?.$modal.msgSuccess('删除成功');
};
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
    ...{ class: "search" },
});
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
/** @type {__VLS_StyleScopedClasses['search']} */ ;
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
    label: "分类名称",
    prop: "categoryName",
}));
const __VLS_16 = __VLS_15({
    label: "分类名称",
    prop: "categoryName",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.categoryName),
    placeholder: "请输入分类名称",
    clearable: true,
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.categoryName),
    placeholder: "请输入分类名称",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
let __VLS_25;
const __VLS_26 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[proxy, proxy, showSearch, queryParams, queryParams, handleQuery,];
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
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
const { default: __VLS_33 } = __VLS_31.slots;
const __VLS_34 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_36 = __VLS_35({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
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
    icon: "Refresh",
}));
const __VLS_44 = __VLS_43({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
let __VLS_47;
const __VLS_48 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_49 } = __VLS_45.slots;
// @ts-ignore
[resetQuery,];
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
{
    const { header: __VLS_56 } = __VLS_53.slots;
    const __VLS_57 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_59 = __VLS_58({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_58));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_62 } = __VLS_60.slots;
    const __VLS_63 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_64 = __VLS_asFunctionalComponent(__VLS_63, new __VLS_63({
        span: (1.5),
    }));
    const __VLS_65 = __VLS_64({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_64));
    const { default: __VLS_68 } = __VLS_66.slots;
    const __VLS_69 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
        ...{ 'onClick': {} },
        type: "primary",
        plain: true,
        icon: "Plus",
    }));
    const __VLS_71 = __VLS_70({
        ...{ 'onClick': {} },
        type: "primary",
        plain: true,
        icon: "Plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_70));
    let __VLS_74;
    const __VLS_75 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleAdd();
                // @ts-ignore
                [handleAdd,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:category:add']) }, null, null);
    const { default: __VLS_76 } = __VLS_72.slots;
    // @ts-ignore
    [vHasPermi,];
    var __VLS_72;
    var __VLS_73;
    // @ts-ignore
    [];
    var __VLS_66;
    const __VLS_77 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_78 = __VLS_asFunctionalComponent(__VLS_77, new __VLS_77({
        span: (1.5),
    }));
    const __VLS_79 = __VLS_78({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_78));
    const { default: __VLS_82 } = __VLS_80.slots;
    const __VLS_83 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_84 = __VLS_asFunctionalComponent(__VLS_83, new __VLS_83({
        ...{ 'onClick': {} },
        type: "info",
        plain: true,
        icon: "Sort",
    }));
    const __VLS_85 = __VLS_84({
        ...{ 'onClick': {} },
        type: "info",
        plain: true,
        icon: "Sort",
    }, ...__VLS_functionalComponentArgsRest(__VLS_84));
    let __VLS_88;
    const __VLS_89 = ({ click: {} },
        { onClick: (__VLS_ctx.handleToggleExpandAll) });
    const { default: __VLS_90 } = __VLS_86.slots;
    // @ts-ignore
    [handleToggleExpandAll,];
    var __VLS_86;
    var __VLS_87;
    // @ts-ignore
    [];
    var __VLS_80;
    const __VLS_91 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_93 = __VLS_92({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_92));
    let __VLS_96;
    const __VLS_97 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.getList) });
    // @ts-ignore
    [showSearch, getList,];
    var __VLS_94;
    var __VLS_95;
    // @ts-ignore
    [];
    var __VLS_60;
    // @ts-ignore
    [];
}
const __VLS_99 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
    ref: "categoryTableRef",
    data: (__VLS_ctx.categoryList),
    rowKey: "categoryId",
    border: true,
    defaultExpandAll: (__VLS_ctx.isExpandAll),
    treeProps: ({ children: 'children', hasChildren: 'hasChildren' }),
}));
const __VLS_101 = __VLS_100({
    ref: "categoryTableRef",
    data: (__VLS_ctx.categoryList),
    rowKey: "categoryId",
    border: true,
    defaultExpandAll: (__VLS_ctx.isExpandAll),
    treeProps: ({ children: 'children', hasChildren: 'hasChildren' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_100));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_104 = {};
const { default: __VLS_106 } = __VLS_102.slots;
const __VLS_107 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_108 = __VLS_asFunctionalComponent(__VLS_107, new __VLS_107({
    label: "分类名称",
    prop: "categoryName",
    width: "260",
}));
const __VLS_109 = __VLS_108({
    label: "分类名称",
    prop: "categoryName",
    width: "260",
}, ...__VLS_functionalComponentArgsRest(__VLS_108));
// @ts-ignore
[categoryList, isExpandAll, vLoading, loading,];
const __VLS_113 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_114 = __VLS_asFunctionalComponent(__VLS_113, new __VLS_113({
    label: "显示顺序",
    align: "center",
    prop: "orderNum",
    width: "200",
}));
const __VLS_115 = __VLS_114({
    label: "显示顺序",
    align: "center",
    prop: "orderNum",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_114));
// @ts-ignore
[];
const __VLS_119 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_120 = __VLS_asFunctionalComponent(__VLS_119, new __VLS_119({
    label: "创建时间",
    align: "center",
    prop: "createTime",
    width: "280",
}));
const __VLS_121 = __VLS_120({
    label: "创建时间",
    align: "center",
    prop: "createTime",
    width: "280",
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
// @ts-ignore
[];
const __VLS_125 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
    label: "操作",
    fixed: "right",
    align: "center",
    className: "small-padding fixed-width",
}));
const __VLS_127 = __VLS_126({
    label: "操作",
    fixed: "right",
    align: "center",
    className: "small-padding fixed-width",
}, ...__VLS_functionalComponentArgsRest(__VLS_126));
const { default: __VLS_130 } = __VLS_128.slots;
{
    const { default: __VLS_131 } = __VLS_128.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_131);
    const __VLS_132 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({
        content: "修改",
        placement: "top",
    }));
    const __VLS_134 = __VLS_133({
        content: "修改",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_133));
    const { default: __VLS_137 } = __VLS_135.slots;
    const __VLS_138 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Edit",
    }));
    const __VLS_140 = __VLS_139({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Edit",
    }, ...__VLS_functionalComponentArgsRest(__VLS_139));
    let __VLS_143;
    const __VLS_144 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleUpdate(scope.row);
                // @ts-ignore
                [handleUpdate,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:category:edit']) }, null, null);
    // @ts-ignore
    [vHasPermi,];
    var __VLS_141;
    var __VLS_142;
    // @ts-ignore
    [];
    var __VLS_135;
    const __VLS_146 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_147 = __VLS_asFunctionalComponent(__VLS_146, new __VLS_146({
        content: "新增",
        placement: "top",
    }));
    const __VLS_148 = __VLS_147({
        content: "新增",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_147));
    const { default: __VLS_151 } = __VLS_149.slots;
    const __VLS_152 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Plus",
    }));
    const __VLS_154 = __VLS_153({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_153));
    let __VLS_157;
    const __VLS_158 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleAdd(scope.row);
                // @ts-ignore
                [handleAdd,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:category:add']) }, null, null);
    // @ts-ignore
    [vHasPermi,];
    var __VLS_155;
    var __VLS_156;
    // @ts-ignore
    [];
    var __VLS_149;
    const __VLS_160 = {}.ElTooltip;
    /** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
    // @ts-ignore
    ElTooltip;
    // @ts-ignore
    const __VLS_161 = __VLS_asFunctionalComponent(__VLS_160, new __VLS_160({
        content: "删除",
        placement: "top",
    }));
    const __VLS_162 = __VLS_161({
        content: "删除",
        placement: "top",
    }, ...__VLS_functionalComponentArgsRest(__VLS_161));
    const { default: __VLS_165 } = __VLS_163.slots;
    const __VLS_166 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_167 = __VLS_asFunctionalComponent(__VLS_166, new __VLS_166({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Delete",
    }));
    const __VLS_168 = __VLS_167({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        icon: "Delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_167));
    let __VLS_171;
    const __VLS_172 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(scope.row);
                // @ts-ignore
                [handleDelete,];
            } });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:category:remove']) }, null, null);
    // @ts-ignore
    [vHasPermi,];
    var __VLS_169;
    var __VLS_170;
    // @ts-ignore
    [];
    var __VLS_163;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_128;
// @ts-ignore
[];
var __VLS_102;
// @ts-ignore
[];
var __VLS_53;
const __VLS_174 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_175 = __VLS_asFunctionalComponent(__VLS_174, new __VLS_174({
    title: (__VLS_ctx.dialog.title),
    modelValue: (__VLS_ctx.dialog.visible),
    width: "500px",
    appendToBody: true,
}));
const __VLS_176 = __VLS_175({
    title: (__VLS_ctx.dialog.title),
    modelValue: (__VLS_ctx.dialog.visible),
    width: "500px",
    appendToBody: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_175));
const { default: __VLS_179 } = __VLS_177.slots;
const __VLS_180 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_181 = __VLS_asFunctionalComponent(__VLS_180, new __VLS_180({
    ref: "categoryFormRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "80px",
}));
const __VLS_182 = __VLS_181({
    ref: "categoryFormRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "80px",
}, ...__VLS_functionalComponentArgsRest(__VLS_181));
var __VLS_185 = {};
const { default: __VLS_187 } = __VLS_183.slots;
const __VLS_188 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({
    label: "上级分类",
    prop: "parentId",
}));
const __VLS_190 = __VLS_189({
    label: "上级分类",
    prop: "parentId",
}, ...__VLS_functionalComponentArgsRest(__VLS_189));
const { default: __VLS_193 } = __VLS_191.slots;
const __VLS_194 = {}.ElTreeSelect;
/** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
// @ts-ignore
ElTreeSelect;
// @ts-ignore
const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({
    modelValue: (__VLS_ctx.form.parentId),
    data: (__VLS_ctx.categoryOptions),
    props: { value: 'categoryId', label: 'categoryName', children: 'children' },
    valueKey: "categoryId",
    placeholder: "请选择上级分类",
    checkStrictly: true,
}));
const __VLS_196 = __VLS_195({
    modelValue: (__VLS_ctx.form.parentId),
    data: (__VLS_ctx.categoryOptions),
    props: { value: 'categoryId', label: 'categoryName', children: 'children' },
    valueKey: "categoryId",
    placeholder: "请选择上级分类",
    checkStrictly: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_195));
// @ts-ignore
[dialog, dialog, form, form, rules, categoryOptions,];
// @ts-ignore
[];
var __VLS_191;
const __VLS_200 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
    gutter: (20),
}));
const __VLS_202 = __VLS_201({
    gutter: (20),
}, ...__VLS_functionalComponentArgsRest(__VLS_201));
const { default: __VLS_205 } = __VLS_203.slots;
const __VLS_206 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_207 = __VLS_asFunctionalComponent(__VLS_206, new __VLS_206({
    span: (12),
}));
const __VLS_208 = __VLS_207({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
const { default: __VLS_211 } = __VLS_209.slots;
const __VLS_212 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_213 = __VLS_asFunctionalComponent(__VLS_212, new __VLS_212({
    label: "分类名称",
    prop: "categoryName",
}));
const __VLS_214 = __VLS_213({
    label: "分类名称",
    prop: "categoryName",
}, ...__VLS_functionalComponentArgsRest(__VLS_213));
const { default: __VLS_217 } = __VLS_215.slots;
const __VLS_218 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_219 = __VLS_asFunctionalComponent(__VLS_218, new __VLS_218({
    modelValue: (__VLS_ctx.form.categoryName),
    placeholder: "请输入分类名称",
}));
const __VLS_220 = __VLS_219({
    modelValue: (__VLS_ctx.form.categoryName),
    placeholder: "请输入分类名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_219));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_215;
// @ts-ignore
[];
var __VLS_209;
const __VLS_224 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_225 = __VLS_asFunctionalComponent(__VLS_224, new __VLS_224({
    span: (12),
}));
const __VLS_226 = __VLS_225({
    span: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_225));
const { default: __VLS_229 } = __VLS_227.slots;
const __VLS_230 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_231 = __VLS_asFunctionalComponent(__VLS_230, new __VLS_230({
    label: "排序",
    prop: "orderNum",
}));
const __VLS_232 = __VLS_231({
    label: "排序",
    prop: "orderNum",
}, ...__VLS_functionalComponentArgsRest(__VLS_231));
const { default: __VLS_235 } = __VLS_233.slots;
const __VLS_236 = {}.ElInputNumber;
/** @type {[typeof ___VLS_components.ElInputNumber, typeof ___VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
ElInputNumber;
// @ts-ignore
const __VLS_237 = __VLS_asFunctionalComponent(__VLS_236, new __VLS_236({
    modelValue: (__VLS_ctx.form.orderNum),
    controlsPosition: "right",
    min: (0),
}));
const __VLS_238 = __VLS_237({
    modelValue: (__VLS_ctx.form.orderNum),
    controlsPosition: "right",
    min: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_237));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_233;
// @ts-ignore
[];
var __VLS_227;
// @ts-ignore
[];
var __VLS_203;
// @ts-ignore
[];
var __VLS_183;
{
    const { footer: __VLS_242 } = __VLS_177.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_243 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_244 = __VLS_asFunctionalComponent(__VLS_243, new __VLS_243({
        ...{ 'onClick': {} },
        loading: (__VLS_ctx.buttonLoading),
        type: "primary",
    }));
    const __VLS_245 = __VLS_244({
        ...{ 'onClick': {} },
        loading: (__VLS_ctx.buttonLoading),
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_244));
    let __VLS_248;
    const __VLS_249 = ({ click: {} },
        { onClick: (__VLS_ctx.submitForm) });
    const { default: __VLS_250 } = __VLS_246.slots;
    // @ts-ignore
    [buttonLoading, submitForm,];
    var __VLS_246;
    var __VLS_247;
    const __VLS_251 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_252 = __VLS_asFunctionalComponent(__VLS_251, new __VLS_251({
        ...{ 'onClick': {} },
    }));
    const __VLS_253 = __VLS_252({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_252));
    let __VLS_256;
    const __VLS_257 = ({ click: {} },
        { onClick: (__VLS_ctx.cancel) });
    const { default: __VLS_258 } = __VLS_254.slots;
    // @ts-ignore
    [cancel,];
    var __VLS_254;
    var __VLS_255;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_177;
// @ts-ignore
var __VLS_12 = __VLS_11, __VLS_105 = __VLS_104, __VLS_186 = __VLS_185;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
