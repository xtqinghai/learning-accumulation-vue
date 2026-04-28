import { pageByTaskCopy } from '@/api/workflow/task';
import workflowCommon from '@/api/workflow/workflowCommon';
//审批记录组件
const queryFormRef = ref();
const { proxy } = getCurrentInstance();
const { wf_business_status } = toRefs(proxy?.useDict('wf_business_status'));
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
    flowCode: undefined
});
/** 搜索按钮操作 */
const handleQuery = () => {
    getTaskCopyList();
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    queryParams.value.pageNum = 1;
    queryParams.value.pageSize = 10;
    handleQuery();
};
// 多选框选中数据
const handleSelectionChange = (selection) => {
    ids.value = selection.map((item) => item.id);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
};
//分页
const getTaskCopyList = () => {
    loading.value = true;
    pageByTaskCopy(queryParams.value).then((resp) => {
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
onMounted(() => {
    getTaskCopyList();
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
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    label: "任务名称",
    prop: "nodeName",
}));
const __VLS_22 = __VLS_21({
    label: "任务名称",
    prop: "nodeName",
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
const { default: __VLS_25 } = __VLS_23.slots;
const __VLS_26 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.nodeName),
    placeholder: "请输入任务名称",
}));
const __VLS_28 = __VLS_27({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.nodeName),
    placeholder: "请输入任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
let __VLS_31;
const __VLS_32 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[proxy, proxy, showSearch, showSearch, queryParams, queryParams, handleQuery,];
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
    label: "流程定义名称",
    labelWidth: "100",
    prop: "flowName",
}));
const __VLS_36 = __VLS_35({
    label: "流程定义名称",
    labelWidth: "100",
    prop: "flowName",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
const { default: __VLS_39 } = __VLS_37.slots;
const __VLS_40 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
}));
const __VLS_42 = __VLS_41({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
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
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    label: "流程定义编码",
    labelWidth: "100",
    prop: "flowCode",
}));
const __VLS_50 = __VLS_49({
    label: "流程定义编码",
    labelWidth: "100",
    prop: "flowCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
const { default: __VLS_53 } = __VLS_51.slots;
const __VLS_54 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}));
const __VLS_56 = __VLS_55({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
let __VLS_59;
const __VLS_60 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_57;
var __VLS_58;
// @ts-ignore
[];
var __VLS_51;
const __VLS_62 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_63 = __VLS_asFunctionalComponent(__VLS_62, new __VLS_62({}));
const __VLS_64 = __VLS_63({}, ...__VLS_functionalComponentArgsRest(__VLS_63));
const { default: __VLS_67 } = __VLS_65.slots;
const __VLS_68 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_70 = __VLS_69({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_69));
let __VLS_73;
const __VLS_74 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_75 } = __VLS_71.slots;
// @ts-ignore
[handleQuery,];
var __VLS_71;
var __VLS_72;
const __VLS_76 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_78 = __VLS_77({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
let __VLS_81;
const __VLS_82 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_83 } = __VLS_79.slots;
// @ts-ignore
[resetQuery,];
var __VLS_79;
var __VLS_80;
// @ts-ignore
[];
var __VLS_65;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_84 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    shadow: "hover",
}));
const __VLS_86 = __VLS_85({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
const { default: __VLS_89 } = __VLS_87.slots;
{
    const { header: __VLS_90 } = __VLS_87.slots;
    const __VLS_91 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_93 = __VLS_92({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_92));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_96 } = __VLS_94.slots;
    const __VLS_97 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_99 = __VLS_98({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_98));
    let __VLS_102;
    const __VLS_103 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.handleQuery) });
    // @ts-ignore
    [showSearch, handleQuery,];
    var __VLS_100;
    var __VLS_101;
    // @ts-ignore
    [];
    var __VLS_94;
    // @ts-ignore
    [];
}
const __VLS_105 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_106 = __VLS_asFunctionalComponent(__VLS_105, new __VLS_105({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.taskList),
}));
const __VLS_107 = __VLS_106({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.taskList),
}, ...__VLS_functionalComponentArgsRest(__VLS_106));
let __VLS_110;
const __VLS_111 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_112 } = __VLS_108.slots;
const __VLS_113 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_114 = __VLS_asFunctionalComponent(__VLS_113, new __VLS_113({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_115 = __VLS_114({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_114));
// @ts-ignore
[taskList, handleSelectionChange, vLoading, loading,];
const __VLS_119 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_120 = __VLS_asFunctionalComponent(__VLS_119, new __VLS_119({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}));
const __VLS_121 = __VLS_120({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
// @ts-ignore
[];
const __VLS_125 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}));
const __VLS_127 = __VLS_126({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_126));
// @ts-ignore
[];
const __VLS_131 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}));
const __VLS_133 = __VLS_132({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
// @ts-ignore
[];
const __VLS_137 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_138 = __VLS_asFunctionalComponent(__VLS_137, new __VLS_137({
    showOverflowTooltip: (true),
    prop: "flowName",
    align: "center",
    label: "流程定义名称",
}));
const __VLS_139 = __VLS_138({
    showOverflowTooltip: (true),
    prop: "flowName",
    align: "center",
    label: "流程定义名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_138));
// @ts-ignore
[];
const __VLS_143 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_144 = __VLS_asFunctionalComponent(__VLS_143, new __VLS_143({
    align: "center",
    prop: "flowCode",
    label: "流程定义编码",
}));
const __VLS_145 = __VLS_144({
    align: "center",
    prop: "flowCode",
    label: "流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_144));
// @ts-ignore
[];
const __VLS_149 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_150 = __VLS_asFunctionalComponent(__VLS_149, new __VLS_149({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}));
const __VLS_151 = __VLS_150({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}, ...__VLS_functionalComponentArgsRest(__VLS_150));
// @ts-ignore
[];
const __VLS_155 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_156 = __VLS_asFunctionalComponent(__VLS_155, new __VLS_155({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}));
const __VLS_157 = __VLS_156({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}, ...__VLS_functionalComponentArgsRest(__VLS_156));
const { default: __VLS_160 } = __VLS_158.slots;
{
    const { default: __VLS_161 } = __VLS_158.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_161);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_158;
const __VLS_162 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
    align: "center",
    prop: "nodeName",
    label: "任务名称",
}));
const __VLS_164 = __VLS_163({
    align: "center",
    prop: "nodeName",
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_163));
// @ts-ignore
[];
const __VLS_168 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
    align: "center",
    label: "流程状态",
    minWidth: "70",
}));
const __VLS_170 = __VLS_169({
    align: "center",
    label: "流程状态",
    minWidth: "70",
}, ...__VLS_functionalComponentArgsRest(__VLS_169));
const { default: __VLS_173 } = __VLS_171.slots;
{
    const { default: __VLS_174 } = __VLS_171.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_174);
    const __VLS_175 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }));
    const __VLS_177 = __VLS_176({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_176));
    // @ts-ignore
    [wf_business_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_171;
const __VLS_181 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_182 = __VLS_asFunctionalComponent(__VLS_181, new __VLS_181({
    label: "操作",
    align: "center",
    width: "200",
}));
const __VLS_183 = __VLS_182({
    label: "操作",
    align: "center",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_182));
const { default: __VLS_186 } = __VLS_184.slots;
{
    const { default: __VLS_187 } = __VLS_184.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_187);
    const __VLS_188 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }));
    const __VLS_190 = __VLS_189({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }, ...__VLS_functionalComponentArgsRest(__VLS_189));
    let __VLS_193;
    const __VLS_194 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleView(scope.row);
                // @ts-ignore
                [handleView,];
            } });
    const { default: __VLS_195 } = __VLS_191.slots;
    // @ts-ignore
    [];
    var __VLS_191;
    var __VLS_192;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_184;
// @ts-ignore
[];
var __VLS_108;
var __VLS_109;
const __VLS_196 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_197 = __VLS_asFunctionalComponent(__VLS_196, new __VLS_196({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_198 = __VLS_197({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_197));
let __VLS_201;
const __VLS_202 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.handleQuery) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, handleQuery, total, total,];
var __VLS_199;
var __VLS_200;
// @ts-ignore
[];
var __VLS_87;
// @ts-ignore
var __VLS_18 = __VLS_17;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
