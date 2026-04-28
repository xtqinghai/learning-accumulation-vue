import { delLeave, listLeave } from '@/api/workflow/leave';
import { cancelProcessApply } from '@/api/workflow/instance';
const { proxy } = getCurrentInstance();
const { wf_business_status } = toRefs(proxy?.useDict('wf_business_status'));
const leaveList = ref([]);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const options = [
    {
        value: '1',
        label: '事假'
    },
    {
        value: '2',
        label: '调休'
    },
    {
        value: '3',
        label: '病假'
    },
    {
        value: '4',
        label: '婚假'
    }
];
const queryFormRef = ref();
const data = reactive({
    form: {},
    queryParams: {
        pageNum: 1,
        pageSize: 10,
        startLeaveDays: undefined,
        endLeaveDays: undefined
    },
    rules: {}
});
const { queryParams } = toRefs(data);
/** 查询请假列表 */
const getList = async () => {
    loading.value = true;
    const res = await listLeave(queryParams.value);
    leaveList.value = res.rows;
    total.value = res.total;
    loading.value = false;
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
    ids.value = selection.map((item) => item.id);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
};
/** 新增按钮操作 */
const handleAdd = () => {
    proxy.$tab.closePage(proxy.$route);
    proxy.$router.push({
        path: `/workflow/leaveEdit/index`,
        query: {
            type: 'add'
        }
    });
};
/** 修改按钮操作 */
const handleUpdate = (row) => {
    proxy.$tab.closePage(proxy.$route);
    proxy.$router.push({
        path: `/workflow/leaveEdit/index`,
        query: {
            id: row.id,
            type: 'update'
        }
    });
};
/** 查看按钮操作 */
const handleView = (row) => {
    proxy.$tab.closePage(proxy.$route);
    proxy.$router.push({
        path: `/workflow/leaveEdit/index`,
        query: {
            id: row.id,
            type: 'view'
        }
    });
};
/** 删除按钮操作 */
const handleDelete = async (row) => {
    const _ids = row?.id || ids.value;
    await proxy?.$modal.confirm('是否确认删除请假编号为"' + _ids + '"的数据项？').finally(() => (loading.value = false));
    await delLeave(_ids);
    proxy?.$modal.msgSuccess('删除成功');
    await getList();
};
/** 导出按钮操作 */
const handleExport = () => {
    proxy?.download('workflow/leave/export', {
        ...queryParams.value
    }, `leave_${new Date().getTime()}.xlsx`);
};
/** 撤销按钮操作 */
const handleCancelProcessApply = async (id) => {
    await proxy?.$modal.confirm('是否确认撤销当前单据？');
    loading.value = true;
    const data = {
        businessId: id,
        message: '申请人撤销流程！'
    };
    await cancelProcessApply(data).finally(() => (loading.value = false));
    await getList();
    proxy?.$modal.msgSuccess('撤销成功');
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
    label: "请假天数",
    prop: "startLeaveDays",
}));
const __VLS_16 = __VLS_15({
    label: "请假天数",
    prop: "startLeaveDays",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.startLeaveDays),
    placeholder: "请输入请假天数",
    clearable: true,
}));
const __VLS_22 = __VLS_21({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.startLeaveDays),
    placeholder: "请输入请假天数",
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
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
    prop: "endLeaveDays",
}));
const __VLS_30 = __VLS_29({
    prop: "endLeaveDays",
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
const { default: __VLS_33 } = __VLS_31.slots;
// @ts-ignore
[];
var __VLS_31;
const __VLS_34 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    prop: "endLeaveDays",
}));
const __VLS_36 = __VLS_35({
    prop: "endLeaveDays",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
const { default: __VLS_39 } = __VLS_37.slots;
const __VLS_40 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.endLeaveDays),
    placeholder: "请输入请假天数",
    clearable: true,
}));
const __VLS_42 = __VLS_41({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.endLeaveDays),
    placeholder: "请输入请假天数",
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
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:leave:add']) }, null, null);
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
        type: "warning",
        plain: true,
        icon: "Download",
    }));
    const __VLS_105 = __VLS_104({
        ...{ 'onClick': {} },
        type: "warning",
        plain: true,
        icon: "Download",
    }, ...__VLS_functionalComponentArgsRest(__VLS_104));
    let __VLS_108;
    const __VLS_109 = ({ click: {} },
        { onClick: (__VLS_ctx.handleExport) });
    __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:leave:export']) }, null, null);
    const { default: __VLS_110 } = __VLS_106.slots;
    // @ts-ignore
    [vHasPermi, handleExport,];
    var __VLS_106;
    var __VLS_107;
    // @ts-ignore
    [];
    var __VLS_100;
    const __VLS_111 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_113 = __VLS_112({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_112));
    let __VLS_116;
    const __VLS_117 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.getList) });
    // @ts-ignore
    [showSearch, getList,];
    var __VLS_114;
    var __VLS_115;
    // @ts-ignore
    [];
    var __VLS_80;
    // @ts-ignore
    [];
}
const __VLS_119 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_120 = __VLS_asFunctionalComponent(__VLS_119, new __VLS_119({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.leaveList),
}));
const __VLS_121 = __VLS_120({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.leaveList),
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
let __VLS_124;
const __VLS_125 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_126 } = __VLS_122.slots;
const __VLS_127 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_128 = __VLS_asFunctionalComponent(__VLS_127, new __VLS_127({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_129 = __VLS_128({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_128));
// @ts-ignore
[leaveList, handleSelectionChange, vLoading, loading,];
if (false) {
    const __VLS_133 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_134 = __VLS_asFunctionalComponent(__VLS_133, new __VLS_133({
        label: "主键",
        align: "center",
        prop: "id",
    }));
    const __VLS_135 = __VLS_134({
        label: "主键",
        align: "center",
        prop: "id",
    }, ...__VLS_functionalComponentArgsRest(__VLS_134));
    // @ts-ignore
    [];
}
const __VLS_139 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_140 = __VLS_asFunctionalComponent(__VLS_139, new __VLS_139({
    label: "请假类型",
    align: "center",
}));
const __VLS_141 = __VLS_140({
    label: "请假类型",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_140));
const { default: __VLS_144 } = __VLS_142.slots;
{
    const { default: __VLS_145 } = __VLS_142.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_145);
    const __VLS_146 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_147 = __VLS_asFunctionalComponent(__VLS_146, new __VLS_146({}));
    const __VLS_148 = __VLS_147({}, ...__VLS_functionalComponentArgsRest(__VLS_147));
    const { default: __VLS_151 } = __VLS_149.slots;
    (__VLS_ctx.options.find((e) => e.value === scope.row.leaveType)?.label);
    // @ts-ignore
    [options,];
    var __VLS_149;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_142;
const __VLS_152 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({
    label: "开始时间",
    align: "center",
    prop: "startDate",
}));
const __VLS_154 = __VLS_153({
    label: "开始时间",
    align: "center",
    prop: "startDate",
}, ...__VLS_functionalComponentArgsRest(__VLS_153));
const { default: __VLS_157 } = __VLS_155.slots;
{
    const { default: __VLS_158 } = __VLS_155.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_158);
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (__VLS_ctx.proxy.parseTime(scope.row.startDate, '{y}-{m}-{d}'));
    // @ts-ignore
    [proxy,];
}
// @ts-ignore
[];
var __VLS_155;
const __VLS_159 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_160 = __VLS_asFunctionalComponent(__VLS_159, new __VLS_159({
    label: "结束时间",
    align: "center",
    prop: "endDate",
}));
const __VLS_161 = __VLS_160({
    label: "结束时间",
    align: "center",
    prop: "endDate",
}, ...__VLS_functionalComponentArgsRest(__VLS_160));
const { default: __VLS_164 } = __VLS_162.slots;
{
    const { default: __VLS_165 } = __VLS_162.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_165);
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (__VLS_ctx.proxy.parseTime(scope.row.endDate, '{y}-{m}-{d}'));
    // @ts-ignore
    [proxy,];
}
// @ts-ignore
[];
var __VLS_162;
const __VLS_166 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_167 = __VLS_asFunctionalComponent(__VLS_166, new __VLS_166({
    label: "请假天数",
    align: "center",
    prop: "leaveDays",
}));
const __VLS_168 = __VLS_167({
    label: "请假天数",
    align: "center",
    prop: "leaveDays",
}, ...__VLS_functionalComponentArgsRest(__VLS_167));
// @ts-ignore
[];
const __VLS_172 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_173 = __VLS_asFunctionalComponent(__VLS_172, new __VLS_172({
    label: "请假原因",
    align: "center",
    prop: "remark",
}));
const __VLS_174 = __VLS_173({
    label: "请假原因",
    align: "center",
    prop: "remark",
}, ...__VLS_functionalComponentArgsRest(__VLS_173));
// @ts-ignore
[];
const __VLS_178 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_179 = __VLS_asFunctionalComponent(__VLS_178, new __VLS_178({
    align: "center",
    label: "流程状态",
    minWidth: "70",
}));
const __VLS_180 = __VLS_179({
    align: "center",
    label: "流程状态",
    minWidth: "70",
}, ...__VLS_functionalComponentArgsRest(__VLS_179));
const { default: __VLS_183 } = __VLS_181.slots;
{
    const { default: __VLS_184 } = __VLS_181.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_184);
    const __VLS_185 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_186 = __VLS_asFunctionalComponent(__VLS_185, new __VLS_185({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.status),
    }));
    const __VLS_187 = __VLS_186({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.status),
    }, ...__VLS_functionalComponentArgsRest(__VLS_186));
    // @ts-ignore
    [wf_business_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_181;
const __VLS_191 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_192 = __VLS_asFunctionalComponent(__VLS_191, new __VLS_191({
    label: "操作",
    align: "center",
    width: "162",
}));
const __VLS_193 = __VLS_192({
    label: "操作",
    align: "center",
    width: "162",
}, ...__VLS_functionalComponentArgsRest(__VLS_192));
const { default: __VLS_196 } = __VLS_194.slots;
{
    const { default: __VLS_197 } = __VLS_194.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_197);
    const __VLS_198 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_199 = __VLS_asFunctionalComponent(__VLS_198, new __VLS_198({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_200 = __VLS_199({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_199));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_203 } = __VLS_201.slots;
    if (scope.row.status === 'draft' || scope.row.status === 'cancel' || scope.row.status === 'back') {
        const __VLS_204 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_205 = __VLS_asFunctionalComponent(__VLS_204, new __VLS_204({
            span: (1.5),
        }));
        const __VLS_206 = __VLS_205({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_205));
        const { default: __VLS_209 } = __VLS_207.slots;
        const __VLS_210 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_211 = __VLS_asFunctionalComponent(__VLS_210, new __VLS_210({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            icon: "Edit",
        }));
        const __VLS_212 = __VLS_211({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            icon: "Edit",
        }, ...__VLS_functionalComponentArgsRest(__VLS_211));
        let __VLS_215;
        const __VLS_216 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.status === 'draft' || scope.row.status === 'cancel' || scope.row.status === 'back'))
                        return;
                    __VLS_ctx.handleUpdate(scope.row);
                    // @ts-ignore
                    [handleUpdate,];
                } });
        __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:leave:edit']) }, null, null);
        const { default: __VLS_217 } = __VLS_213.slots;
        // @ts-ignore
        [vHasPermi,];
        var __VLS_213;
        var __VLS_214;
        // @ts-ignore
        [];
        var __VLS_207;
    }
    if (scope.row.status === 'draft' || scope.row.status === 'cancel' || scope.row.status === 'back') {
        const __VLS_218 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_219 = __VLS_asFunctionalComponent(__VLS_218, new __VLS_218({
            span: (1.5),
        }));
        const __VLS_220 = __VLS_219({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_219));
        const { default: __VLS_223 } = __VLS_221.slots;
        const __VLS_224 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_225 = __VLS_asFunctionalComponent(__VLS_224, new __VLS_224({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            icon: "Delete",
        }));
        const __VLS_226 = __VLS_225({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            icon: "Delete",
        }, ...__VLS_functionalComponentArgsRest(__VLS_225));
        let __VLS_229;
        const __VLS_230 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.status === 'draft' || scope.row.status === 'cancel' || scope.row.status === 'back'))
                        return;
                    __VLS_ctx.handleDelete(scope.row);
                    // @ts-ignore
                    [handleDelete,];
                } });
        __VLS_asFunctionalDirective(___VLS_directives.vHasPermi)(null, { ...__VLS_directiveBindingRestFields, value: (['workflow:leave:remove']) }, null, null);
        const { default: __VLS_231 } = __VLS_227.slots;
        // @ts-ignore
        [vHasPermi,];
        var __VLS_227;
        var __VLS_228;
        // @ts-ignore
        [];
        var __VLS_221;
    }
    // @ts-ignore
    [];
    var __VLS_201;
    const __VLS_232 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_233 = __VLS_asFunctionalComponent(__VLS_232, new __VLS_232({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_234 = __VLS_233({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_233));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_237 } = __VLS_235.slots;
    const __VLS_238 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_239 = __VLS_asFunctionalComponent(__VLS_238, new __VLS_238({
        span: (1.5),
    }));
    const __VLS_240 = __VLS_239({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_239));
    const { default: __VLS_243 } = __VLS_241.slots;
    const __VLS_244 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_245 = __VLS_asFunctionalComponent(__VLS_244, new __VLS_244({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }));
    const __VLS_246 = __VLS_245({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }, ...__VLS_functionalComponentArgsRest(__VLS_245));
    let __VLS_249;
    const __VLS_250 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleView(scope.row);
                // @ts-ignore
                [handleView,];
            } });
    const { default: __VLS_251 } = __VLS_247.slots;
    // @ts-ignore
    [];
    var __VLS_247;
    var __VLS_248;
    // @ts-ignore
    [];
    var __VLS_241;
    if (scope.row.status === 'waiting') {
        const __VLS_252 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_253 = __VLS_asFunctionalComponent(__VLS_252, new __VLS_252({
            span: (1.5),
        }));
        const __VLS_254 = __VLS_253({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_253));
        const { default: __VLS_257 } = __VLS_255.slots;
        const __VLS_258 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_259 = __VLS_asFunctionalComponent(__VLS_258, new __VLS_258({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            icon: "Notification",
        }));
        const __VLS_260 = __VLS_259({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            icon: "Notification",
        }, ...__VLS_functionalComponentArgsRest(__VLS_259));
        let __VLS_263;
        const __VLS_264 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.status === 'waiting'))
                        return;
                    __VLS_ctx.handleCancelProcessApply(scope.row.id);
                    // @ts-ignore
                    [handleCancelProcessApply,];
                } });
        const { default: __VLS_265 } = __VLS_261.slots;
        // @ts-ignore
        [];
        var __VLS_261;
        var __VLS_262;
        // @ts-ignore
        [];
        var __VLS_255;
    }
    // @ts-ignore
    [];
    var __VLS_235;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_194;
// @ts-ignore
[];
var __VLS_122;
var __VLS_123;
const __VLS_266 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_267 = __VLS_asFunctionalComponent(__VLS_266, new __VLS_266({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_268 = __VLS_267({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_267));
let __VLS_271;
const __VLS_272 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.getList) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, getList, total, total,];
var __VLS_269;
var __VLS_270;
// @ts-ignore
[];
var __VLS_73;
// @ts-ignore
var __VLS_12 = __VLS_11;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
