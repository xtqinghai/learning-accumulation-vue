import { pageByTaskFinish } from '@/api/workflow/task';
import workflowCommon from '@/api/workflow/workflowCommon';
//审批记录组件
const queryFormRef = ref();
const { proxy } = getCurrentInstance();
const { wf_business_status } = toRefs(proxy?.useDict('wf_business_status'));
const { wf_task_status } = toRefs(proxy?.useDict('wf_task_status'));
import UserSelect from '@/components/UserSelect/index.vue';
import { ref } from 'vue';
const userSelectRef = ref();
// 遮罩层
const loading = ref(true);
// 选中数组
const ids = ref([]);
// 非单个禁用
const single = ref(true);
// 非多个禁用
const multiple = ref(true);
// 显示搜索条件
const showSearch = ref(true);
// 总条数
const total = ref(0);
// 模型定义表格数据
const taskList = ref([]);
// 查询参数
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    nodeName: undefined,
    flowName: undefined,
    flowCode: undefined,
    createByIds: []
});
//申请人id
const selectUserIds = ref([]);
//申请人选择数量
const userSelectCount = ref(0);
/** 搜索按钮操作 */
const handleQuery = () => {
    getFinishList();
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    queryParams.value.pageNum = 1;
    queryParams.value.pageSize = 10;
    queryParams.value.createByIds = [];
    userSelectCount.value = 0;
    selectUserIds.value = [];
    handleQuery();
};
// 多选框选中数据
const handleSelectionChange = (selection) => {
    ids.value = selection.map((item) => item.id);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
};
const getFinishList = () => {
    loading.value = true;
    pageByTaskFinish(queryParams.value).then((resp) => {
        taskList.value = resp.rows;
        total.value = resp.total;
        loading.value = false;
    });
};
/** 查看按钮操作 */
const handleView = (row) => {
    const routerJumpVo = reactive({
        businessId: row.businessId,
        taskId: row.id,
        type: 'view',
        formCustom: row.formCustom,
        formPath: row.formPath
    });
    workflowCommon.routerJump(routerJumpVo, proxy);
};
//打开申请人选择
const openUserSelect = () => {
    userSelectRef.value.open();
};
//确认选择申请人
const userSelectCallBack = (data) => {
    userSelectCount.value = 0;
    selectUserIds.value = [];
    queryParams.value.createByIds = [];
    if (data && data.length > 0) {
        userSelectCount.value = data.length;
        selectUserIds.value = data.map((item) => item.userId);
        queryParams.value.createByIds = selectUserIds.value;
    }
};
onMounted(() => {
    getFinishList();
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
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
var __VLS_17 = {};
const { default: __VLS_19 } = __VLS_15.slots;
const __VLS_20 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
const { default: __VLS_25 } = __VLS_23.slots;
const __VLS_26 = {}.ElBadge;
/** @type {[typeof ___VLS_components.ElBadge, typeof ___VLS_components.elBadge, typeof ___VLS_components.ElBadge, typeof ___VLS_components.elBadge, ]} */ ;
// @ts-ignore
ElBadge;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    value: (__VLS_ctx.userSelectCount),
    max: (10),
    ...{ class: "item" },
}));
const __VLS_28 = __VLS_27({
    value: (__VLS_ctx.userSelectCount),
    max: (10),
    ...{ class: "item" },
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
/** @type {__VLS_StyleScopedClasses['item']} */ ;
const { default: __VLS_31 } = __VLS_29.slots;
const __VLS_32 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_34 = __VLS_33({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
let __VLS_37;
const __VLS_38 = ({ click: {} },
    { onClick: (__VLS_ctx.openUserSelect) });
const { default: __VLS_39 } = __VLS_35.slots;
// @ts-ignore
[proxy, proxy, showSearch, showSearch, queryParams, userSelectCount, openUserSelect,];
var __VLS_35;
var __VLS_36;
// @ts-ignore
[];
var __VLS_29;
// @ts-ignore
[];
var __VLS_23;
const __VLS_40 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    label: "任务名称",
    prop: "nodeName",
}));
const __VLS_42 = __VLS_41({
    label: "任务名称",
    prop: "nodeName",
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
const { default: __VLS_45 } = __VLS_43.slots;
const __VLS_46 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.nodeName),
    placeholder: "请输入任务名称",
}));
const __VLS_48 = __VLS_47({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.nodeName),
    placeholder: "请输入任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
let __VLS_51;
const __VLS_52 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_49;
var __VLS_50;
// @ts-ignore
[];
var __VLS_43;
const __VLS_54 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    label: "流程定义名称",
    labelWidth: "100",
    prop: "flowName",
}));
const __VLS_56 = __VLS_55({
    label: "流程定义名称",
    labelWidth: "100",
    prop: "flowName",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
const { default: __VLS_59 } = __VLS_57.slots;
const __VLS_60 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
}));
const __VLS_62 = __VLS_61({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
let __VLS_65;
const __VLS_66 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_63;
var __VLS_64;
// @ts-ignore
[];
var __VLS_57;
const __VLS_68 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
    label: "流程定义编码",
    labelWidth: "100",
    prop: "flowCode",
}));
const __VLS_70 = __VLS_69({
    label: "流程定义编码",
    labelWidth: "100",
    prop: "flowCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_69));
const { default: __VLS_73 } = __VLS_71.slots;
const __VLS_74 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}));
const __VLS_76 = __VLS_75({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
let __VLS_79;
const __VLS_80 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_77;
var __VLS_78;
// @ts-ignore
[];
var __VLS_71;
const __VLS_82 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({}));
const __VLS_84 = __VLS_83({}, ...__VLS_functionalComponentArgsRest(__VLS_83));
const { default: __VLS_87 } = __VLS_85.slots;
const __VLS_88 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_90 = __VLS_89({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
let __VLS_93;
const __VLS_94 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_95 } = __VLS_91.slots;
// @ts-ignore
[handleQuery,];
var __VLS_91;
var __VLS_92;
const __VLS_96 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_98 = __VLS_97({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
let __VLS_101;
const __VLS_102 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_103 } = __VLS_99.slots;
// @ts-ignore
[resetQuery,];
var __VLS_99;
var __VLS_100;
// @ts-ignore
[];
var __VLS_85;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_104 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
    shadow: "hover",
}));
const __VLS_106 = __VLS_105({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_105));
const { default: __VLS_109 } = __VLS_107.slots;
{
    const { header: __VLS_110 } = __VLS_107.slots;
    const __VLS_111 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_113 = __VLS_112({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_112));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_116 } = __VLS_114.slots;
    const __VLS_117 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_119 = __VLS_118({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_118));
    let __VLS_122;
    const __VLS_123 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.handleQuery) });
    // @ts-ignore
    [showSearch, handleQuery,];
    var __VLS_120;
    var __VLS_121;
    // @ts-ignore
    [];
    var __VLS_114;
    // @ts-ignore
    [];
}
const __VLS_125 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.taskList),
}));
const __VLS_127 = __VLS_126({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.taskList),
}, ...__VLS_functionalComponentArgsRest(__VLS_126));
let __VLS_130;
const __VLS_131 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_132 } = __VLS_128.slots;
const __VLS_133 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_134 = __VLS_asFunctionalComponent(__VLS_133, new __VLS_133({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_135 = __VLS_134({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_134));
// @ts-ignore
[taskList, handleSelectionChange, vLoading, loading,];
const __VLS_139 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_140 = __VLS_asFunctionalComponent(__VLS_139, new __VLS_139({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}));
const __VLS_141 = __VLS_140({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_140));
// @ts-ignore
[];
const __VLS_145 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_146 = __VLS_asFunctionalComponent(__VLS_145, new __VLS_145({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}));
const __VLS_147 = __VLS_146({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_146));
// @ts-ignore
[];
const __VLS_151 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_152 = __VLS_asFunctionalComponent(__VLS_151, new __VLS_151({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}));
const __VLS_153 = __VLS_152({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}, ...__VLS_functionalComponentArgsRest(__VLS_152));
// @ts-ignore
[];
const __VLS_157 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_158 = __VLS_asFunctionalComponent(__VLS_157, new __VLS_157({
    align: "center",
    prop: "flowName",
    width: "120",
    label: "流程定义名称",
}));
const __VLS_159 = __VLS_158({
    align: "center",
    prop: "flowName",
    width: "120",
    label: "流程定义名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_158));
// @ts-ignore
[];
const __VLS_163 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_164 = __VLS_asFunctionalComponent(__VLS_163, new __VLS_163({
    align: "center",
    prop: "flowCode",
    width: "120",
    label: "流程定义编码",
}));
const __VLS_165 = __VLS_164({
    align: "center",
    prop: "flowCode",
    width: "120",
    label: "流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_164));
// @ts-ignore
[];
const __VLS_169 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_170 = __VLS_asFunctionalComponent(__VLS_169, new __VLS_169({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}));
const __VLS_171 = __VLS_170({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}, ...__VLS_functionalComponentArgsRest(__VLS_170));
// @ts-ignore
[];
const __VLS_175 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}));
const __VLS_177 = __VLS_176({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}, ...__VLS_functionalComponentArgsRest(__VLS_176));
const { default: __VLS_180 } = __VLS_178.slots;
{
    const { default: __VLS_181 } = __VLS_178.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_181);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_178;
const __VLS_182 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_183 = __VLS_asFunctionalComponent(__VLS_182, new __VLS_182({
    align: "center",
    prop: "nodeName",
    showOverflowTooltip: (true),
    label: "任务名称",
}));
const __VLS_184 = __VLS_183({
    align: "center",
    prop: "nodeName",
    showOverflowTooltip: (true),
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_183));
// @ts-ignore
[];
const __VLS_188 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({
    align: "center",
    prop: "createByName",
    showOverflowTooltip: (true),
    label: "申请人",
}));
const __VLS_190 = __VLS_189({
    align: "center",
    prop: "createByName",
    showOverflowTooltip: (true),
    label: "申请人",
}, ...__VLS_functionalComponentArgsRest(__VLS_189));
// @ts-ignore
[];
const __VLS_194 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({
    align: "center",
    prop: "approverName",
    label: "办理人",
}));
const __VLS_196 = __VLS_195({
    align: "center",
    prop: "approverName",
    label: "办理人",
}, ...__VLS_functionalComponentArgsRest(__VLS_195));
const { default: __VLS_199 } = __VLS_197.slots;
{
    const { default: __VLS_200 } = __VLS_197.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_200);
    const __VLS_201 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_202 = __VLS_asFunctionalComponent(__VLS_201, new __VLS_201({
        type: "success",
    }));
    const __VLS_203 = __VLS_202({
        type: "success",
    }, ...__VLS_functionalComponentArgsRest(__VLS_202));
    const { default: __VLS_206 } = __VLS_204.slots;
    (scope.row.approveName || '无');
    // @ts-ignore
    [];
    var __VLS_204;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_197;
const __VLS_207 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_208 = __VLS_asFunctionalComponent(__VLS_207, new __VLS_207({
    align: "center",
    label: "流程状态",
    prop: "flowStatus",
    minWidth: "80",
}));
const __VLS_209 = __VLS_208({
    align: "center",
    label: "流程状态",
    prop: "flowStatus",
    minWidth: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_208));
const { default: __VLS_212 } = __VLS_210.slots;
{
    const { default: __VLS_213 } = __VLS_210.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_213);
    const __VLS_214 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_215 = __VLS_asFunctionalComponent(__VLS_214, new __VLS_214({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }));
    const __VLS_216 = __VLS_215({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_215));
    // @ts-ignore
    [wf_business_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_210;
const __VLS_220 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_221 = __VLS_asFunctionalComponent(__VLS_220, new __VLS_220({
    align: "center",
    label: "任务状态",
    prop: "flowTaskStatus",
    minWidth: "80",
}));
const __VLS_222 = __VLS_221({
    align: "center",
    label: "任务状态",
    prop: "flowTaskStatus",
    minWidth: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_221));
const { default: __VLS_225 } = __VLS_223.slots;
{
    const { default: __VLS_226 } = __VLS_223.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_226);
    const __VLS_227 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_228 = __VLS_asFunctionalComponent(__VLS_227, new __VLS_227({
        options: (__VLS_ctx.wf_task_status),
        value: (scope.row.flowTaskStatus),
    }));
    const __VLS_229 = __VLS_228({
        options: (__VLS_ctx.wf_task_status),
        value: (scope.row.flowTaskStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_228));
    // @ts-ignore
    [wf_task_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_223;
const __VLS_233 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_234 = __VLS_asFunctionalComponent(__VLS_233, new __VLS_233({
    align: "center",
    prop: "createTime",
    label: "创建时间",
    showOverflowTooltip: (true),
    width: "150",
}));
const __VLS_235 = __VLS_234({
    align: "center",
    prop: "createTime",
    label: "创建时间",
    showOverflowTooltip: (true),
    width: "150",
}, ...__VLS_functionalComponentArgsRest(__VLS_234));
// @ts-ignore
[];
const __VLS_239 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_240 = __VLS_asFunctionalComponent(__VLS_239, new __VLS_239({
    label: "操作",
    align: "center",
    width: "200",
}));
const __VLS_241 = __VLS_240({
    label: "操作",
    align: "center",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_240));
const { default: __VLS_244 } = __VLS_242.slots;
{
    const { default: __VLS_245 } = __VLS_242.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_245);
    const __VLS_246 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_247 = __VLS_asFunctionalComponent(__VLS_246, new __VLS_246({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }));
    const __VLS_248 = __VLS_247({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }, ...__VLS_functionalComponentArgsRest(__VLS_247));
    let __VLS_251;
    const __VLS_252 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleView(scope.row);
                // @ts-ignore
                [handleView,];
            } });
    const { default: __VLS_253 } = __VLS_249.slots;
    // @ts-ignore
    [];
    var __VLS_249;
    var __VLS_250;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_242;
// @ts-ignore
[];
var __VLS_128;
var __VLS_129;
const __VLS_254 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_255 = __VLS_asFunctionalComponent(__VLS_254, new __VLS_254({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_256 = __VLS_255({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_255));
let __VLS_259;
const __VLS_260 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.handleQuery) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, handleQuery, total, total,];
var __VLS_257;
var __VLS_258;
// @ts-ignore
[];
var __VLS_107;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_262 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectRef",
    multiple: (true),
    data: (__VLS_ctx.selectUserIds),
}));
const __VLS_263 = __VLS_262({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectRef",
    multiple: (true),
    data: (__VLS_ctx.selectUserIds),
}, ...__VLS_functionalComponentArgsRest(__VLS_262));
let __VLS_266;
const __VLS_267 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.userSelectCallBack) });
var __VLS_268 = {};
// @ts-ignore
[selectUserIds, userSelectCallBack,];
var __VLS_264;
var __VLS_265;
// @ts-ignore
var __VLS_18 = __VLS_17, __VLS_269 = __VLS_268;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
