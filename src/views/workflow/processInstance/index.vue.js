import { pageByRunning, pageByFinish, deleteByInstanceIds, deleteHisByInstanceIds, instanceVariable, invalid, updateVariable } from '@/api/workflow/instance';
import { categoryTree } from '@/api/workflow/category';
import workflowCommon from '@/api/workflow/workflowCommon';
import VueJsonPretty from 'vue-json-pretty';
import 'vue-json-pretty/lib/styles.css';
import UserSelect from '@/components/UserSelect/index.vue';
import { ElForm } from 'element-plus';
//审批记录组件
const { proxy } = getCurrentInstance();
const { wf_business_status } = toRefs(proxy?.useDict('wf_business_status'));
const queryFormRef = ref();
const categoryTreeRef = ref();
import { ref } from 'vue';
const form = ref({
    instanceId: undefined,
    key: undefined,
    value: undefined
});
const ruleFormRef = ref();
const userSelectRef = ref();
// 遮罩层
const loading = ref(true);
// 选中数组
const ids = ref([]);
// 选中实例id数组
const instanceIds = ref([]);
// 非单个禁用
const single = ref(true);
// 非多个禁用
const multiple = ref(true);
// 显示搜索条件
const showSearch = ref(true);
// 总条数
const total = ref(0);
// 实例id
const instanceId = ref(undefined);
// 流程变量是否显示
const variableVisible = ref(false);
const variableLoading = ref(true);
const variables = ref('');
//流程定义名称
const processDefinitionName = ref();
// 模型定义表格数据
const processInstanceList = ref([]);
const processDefinitionHistoryList = ref([]);
const categoryOptions = ref([]);
const categoryName = ref('');
const processDefinitionDialog = reactive({
    visible: false,
    title: '流程定义'
});
const tab = ref('running');
// 作废原因
const deleteReason = ref('');
//申请人id
const selectUserIds = ref([]);
//申请人选择数量
const userSelectCount = ref(0);
// 查询参数
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    nodeName: undefined,
    flowName: undefined,
    flowCode: undefined,
    createByIds: [],
    category: undefined
});
/** 节点单击事件 */
const handleNodeClick = (data) => {
    queryParams.value.category = data.id;
    if (data.id === '0') {
        queryParams.value.category = '';
    }
    handleQuery();
};
/** 通过条件过滤节点  */
const filterNode = (value, data) => {
    if (!value)
        return true;
    return data.categoryName.indexOf(value) !== -1;
};
/** 根据名称筛选部门树 */
watchEffect(() => {
    categoryTreeRef.value.filter(categoryName.value);
}, {
    flush: 'post' // watchEffect会在DOM挂载或者更新之前就会触发，此属性控制在DOM元素更新后运行
});
/** 查询流程分类下拉树结构 */
const getTreeselect = async () => {
    const res = await categoryTree();
    categoryOptions.value = res.data;
};
/** 搜索按钮操作 */
const handleQuery = () => {
    if ('running' === tab.value) {
        getProcessInstanceRunningList();
    }
    else {
        getProcessInstanceFinishList();
    }
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    queryParams.value.category = '';
    queryParams.value.pageNum = 1;
    queryParams.value.pageSize = 10;
    queryParams.value.createByIds = [];
    userSelectCount.value = 0;
    handleQuery();
};
// 多选框选中数据
const handleSelectionChange = (selection) => {
    ids.value = selection.map((item) => item.id);
    instanceIds.value = selection.map((item) => item.id);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
};
//分页
const getProcessInstanceRunningList = () => {
    loading.value = true;
    pageByRunning(queryParams.value).then((resp) => {
        processInstanceList.value = resp.rows;
        total.value = resp.total;
        loading.value = false;
    });
};
//分页
const getProcessInstanceFinishList = () => {
    loading.value = true;
    pageByFinish(queryParams.value).then((resp) => {
        processInstanceList.value = resp.rows;
        total.value = resp.total;
        loading.value = false;
    });
};
/** 删除按钮操作 */
const handleDelete = async (row) => {
    const instanceIdList = row.id || instanceIds.value;
    await proxy?.$modal.confirm('是否确认删除？');
    loading.value = true;
    if ('running' === tab.value) {
        await deleteByInstanceIds(instanceIdList).finally(() => (loading.value = false));
        getProcessInstanceRunningList();
    }
    else {
        await deleteHisByInstanceIds(instanceIdList).finally(() => (loading.value = false));
        getProcessInstanceFinishList();
    }
    proxy?.$modal.msgSuccess('删除成功');
};
const changeTab = async (data) => {
    processInstanceList.value = [];
    queryParams.value.pageNum = 1;
    if ('running' === data.paneName) {
        getProcessInstanceRunningList();
    }
    else {
        getProcessInstanceFinishList();
    }
};
/** 作废按钮操作 */
const handleInvalid = async (row) => {
    await proxy?.$modal.confirm('是否确认作废？');
    loading.value = true;
    if ('running' === tab.value) {
        const param = {
            id: row.id,
            comment: deleteReason.value
        };
        await invalid(param).finally(() => (loading.value = false));
        getProcessInstanceRunningList();
        proxy?.$modal.msgSuccess('操作成功');
    }
};
const cancelPopover = async (index) => {
    (proxy?.$refs[`popoverRef${index}`]).hide(); //关闭弹窗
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
//查询流程变量
const handleInstanceVariable = async (row) => {
    instanceId.value = row.id;
    variableLoading.value = true;
    variableVisible.value = true;
    processDefinitionName.value = row.flowName;
    const data = await instanceVariable(row.id);
    variables.value = data.data.variable;
    variableLoading.value = false;
    form.value.instanceId = undefined;
    form.value.key = undefined;
    form.value.value = undefined;
};
/**
 * json转为对象
 * @param data 原始数据
 */
function formatToJsonObject(data) {
    try {
        return JSON.parse(data);
    }
    catch (error) {
        return data;
    }
}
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
const rules = reactive({
    key: [
        {
            required: true,
            message: '请输入KEY',
            trigger: 'blur'
        }
    ],
    value: [
        {
            required: true,
            message: '请输入变量值',
            trigger: 'blur'
        }
    ]
});
const handleVariable = async (formEl) => {
    await formEl.validate(async (valid, fields) => {
        if (valid) {
            form.value.instanceId = instanceId.value;
            await proxy?.$modal.confirm('是否确认提交？');
            await updateVariable(form.value);
            proxy?.$modal.msgSuccess('操作成功');
            const data = await instanceVariable(instanceId.value);
            variables.value = data.data.variable;
        }
    });
};
onMounted(() => {
    getProcessInstanceRunningList();
    getTreeselect();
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
const __VLS_0 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    gutter: (20),
}));
const __VLS_2 = __VLS_1({
    gutter: (20),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    lg: (4),
    xs: (24),
    ...{ style: {} },
}));
const __VLS_8 = __VLS_7({
    lg: (4),
    xs: (24),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    shadow: "hover",
}));
const __VLS_14 = __VLS_13({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
const { default: __VLS_17 } = __VLS_15.slots;
const __VLS_18 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
    modelValue: (__VLS_ctx.categoryName),
    placeholder: "请输入流程分类名",
    prefixIcon: "Search",
    clearable: true,
}));
const __VLS_20 = __VLS_19({
    modelValue: (__VLS_ctx.categoryName),
    placeholder: "请输入流程分类名",
    prefixIcon: "Search",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
// @ts-ignore
[categoryName,];
const __VLS_24 = {}.ElTree;
/** @type {[typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, ]} */ ;
// @ts-ignore
ElTree;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    ...{ 'onNodeClick': {} },
    ref: "categoryTreeRef",
    ...{ class: "mt-2" },
    nodeKey: "id",
    data: (__VLS_ctx.categoryOptions),
    props: { label: 'label', children: 'children' },
    expandOnClickNode: (false),
    filterNodeMethod: (__VLS_ctx.filterNode),
    highlightCurrent: true,
    defaultExpandAll: true,
}));
const __VLS_26 = __VLS_25({
    ...{ 'onNodeClick': {} },
    ref: "categoryTreeRef",
    ...{ class: "mt-2" },
    nodeKey: "id",
    data: (__VLS_ctx.categoryOptions),
    props: { label: 'label', children: 'children' },
    expandOnClickNode: (false),
    filterNodeMethod: (__VLS_ctx.filterNode),
    highlightCurrent: true,
    defaultExpandAll: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
let __VLS_29;
const __VLS_30 = ({ nodeClick: {} },
    { onNodeClick: (__VLS_ctx.handleNodeClick) });
var __VLS_31 = {};
/** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
// @ts-ignore
[categoryOptions, filterNode, handleNodeClick,];
var __VLS_27;
var __VLS_28;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
const __VLS_34 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    lg: (20),
    xs: (24),
}));
const __VLS_36 = __VLS_35({
    lg: (20),
    xs: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
const { default: __VLS_39 } = __VLS_37.slots;
const __VLS_40 = {}.transition;
/** @type {[typeof ___VLS_components.Transition, typeof ___VLS_components.transition, typeof ___VLS_components.Transition, typeof ___VLS_components.transition, ]} */ ;
// @ts-ignore
Transition;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    enterActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.enter),
    leaveActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.leave),
}));
const __VLS_42 = __VLS_41({
    enterActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.enter),
    leaveActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.leave),
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
const { default: __VLS_45 } = __VLS_43.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mb-[10px]" },
});
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
/** @type {__VLS_StyleScopedClasses['mb-[10px]']} */ ;
const __VLS_46 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    shadow: "hover",
}));
const __VLS_48 = __VLS_47({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
const { default: __VLS_51 } = __VLS_49.slots;
const __VLS_52 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}));
const __VLS_54 = __VLS_53({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
var __VLS_57 = {};
const { default: __VLS_59 } = __VLS_55.slots;
const __VLS_60 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({}));
const __VLS_62 = __VLS_61({}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
const __VLS_66 = {}.ElBadge;
/** @type {[typeof ___VLS_components.ElBadge, typeof ___VLS_components.elBadge, typeof ___VLS_components.ElBadge, typeof ___VLS_components.elBadge, ]} */ ;
// @ts-ignore
ElBadge;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    value: (__VLS_ctx.userSelectCount),
    max: (10),
    ...{ class: "item" },
}));
const __VLS_68 = __VLS_67({
    value: (__VLS_ctx.userSelectCount),
    max: (10),
    ...{ class: "item" },
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
/** @type {__VLS_StyleScopedClasses['item']} */ ;
const { default: __VLS_71 } = __VLS_69.slots;
const __VLS_72 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_74 = __VLS_73({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
let __VLS_77;
const __VLS_78 = ({ click: {} },
    { onClick: (__VLS_ctx.openUserSelect) });
const { default: __VLS_79 } = __VLS_75.slots;
// @ts-ignore
[proxy, proxy, showSearch, showSearch, queryParams, userSelectCount, openUserSelect,];
var __VLS_75;
var __VLS_76;
// @ts-ignore
[];
var __VLS_69;
// @ts-ignore
[];
var __VLS_63;
const __VLS_80 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    label: "任务名称",
    prop: "nodeName",
}));
const __VLS_82 = __VLS_81({
    label: "任务名称",
    prop: "nodeName",
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
const { default: __VLS_85 } = __VLS_83.slots;
const __VLS_86 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.nodeName),
    placeholder: "请输入任务名称",
}));
const __VLS_88 = __VLS_87({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.nodeName),
    placeholder: "请输入任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_87));
let __VLS_91;
const __VLS_92 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_89;
var __VLS_90;
// @ts-ignore
[];
var __VLS_83;
const __VLS_94 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    label: "流程定义名称",
    labelWidth: "100",
    prop: "flowName",
}));
const __VLS_96 = __VLS_95({
    label: "流程定义名称",
    labelWidth: "100",
    prop: "flowName",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
const { default: __VLS_99 } = __VLS_97.slots;
const __VLS_100 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
}));
const __VLS_102 = __VLS_101({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
let __VLS_105;
const __VLS_106 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_103;
var __VLS_104;
// @ts-ignore
[];
var __VLS_97;
const __VLS_108 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    label: "流程定义编码",
    labelWidth: "100",
    prop: "flowCode",
}));
const __VLS_110 = __VLS_109({
    label: "流程定义编码",
    labelWidth: "100",
    prop: "flowCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
const { default: __VLS_113 } = __VLS_111.slots;
const __VLS_114 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_115 = __VLS_asFunctionalComponent(__VLS_114, new __VLS_114({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}));
const __VLS_116 = __VLS_115({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_115));
let __VLS_119;
const __VLS_120 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_117;
var __VLS_118;
// @ts-ignore
[];
var __VLS_111;
const __VLS_122 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_123 = __VLS_asFunctionalComponent(__VLS_122, new __VLS_122({}));
const __VLS_124 = __VLS_123({}, ...__VLS_functionalComponentArgsRest(__VLS_123));
const { default: __VLS_127 } = __VLS_125.slots;
const __VLS_128 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_129 = __VLS_asFunctionalComponent(__VLS_128, new __VLS_128({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_130 = __VLS_129({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_129));
let __VLS_133;
const __VLS_134 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_135 } = __VLS_131.slots;
// @ts-ignore
[handleQuery,];
var __VLS_131;
var __VLS_132;
const __VLS_136 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_137 = __VLS_asFunctionalComponent(__VLS_136, new __VLS_136({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_138 = __VLS_137({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_137));
let __VLS_141;
const __VLS_142 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_143 } = __VLS_139.slots;
// @ts-ignore
[resetQuery,];
var __VLS_139;
var __VLS_140;
// @ts-ignore
[];
var __VLS_125;
// @ts-ignore
[];
var __VLS_55;
// @ts-ignore
[];
var __VLS_49;
// @ts-ignore
[];
var __VLS_43;
const __VLS_144 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
    shadow: "hover",
}));
const __VLS_146 = __VLS_145({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_145));
const { default: __VLS_149 } = __VLS_147.slots;
{
    const { header: __VLS_150 } = __VLS_147.slots;
    const __VLS_151 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_152 = __VLS_asFunctionalComponent(__VLS_151, new __VLS_151({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_153 = __VLS_152({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_152));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_156 } = __VLS_154.slots;
    const __VLS_157 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_158 = __VLS_asFunctionalComponent(__VLS_157, new __VLS_157({
        span: (1.5),
    }));
    const __VLS_159 = __VLS_158({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_158));
    const { default: __VLS_162 } = __VLS_160.slots;
    const __VLS_163 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_164 = __VLS_asFunctionalComponent(__VLS_163, new __VLS_163({
        ...{ 'onClick': {} },
        type: "danger",
        plain: true,
        icon: "Delete",
        disabled: (__VLS_ctx.multiple),
    }));
    const __VLS_165 = __VLS_164({
        ...{ 'onClick': {} },
        type: "danger",
        plain: true,
        icon: "Delete",
        disabled: (__VLS_ctx.multiple),
    }, ...__VLS_functionalComponentArgsRest(__VLS_164));
    let __VLS_168;
    const __VLS_169 = ({ click: {} },
        { onClick: (__VLS_ctx.handleDelete) });
    const { default: __VLS_170 } = __VLS_166.slots;
    // @ts-ignore
    [multiple, handleDelete,];
    var __VLS_166;
    var __VLS_167;
    // @ts-ignore
    [];
    var __VLS_160;
    const __VLS_171 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_172 = __VLS_asFunctionalComponent(__VLS_171, new __VLS_171({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_173 = __VLS_172({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_172));
    let __VLS_176;
    const __VLS_177 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.handleQuery) });
    // @ts-ignore
    [showSearch, handleQuery,];
    var __VLS_174;
    var __VLS_175;
    // @ts-ignore
    [];
    var __VLS_154;
    // @ts-ignore
    [];
}
const __VLS_179 = {}.ElTabs;
/** @type {[typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, ]} */ ;
// @ts-ignore
ElTabs;
// @ts-ignore
const __VLS_180 = __VLS_asFunctionalComponent(__VLS_179, new __VLS_179({
    ...{ 'onTabClick': {} },
    modelValue: (__VLS_ctx.tab),
}));
const __VLS_181 = __VLS_180({
    ...{ 'onTabClick': {} },
    modelValue: (__VLS_ctx.tab),
}, ...__VLS_functionalComponentArgsRest(__VLS_180));
let __VLS_184;
const __VLS_185 = ({ tabClick: {} },
    { onTabClick: (__VLS_ctx.changeTab) });
const { default: __VLS_186 } = __VLS_182.slots;
const __VLS_187 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_188 = __VLS_asFunctionalComponent(__VLS_187, new __VLS_187({
    name: "running",
    label: "运行中",
}));
const __VLS_189 = __VLS_188({
    name: "running",
    label: "运行中",
}, ...__VLS_functionalComponentArgsRest(__VLS_188));
// @ts-ignore
[tab, changeTab,];
const __VLS_193 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_194 = __VLS_asFunctionalComponent(__VLS_193, new __VLS_193({
    name: "finish",
    label: "已完成",
}));
const __VLS_195 = __VLS_194({
    name: "finish",
    label: "已完成",
}, ...__VLS_functionalComponentArgsRest(__VLS_194));
// @ts-ignore
[];
const __VLS_199 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_200 = __VLS_asFunctionalComponent(__VLS_199, new __VLS_199({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.processInstanceList),
}));
const __VLS_201 = __VLS_200({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.processInstanceList),
}, ...__VLS_functionalComponentArgsRest(__VLS_200));
let __VLS_204;
const __VLS_205 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_206 } = __VLS_202.slots;
const __VLS_207 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_208 = __VLS_asFunctionalComponent(__VLS_207, new __VLS_207({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_209 = __VLS_208({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_208));
// @ts-ignore
[processInstanceList, handleSelectionChange, vLoading, loading,];
const __VLS_213 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_214 = __VLS_asFunctionalComponent(__VLS_213, new __VLS_213({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}));
const __VLS_215 = __VLS_214({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_214));
// @ts-ignore
[];
const __VLS_219 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_220 = __VLS_asFunctionalComponent(__VLS_219, new __VLS_219({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}));
const __VLS_221 = __VLS_220({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_220));
// @ts-ignore
[];
const __VLS_225 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_226 = __VLS_asFunctionalComponent(__VLS_225, new __VLS_225({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}));
const __VLS_227 = __VLS_226({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}, ...__VLS_functionalComponentArgsRest(__VLS_226));
// @ts-ignore
[];
const __VLS_231 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_232 = __VLS_asFunctionalComponent(__VLS_231, new __VLS_231({
    showOverflowTooltip: (true),
    align: "center",
    width: "120",
    label: "流程定义名称",
}));
const __VLS_233 = __VLS_232({
    showOverflowTooltip: (true),
    align: "center",
    width: "120",
    label: "流程定义名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_232));
const { default: __VLS_236 } = __VLS_234.slots;
{
    const { default: __VLS_237 } = __VLS_234.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_237);
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (scope.row.flowName);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_234;
const __VLS_238 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_239 = __VLS_asFunctionalComponent(__VLS_238, new __VLS_238({
    align: "center",
    prop: "flowCode",
    width: "120",
    label: "流程定义编码",
}));
const __VLS_240 = __VLS_239({
    align: "center",
    prop: "flowCode",
    width: "120",
    label: "流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_239));
// @ts-ignore
[];
const __VLS_244 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_245 = __VLS_asFunctionalComponent(__VLS_244, new __VLS_244({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}));
const __VLS_246 = __VLS_245({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}, ...__VLS_functionalComponentArgsRest(__VLS_245));
// @ts-ignore
[];
const __VLS_250 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_251 = __VLS_asFunctionalComponent(__VLS_250, new __VLS_250({
    align: "center",
    prop: "nodeName",
    label: "任务名称",
}));
const __VLS_252 = __VLS_251({
    align: "center",
    prop: "nodeName",
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_251));
// @ts-ignore
[];
const __VLS_256 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_257 = __VLS_asFunctionalComponent(__VLS_256, new __VLS_256({
    align: "center",
    prop: "createByName",
    showOverflowTooltip: (true),
    label: "申请人",
}));
const __VLS_258 = __VLS_257({
    align: "center",
    prop: "createByName",
    showOverflowTooltip: (true),
    label: "申请人",
}, ...__VLS_functionalComponentArgsRest(__VLS_257));
// @ts-ignore
[];
const __VLS_262 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_263 = __VLS_asFunctionalComponent(__VLS_262, new __VLS_262({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}));
const __VLS_264 = __VLS_263({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}, ...__VLS_functionalComponentArgsRest(__VLS_263));
const { default: __VLS_267 } = __VLS_265.slots;
{
    const { default: __VLS_268 } = __VLS_265.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_268);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_265;
if (__VLS_ctx.tab === 'running') {
    const __VLS_269 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_270 = __VLS_asFunctionalComponent(__VLS_269, new __VLS_269({
        align: "center",
        prop: "isSuspended",
        label: "状态",
        minWidth: "70",
    }));
    const __VLS_271 = __VLS_270({
        align: "center",
        prop: "isSuspended",
        label: "状态",
        minWidth: "70",
    }, ...__VLS_functionalComponentArgsRest(__VLS_270));
    const { default: __VLS_274 } = __VLS_272.slots;
    {
        const { default: __VLS_275 } = __VLS_272.slots;
        const [scope] = __VLS_getSlotParameters(__VLS_275);
        if (!scope.row.isSuspended) {
            const __VLS_276 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_277 = __VLS_asFunctionalComponent(__VLS_276, new __VLS_276({
                type: "success",
            }));
            const __VLS_278 = __VLS_277({
                type: "success",
            }, ...__VLS_functionalComponentArgsRest(__VLS_277));
            const { default: __VLS_281 } = __VLS_279.slots;
            // @ts-ignore
            [tab,];
            var __VLS_279;
        }
        else {
            const __VLS_282 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_283 = __VLS_asFunctionalComponent(__VLS_282, new __VLS_282({
                type: "danger",
            }));
            const __VLS_284 = __VLS_283({
                type: "danger",
            }, ...__VLS_functionalComponentArgsRest(__VLS_283));
            const { default: __VLS_287 } = __VLS_285.slots;
            // @ts-ignore
            [];
            var __VLS_285;
        }
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_272;
}
const __VLS_288 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_289 = __VLS_asFunctionalComponent(__VLS_288, new __VLS_288({
    align: "center",
    label: "流程状态",
    minWidth: "80",
}));
const __VLS_290 = __VLS_289({
    align: "center",
    label: "流程状态",
    minWidth: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_289));
const { default: __VLS_293 } = __VLS_291.slots;
{
    const { default: __VLS_294 } = __VLS_291.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_294);
    const __VLS_295 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_296 = __VLS_asFunctionalComponent(__VLS_295, new __VLS_295({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }));
    const __VLS_297 = __VLS_296({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_296));
    // @ts-ignore
    [wf_business_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_291;
const __VLS_301 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_302 = __VLS_asFunctionalComponent(__VLS_301, new __VLS_301({
    align: "center",
    prop: "createTime",
    label: "启动时间",
    width: "160",
}));
const __VLS_303 = __VLS_302({
    align: "center",
    prop: "createTime",
    label: "启动时间",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_302));
// @ts-ignore
[];
if (__VLS_ctx.tab === 'finish') {
    const __VLS_307 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_308 = __VLS_asFunctionalComponent(__VLS_307, new __VLS_307({
        align: "center",
        prop: "updateTime",
        label: "结束时间",
        width: "160",
    }));
    const __VLS_309 = __VLS_308({
        align: "center",
        prop: "updateTime",
        label: "结束时间",
        width: "160",
    }, ...__VLS_functionalComponentArgsRest(__VLS_308));
    // @ts-ignore
    [tab,];
}
const __VLS_313 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_314 = __VLS_asFunctionalComponent(__VLS_313, new __VLS_313({
    label: "操作",
    align: "center",
    width: (165),
    fixed: "right",
}));
const __VLS_315 = __VLS_314({
    label: "操作",
    align: "center",
    width: (165),
    fixed: "right",
}, ...__VLS_functionalComponentArgsRest(__VLS_314));
const { default: __VLS_318 } = __VLS_316.slots;
{
    const { default: __VLS_319 } = __VLS_316.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_319);
    if (__VLS_ctx.tab === 'running') {
        const __VLS_320 = {}.ElRow;
        /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
        // @ts-ignore
        ElRow;
        // @ts-ignore
        const __VLS_321 = __VLS_asFunctionalComponent(__VLS_320, new __VLS_320({
            gutter: (10),
            ...{ class: "mb8" },
        }));
        const __VLS_322 = __VLS_321({
            gutter: (10),
            ...{ class: "mb8" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_321));
        /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
        const { default: __VLS_325 } = __VLS_323.slots;
        const __VLS_326 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_327 = __VLS_asFunctionalComponent(__VLS_326, new __VLS_326({
            span: (1.5),
        }));
        const __VLS_328 = __VLS_327({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_327));
        const { default: __VLS_331 } = __VLS_329.slots;
        const __VLS_332 = {}.ElPopover;
        /** @type {[typeof ___VLS_components.ElPopover, typeof ___VLS_components.elPopover, typeof ___VLS_components.ElPopover, typeof ___VLS_components.elPopover, ]} */ ;
        // @ts-ignore
        ElPopover;
        // @ts-ignore
        const __VLS_333 = __VLS_asFunctionalComponent(__VLS_332, new __VLS_332({
            ref: (`popoverRef${scope.$index}`),
            trigger: "click",
            placement: "left",
            width: (300),
        }));
        const __VLS_334 = __VLS_333({
            ref: (`popoverRef${scope.$index}`),
            trigger: "click",
            placement: "left",
            width: (300),
        }, ...__VLS_functionalComponentArgsRest(__VLS_333));
        const { default: __VLS_337 } = __VLS_335.slots;
        const __VLS_338 = {}.ElInput;
        /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
        // @ts-ignore
        ElInput;
        // @ts-ignore
        const __VLS_339 = __VLS_asFunctionalComponent(__VLS_338, new __VLS_338({
            modelValue: (__VLS_ctx.deleteReason),
            resize: "none",
            rows: (3),
            type: "textarea",
            placeholder: "请输入作废原因",
        }));
        const __VLS_340 = __VLS_339({
            modelValue: (__VLS_ctx.deleteReason),
            resize: "none",
            rows: (3),
            type: "textarea",
            placeholder: "请输入作废原因",
        }, ...__VLS_functionalComponentArgsRest(__VLS_339));
        // @ts-ignore
        [tab, deleteReason,];
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ style: {} },
        });
        const __VLS_344 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_345 = __VLS_asFunctionalComponent(__VLS_344, new __VLS_344({
            ...{ 'onClick': {} },
            size: "small",
            text: true,
        }));
        const __VLS_346 = __VLS_345({
            ...{ 'onClick': {} },
            size: "small",
            text: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_345));
        let __VLS_349;
        const __VLS_350 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'running'))
                        return;
                    __VLS_ctx.cancelPopover(scope.$index);
                    // @ts-ignore
                    [cancelPopover,];
                } });
        const { default: __VLS_351 } = __VLS_347.slots;
        // @ts-ignore
        [];
        var __VLS_347;
        var __VLS_348;
        const __VLS_352 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_353 = __VLS_asFunctionalComponent(__VLS_352, new __VLS_352({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }));
        const __VLS_354 = __VLS_353({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_353));
        let __VLS_357;
        const __VLS_358 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'running'))
                        return;
                    __VLS_ctx.handleInvalid(scope.row);
                    // @ts-ignore
                    [handleInvalid,];
                } });
        const { default: __VLS_359 } = __VLS_355.slots;
        // @ts-ignore
        [];
        var __VLS_355;
        var __VLS_356;
        {
            const { reference: __VLS_360 } = __VLS_335.slots;
            const __VLS_361 = {}.ElButton;
            /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
            // @ts-ignore
            ElButton;
            // @ts-ignore
            const __VLS_362 = __VLS_asFunctionalComponent(__VLS_361, new __VLS_361({
                type: "danger",
                size: "small",
                icon: "CircleClose",
            }));
            const __VLS_363 = __VLS_362({
                type: "danger",
                size: "small",
                icon: "CircleClose",
            }, ...__VLS_functionalComponentArgsRest(__VLS_362));
            const { default: __VLS_366 } = __VLS_364.slots;
            // @ts-ignore
            [];
            var __VLS_364;
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_335;
        // @ts-ignore
        [];
        var __VLS_329;
        const __VLS_367 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_368 = __VLS_asFunctionalComponent(__VLS_367, new __VLS_367({
            span: (1.5),
        }));
        const __VLS_369 = __VLS_368({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_368));
        const { default: __VLS_372 } = __VLS_370.slots;
        const __VLS_373 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_374 = __VLS_asFunctionalComponent(__VLS_373, new __VLS_373({
            ...{ 'onClick': {} },
            type: "danger",
            size: "small",
            icon: "Delete",
        }));
        const __VLS_375 = __VLS_374({
            ...{ 'onClick': {} },
            type: "danger",
            size: "small",
            icon: "Delete",
        }, ...__VLS_functionalComponentArgsRest(__VLS_374));
        let __VLS_378;
        const __VLS_379 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'running'))
                        return;
                    __VLS_ctx.handleDelete(scope.row);
                    // @ts-ignore
                    [handleDelete,];
                } });
        const { default: __VLS_380 } = __VLS_376.slots;
        // @ts-ignore
        [];
        var __VLS_376;
        var __VLS_377;
        // @ts-ignore
        [];
        var __VLS_370;
        // @ts-ignore
        [];
        var __VLS_323;
    }
    const __VLS_381 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_382 = __VLS_asFunctionalComponent(__VLS_381, new __VLS_381({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_383 = __VLS_382({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_382));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_386 } = __VLS_384.slots;
    const __VLS_387 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_388 = __VLS_asFunctionalComponent(__VLS_387, new __VLS_387({
        span: (1.5),
    }));
    const __VLS_389 = __VLS_388({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_388));
    const { default: __VLS_392 } = __VLS_390.slots;
    const __VLS_393 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_394 = __VLS_asFunctionalComponent(__VLS_393, new __VLS_393({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }));
    const __VLS_395 = __VLS_394({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }, ...__VLS_functionalComponentArgsRest(__VLS_394));
    let __VLS_398;
    const __VLS_399 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleView(scope.row);
                // @ts-ignore
                [handleView,];
            } });
    const { default: __VLS_400 } = __VLS_396.slots;
    // @ts-ignore
    [];
    var __VLS_396;
    var __VLS_397;
    // @ts-ignore
    [];
    var __VLS_390;
    const __VLS_401 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_402 = __VLS_asFunctionalComponent(__VLS_401, new __VLS_401({
        span: (1.5),
    }));
    const __VLS_403 = __VLS_402({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_402));
    const { default: __VLS_406 } = __VLS_404.slots;
    const __VLS_407 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_408 = __VLS_asFunctionalComponent(__VLS_407, new __VLS_407({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "Document",
    }));
    const __VLS_409 = __VLS_408({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "Document",
    }, ...__VLS_functionalComponentArgsRest(__VLS_408));
    let __VLS_412;
    const __VLS_413 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleInstanceVariable(scope.row);
                // @ts-ignore
                [handleInstanceVariable,];
            } });
    const { default: __VLS_414 } = __VLS_410.slots;
    // @ts-ignore
    [];
    var __VLS_410;
    var __VLS_411;
    // @ts-ignore
    [];
    var __VLS_404;
    // @ts-ignore
    [];
    var __VLS_384;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_316;
// @ts-ignore
[];
var __VLS_202;
var __VLS_203;
const __VLS_415 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_416 = __VLS_asFunctionalComponent(__VLS_415, new __VLS_415({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_417 = __VLS_416({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_416));
let __VLS_420;
const __VLS_421 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.handleQuery) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, handleQuery, total, total,];
var __VLS_418;
var __VLS_419;
// @ts-ignore
[];
var __VLS_182;
var __VLS_183;
// @ts-ignore
[];
var __VLS_147;
// @ts-ignore
[];
var __VLS_37;
// @ts-ignore
[];
var __VLS_3;
if (__VLS_ctx.processDefinitionDialog.visible) {
    const __VLS_423 = {}.ElDialog;
    /** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
    // @ts-ignore
    ElDialog;
    // @ts-ignore
    const __VLS_424 = __VLS_asFunctionalComponent(__VLS_423, new __VLS_423({
        modelValue: (__VLS_ctx.processDefinitionDialog.visible),
        title: (__VLS_ctx.processDefinitionDialog.title),
        width: "70%",
    }));
    const __VLS_425 = __VLS_424({
        modelValue: (__VLS_ctx.processDefinitionDialog.visible),
        title: (__VLS_ctx.processDefinitionDialog.title),
        width: "70%",
    }, ...__VLS_functionalComponentArgsRest(__VLS_424));
    const { default: __VLS_428 } = __VLS_426.slots;
    const __VLS_429 = {}.ElTable;
    /** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
    // @ts-ignore
    ElTable;
    // @ts-ignore
    const __VLS_430 = __VLS_asFunctionalComponent(__VLS_429, new __VLS_429({
        data: (__VLS_ctx.processDefinitionHistoryList),
    }));
    const __VLS_431 = __VLS_430({
        data: (__VLS_ctx.processDefinitionHistoryList),
    }, ...__VLS_functionalComponentArgsRest(__VLS_430));
    __VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
    const { default: __VLS_434 } = __VLS_432.slots;
    const __VLS_435 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_436 = __VLS_asFunctionalComponent(__VLS_435, new __VLS_435({
        fixed: true,
        align: "center",
        type: "index",
        label: "序号",
        width: "60",
    }));
    const __VLS_437 = __VLS_436({
        fixed: true,
        align: "center",
        type: "index",
        label: "序号",
        width: "60",
    }, ...__VLS_functionalComponentArgsRest(__VLS_436));
    // @ts-ignore
    [vLoading, loading, processDefinitionDialog, processDefinitionDialog, processDefinitionDialog, processDefinitionHistoryList,];
    const __VLS_441 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_442 = __VLS_asFunctionalComponent(__VLS_441, new __VLS_441({
        fixed: true,
        align: "center",
        prop: "name",
        label: "流程定义名称",
    }));
    const __VLS_443 = __VLS_442({
        fixed: true,
        align: "center",
        prop: "name",
        label: "流程定义名称",
    }, ...__VLS_functionalComponentArgsRest(__VLS_442));
    // @ts-ignore
    [];
    const __VLS_447 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_448 = __VLS_asFunctionalComponent(__VLS_447, new __VLS_447({
        fixed: true,
        align: "center",
        prop: "nodeName",
        label: "任务名称",
    }));
    const __VLS_449 = __VLS_448({
        fixed: true,
        align: "center",
        prop: "nodeName",
        label: "任务名称",
    }, ...__VLS_functionalComponentArgsRest(__VLS_448));
    // @ts-ignore
    [];
    const __VLS_453 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_454 = __VLS_asFunctionalComponent(__VLS_453, new __VLS_453({
        align: "center",
        prop: "key",
        label: "标识Key",
    }));
    const __VLS_455 = __VLS_454({
        align: "center",
        prop: "key",
        label: "标识Key",
    }, ...__VLS_functionalComponentArgsRest(__VLS_454));
    // @ts-ignore
    [];
    const __VLS_459 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_460 = __VLS_asFunctionalComponent(__VLS_459, new __VLS_459({
        align: "center",
        prop: "version",
        label: "版本号",
        width: "90",
    }));
    const __VLS_461 = __VLS_460({
        align: "center",
        prop: "version",
        label: "版本号",
        width: "90",
    }, ...__VLS_functionalComponentArgsRest(__VLS_460));
    const { default: __VLS_464 } = __VLS_462.slots;
    {
        const { default: __VLS_465 } = __VLS_462.slots;
        const [scope] = __VLS_getSlotParameters(__VLS_465);
        (scope.row.version);
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_462;
    const __VLS_466 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_467 = __VLS_asFunctionalComponent(__VLS_466, new __VLS_466({
        align: "center",
        prop: "suspensionState",
        label: "状态",
        minWidth: "70",
    }));
    const __VLS_468 = __VLS_467({
        align: "center",
        prop: "suspensionState",
        label: "状态",
        minWidth: "70",
    }, ...__VLS_functionalComponentArgsRest(__VLS_467));
    const { default: __VLS_471 } = __VLS_469.slots;
    {
        const { default: __VLS_472 } = __VLS_469.slots;
        const [scope] = __VLS_getSlotParameters(__VLS_472);
        if (scope.row.suspensionState == 1) {
            const __VLS_473 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_474 = __VLS_asFunctionalComponent(__VLS_473, new __VLS_473({
                type: "success",
            }));
            const __VLS_475 = __VLS_474({
                type: "success",
            }, ...__VLS_functionalComponentArgsRest(__VLS_474));
            const { default: __VLS_478 } = __VLS_476.slots;
            // @ts-ignore
            [];
            var __VLS_476;
        }
        else {
            const __VLS_479 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_480 = __VLS_asFunctionalComponent(__VLS_479, new __VLS_479({
                type: "danger",
            }));
            const __VLS_481 = __VLS_480({
                type: "danger",
            }, ...__VLS_functionalComponentArgsRest(__VLS_480));
            const { default: __VLS_484 } = __VLS_482.slots;
            // @ts-ignore
            [];
            var __VLS_482;
        }
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_469;
    const __VLS_485 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_486 = __VLS_asFunctionalComponent(__VLS_485, new __VLS_485({
        align: "center",
        prop: "deploymentTime",
        label: "部署时间",
        showOverflowTooltip: (true),
    }));
    const __VLS_487 = __VLS_486({
        align: "center",
        prop: "deploymentTime",
        label: "部署时间",
        showOverflowTooltip: (true),
    }, ...__VLS_functionalComponentArgsRest(__VLS_486));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_432;
    // @ts-ignore
    [];
    var __VLS_426;
}
if (__VLS_ctx.variableVisible) {
    const __VLS_491 = {}.ElDialog;
    /** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
    // @ts-ignore
    ElDialog;
    // @ts-ignore
    const __VLS_492 = __VLS_asFunctionalComponent(__VLS_491, new __VLS_491({
        modelValue: (__VLS_ctx.variableVisible),
        draggable: true,
        title: "流程变量",
        width: "60%",
        closeOnClickModal: (false),
    }));
    const __VLS_493 = __VLS_492({
        modelValue: (__VLS_ctx.variableVisible),
        draggable: true,
        title: "流程变量",
        width: "60%",
        closeOnClickModal: (false),
    }, ...__VLS_functionalComponentArgsRest(__VLS_492));
    const { default: __VLS_496 } = __VLS_494.slots;
    const __VLS_497 = {}.ElCard;
    /** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
    // @ts-ignore
    ElCard;
    // @ts-ignore
    const __VLS_498 = __VLS_asFunctionalComponent(__VLS_497, new __VLS_497({}));
    const __VLS_499 = __VLS_498({}, ...__VLS_functionalComponentArgsRest(__VLS_498));
    __VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.variableLoading) }, null, null);
    const { default: __VLS_502 } = __VLS_500.slots;
    {
        const { header: __VLS_503 } = __VLS_500.slots;
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "clearfix" },
        });
        /** @type {__VLS_StyleScopedClasses['clearfix']} */ ;
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        const __VLS_504 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_505 = __VLS_asFunctionalComponent(__VLS_504, new __VLS_504({}));
        const __VLS_506 = __VLS_505({}, ...__VLS_functionalComponentArgsRest(__VLS_505));
        const { default: __VLS_509 } = __VLS_507.slots;
        (__VLS_ctx.processDefinitionName);
        // @ts-ignore
        [vLoading, variableVisible, variableVisible, variableLoading, processDefinitionName,];
        var __VLS_507;
        // @ts-ignore
        [];
    }
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "max-h-500px overflow-y-auto" },
    });
    /** @type {__VLS_StyleScopedClasses['max-h-500px']} */ ;
    /** @type {__VLS_StyleScopedClasses['overflow-y-auto']} */ ;
    const __VLS_510 = {}.VueJsonPretty;
    /** @type {[typeof ___VLS_components.VueJsonPretty, ]} */ ;
    // @ts-ignore
    VueJsonPretty;
    // @ts-ignore
    const __VLS_511 = __VLS_asFunctionalComponent(__VLS_510, new __VLS_510({
        data: (__VLS_ctx.formatToJsonObject(__VLS_ctx.variables)),
    }));
    const __VLS_512 = __VLS_511({
        data: (__VLS_ctx.formatToJsonObject(__VLS_ctx.variables)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_511));
    // @ts-ignore
    [formatToJsonObject, variables,];
    // @ts-ignore
    [];
    var __VLS_500;
    const __VLS_516 = {}.ElCard;
    /** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
    // @ts-ignore
    ElCard;
    // @ts-ignore
    const __VLS_517 = __VLS_asFunctionalComponent(__VLS_516, new __VLS_516({}));
    const __VLS_518 = __VLS_517({}, ...__VLS_functionalComponentArgsRest(__VLS_517));
    __VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.variableLoading) }, null, null);
    const { default: __VLS_521 } = __VLS_519.slots;
    const __VLS_522 = {}.ElForm;
    /** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
    // @ts-ignore
    ElForm;
    // @ts-ignore
    const __VLS_523 = __VLS_asFunctionalComponent(__VLS_522, new __VLS_522({
        ref: "ruleFormRef",
        model: (__VLS_ctx.form),
        inline: (true),
        rules: (__VLS_ctx.rules),
        labelWidth: "120px",
    }));
    const __VLS_524 = __VLS_523({
        ref: "ruleFormRef",
        model: (__VLS_ctx.form),
        inline: (true),
        rules: (__VLS_ctx.rules),
        labelWidth: "120px",
    }, ...__VLS_functionalComponentArgsRest(__VLS_523));
    var __VLS_527 = {};
    const { default: __VLS_529 } = __VLS_525.slots;
    const __VLS_530 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_531 = __VLS_asFunctionalComponent(__VLS_530, new __VLS_530({
        label: "变量KEY",
        prop: "key",
    }));
    const __VLS_532 = __VLS_531({
        label: "变量KEY",
        prop: "key",
    }, ...__VLS_functionalComponentArgsRest(__VLS_531));
    const { default: __VLS_535 } = __VLS_533.slots;
    const __VLS_536 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_537 = __VLS_asFunctionalComponent(__VLS_536, new __VLS_536({
        modelValue: (__VLS_ctx.form.key),
        placeholder: "请输入变量KEY",
    }));
    const __VLS_538 = __VLS_537({
        modelValue: (__VLS_ctx.form.key),
        placeholder: "请输入变量KEY",
    }, ...__VLS_functionalComponentArgsRest(__VLS_537));
    // @ts-ignore
    [vLoading, variableLoading, form, form, rules,];
    // @ts-ignore
    [];
    var __VLS_533;
    const __VLS_542 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_543 = __VLS_asFunctionalComponent(__VLS_542, new __VLS_542({
        label: "变量值",
        prop: "value",
    }));
    const __VLS_544 = __VLS_543({
        label: "变量值",
        prop: "value",
    }, ...__VLS_functionalComponentArgsRest(__VLS_543));
    const { default: __VLS_547 } = __VLS_545.slots;
    const __VLS_548 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_549 = __VLS_asFunctionalComponent(__VLS_548, new __VLS_548({
        modelValue: (__VLS_ctx.form.value),
        placeholder: "请输入变量值",
    }));
    const __VLS_550 = __VLS_549({
        modelValue: (__VLS_ctx.form.value),
        placeholder: "请输入变量值",
    }, ...__VLS_functionalComponentArgsRest(__VLS_549));
    // @ts-ignore
    [form,];
    // @ts-ignore
    [];
    var __VLS_545;
    const __VLS_554 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_555 = __VLS_asFunctionalComponent(__VLS_554, new __VLS_554({}));
    const __VLS_556 = __VLS_555({}, ...__VLS_functionalComponentArgsRest(__VLS_555));
    const { default: __VLS_559 } = __VLS_557.slots;
    const __VLS_560 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_561 = __VLS_asFunctionalComponent(__VLS_560, new __VLS_560({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_562 = __VLS_561({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_561));
    let __VLS_565;
    const __VLS_566 = ({ click: {} },
        { onClick: (...[$event]) => {
                if (!(__VLS_ctx.variableVisible))
                    return;
                __VLS_ctx.handleVariable(__VLS_ctx.ruleFormRef);
                // @ts-ignore
                [handleVariable, ruleFormRef,];
            } });
    const { default: __VLS_567 } = __VLS_563.slots;
    // @ts-ignore
    [];
    var __VLS_563;
    var __VLS_564;
    // @ts-ignore
    [];
    var __VLS_557;
    // @ts-ignore
    [];
    var __VLS_525;
    // @ts-ignore
    [];
    var __VLS_519;
    // @ts-ignore
    [];
    var __VLS_494;
}
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_568 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectRef",
    multiple: (true),
    data: (__VLS_ctx.selectUserIds),
}));
const __VLS_569 = __VLS_568({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectRef",
    multiple: (true),
    data: (__VLS_ctx.selectUserIds),
}, ...__VLS_functionalComponentArgsRest(__VLS_568));
let __VLS_572;
const __VLS_573 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.userSelectCallBack) });
var __VLS_574 = {};
// @ts-ignore
[selectUserIds, userSelectCallBack,];
var __VLS_570;
var __VLS_571;
// @ts-ignore
var __VLS_32 = __VLS_31, __VLS_58 = __VLS_57, __VLS_528 = __VLS_527, __VLS_575 = __VLS_574;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
