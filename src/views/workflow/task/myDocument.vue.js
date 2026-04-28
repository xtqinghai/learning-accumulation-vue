import { pageByCurrent, deleteByInstanceIds, cancelProcessApply } from '@/api/workflow/instance';
import { categoryTree } from '@/api/workflow/category';
import workflowCommon from '@/api/workflow/workflowCommon';
const { proxy } = getCurrentInstance();
const { wf_business_status } = toRefs(proxy?.useDict('wf_business_status'));
const queryFormRef = ref();
const categoryTreeRef = ref();
// 遮罩层
const loading = ref(true);
// 选中数组
const businessIds = ref([]);
const instanceIds = ref([]);
// 非单个禁用
const single = ref(true);
// 非多个禁用
const multiple = ref(true);
// 显示搜索条件
const showSearch = ref(true);
// 总条数
const total = ref(0);
// 模型定义表格数据
const processInstanceList = ref([]);
const categoryOptions = ref([]);
const categoryName = ref('');
const tab = ref('running');
// 查询参数
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    flowCode: undefined,
    category: undefined
});
onMounted(() => {
    getList();
    getTreeselect();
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
    getList();
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    queryParams.value.category = '';
    queryParams.value.pageNum = 1;
    queryParams.value.pageSize = 10;
    handleQuery();
};
// 多选框选中数据
const handleSelectionChange = (selection) => {
    businessIds.value = selection.map((item) => item.businessId);
    instanceIds.value = selection.map((item) => item.id);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
};
//分页
const getList = () => {
    loading.value = true;
    pageByCurrent(queryParams.value).then((resp) => {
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
        getList();
    }
    proxy?.$modal.msgSuccess('删除成功');
};
/** 撤销按钮操作 */
const handleCancelProcessApply = async (businessId) => {
    await proxy?.$modal.confirm('是否确认撤销当前单据？');
    loading.value = true;
    if ('running' === tab.value) {
        const data = {
            businessId: businessId,
            message: '申请人撤销流程！'
        };
        await cancelProcessApply(data).finally(() => (loading.value = false));
        getList();
    }
    proxy?.$modal.msgSuccess('撤销成功');
};
//办理
const handleOpen = async (row, type) => {
    const routerJumpVo = reactive({
        businessId: row.businessId,
        taskId: row.id,
        type: type,
        formCustom: row.formCustom,
        formPath: row.formPath
    });
    workflowCommon.routerJump(routerJumpVo, proxy);
};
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
    labelWidth: "120px",
}));
const __VLS_54 = __VLS_53({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
    labelWidth: "120px",
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
var __VLS_57 = {};
const { default: __VLS_59 } = __VLS_55.slots;
const __VLS_60 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    label: "流程定义编码",
    prop: "flowCode",
}));
const __VLS_62 = __VLS_61({
    label: "流程定义编码",
    prop: "flowCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
const __VLS_66 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}));
const __VLS_68 = __VLS_67({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
let __VLS_71;
const __VLS_72 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[proxy, proxy, showSearch, showSearch, queryParams, queryParams, handleQuery,];
var __VLS_69;
var __VLS_70;
// @ts-ignore
[];
var __VLS_63;
const __VLS_74 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({}));
const __VLS_76 = __VLS_75({}, ...__VLS_functionalComponentArgsRest(__VLS_75));
const { default: __VLS_79 } = __VLS_77.slots;
const __VLS_80 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_82 = __VLS_81({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
let __VLS_85;
const __VLS_86 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_87 } = __VLS_83.slots;
// @ts-ignore
[handleQuery,];
var __VLS_83;
var __VLS_84;
const __VLS_88 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_90 = __VLS_89({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
let __VLS_93;
const __VLS_94 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_95 } = __VLS_91.slots;
// @ts-ignore
[resetQuery,];
var __VLS_91;
var __VLS_92;
// @ts-ignore
[];
var __VLS_77;
// @ts-ignore
[];
var __VLS_55;
// @ts-ignore
[];
var __VLS_49;
// @ts-ignore
[];
var __VLS_43;
const __VLS_96 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    shadow: "hover",
}));
const __VLS_98 = __VLS_97({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
const { default: __VLS_101 } = __VLS_99.slots;
{
    const { header: __VLS_102 } = __VLS_99.slots;
    const __VLS_103 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_105 = __VLS_104({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_104));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_108 } = __VLS_106.slots;
    const __VLS_109 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_110 = __VLS_asFunctionalComponent(__VLS_109, new __VLS_109({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_111 = __VLS_110({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_110));
    let __VLS_114;
    const __VLS_115 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.handleQuery) });
    // @ts-ignore
    [showSearch, handleQuery,];
    var __VLS_112;
    var __VLS_113;
    // @ts-ignore
    [];
    var __VLS_106;
    // @ts-ignore
    [];
}
const __VLS_117 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.processInstanceList),
}));
const __VLS_119 = __VLS_118({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.processInstanceList),
}, ...__VLS_functionalComponentArgsRest(__VLS_118));
let __VLS_122;
const __VLS_123 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_124 } = __VLS_120.slots;
const __VLS_125 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_127 = __VLS_126({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_126));
// @ts-ignore
[processInstanceList, handleSelectionChange, vLoading, loading,];
const __VLS_131 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}));
const __VLS_133 = __VLS_132({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
// @ts-ignore
[];
if (false) {
    const __VLS_137 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_138 = __VLS_asFunctionalComponent(__VLS_137, new __VLS_137({
        align: "center",
        prop: "id",
        label: "id",
    }));
    const __VLS_139 = __VLS_138({
        align: "center",
        prop: "id",
        label: "id",
    }, ...__VLS_functionalComponentArgsRest(__VLS_138));
    // @ts-ignore
    [];
}
const __VLS_143 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_144 = __VLS_asFunctionalComponent(__VLS_143, new __VLS_143({
    showOverflowTooltip: (true),
    prop: "flowName",
    align: "center",
    label: "流程定义名称",
}));
const __VLS_145 = __VLS_144({
    showOverflowTooltip: (true),
    prop: "flowName",
    align: "center",
    label: "流程定义名称",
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
    prop: "flowCode",
    label: "流程定义编码",
}));
const __VLS_151 = __VLS_150({
    align: "center",
    prop: "flowCode",
    label: "流程定义编码",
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
    prop: "categoryName",
    label: "流程分类",
}));
const __VLS_157 = __VLS_156({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}, ...__VLS_functionalComponentArgsRest(__VLS_156));
// @ts-ignore
[];
const __VLS_161 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_162 = __VLS_asFunctionalComponent(__VLS_161, new __VLS_161({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}));
const __VLS_163 = __VLS_162({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}, ...__VLS_functionalComponentArgsRest(__VLS_162));
const { default: __VLS_166 } = __VLS_164.slots;
{
    const { default: __VLS_167 } = __VLS_164.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_167);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_164;
if (__VLS_ctx.tab === 'running') {
    const __VLS_168 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
        align: "center",
        prop: "isSuspended",
        label: "状态",
        minWidth: "70",
    }));
    const __VLS_170 = __VLS_169({
        align: "center",
        prop: "isSuspended",
        label: "状态",
        minWidth: "70",
    }, ...__VLS_functionalComponentArgsRest(__VLS_169));
    const { default: __VLS_173 } = __VLS_171.slots;
    {
        const { default: __VLS_174 } = __VLS_171.slots;
        const [scope] = __VLS_getSlotParameters(__VLS_174);
        if (!scope.row.isSuspended) {
            const __VLS_175 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
                type: "success",
            }));
            const __VLS_177 = __VLS_176({
                type: "success",
            }, ...__VLS_functionalComponentArgsRest(__VLS_176));
            const { default: __VLS_180 } = __VLS_178.slots;
            // @ts-ignore
            [tab,];
            var __VLS_178;
        }
        else {
            const __VLS_181 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_182 = __VLS_asFunctionalComponent(__VLS_181, new __VLS_181({
                type: "danger",
            }));
            const __VLS_183 = __VLS_182({
                type: "danger",
            }, ...__VLS_functionalComponentArgsRest(__VLS_182));
            const { default: __VLS_186 } = __VLS_184.slots;
            // @ts-ignore
            [];
            var __VLS_184;
        }
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_171;
}
const __VLS_187 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_188 = __VLS_asFunctionalComponent(__VLS_187, new __VLS_187({
    align: "center",
    label: "流程状态",
    minWidth: "70",
}));
const __VLS_189 = __VLS_188({
    align: "center",
    label: "流程状态",
    minWidth: "70",
}, ...__VLS_functionalComponentArgsRest(__VLS_188));
const { default: __VLS_192 } = __VLS_190.slots;
{
    const { default: __VLS_193 } = __VLS_190.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_193);
    const __VLS_194 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }));
    const __VLS_196 = __VLS_195({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_195));
    // @ts-ignore
    [wf_business_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_190;
const __VLS_200 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
    align: "center",
    prop: "createTime",
    label: "启动时间",
    width: "160",
}));
const __VLS_202 = __VLS_201({
    align: "center",
    prop: "createTime",
    label: "启动时间",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_201));
// @ts-ignore
[];
const __VLS_206 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_207 = __VLS_asFunctionalComponent(__VLS_206, new __VLS_206({
    label: "操作",
    align: "center",
    width: "162",
}));
const __VLS_208 = __VLS_207({
    label: "操作",
    align: "center",
    width: "162",
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
const { default: __VLS_211 } = __VLS_209.slots;
{
    const { default: __VLS_212 } = __VLS_209.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_212);
    const __VLS_213 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_214 = __VLS_asFunctionalComponent(__VLS_213, new __VLS_213({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_215 = __VLS_214({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_214));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_218 } = __VLS_216.slots;
    if (scope.row.flowStatus === 'draft' || scope.row.flowStatus === 'cancel' || scope.row.flowStatus === 'back') {
        const __VLS_219 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_220 = __VLS_asFunctionalComponent(__VLS_219, new __VLS_219({
            span: (1.5),
        }));
        const __VLS_221 = __VLS_220({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_220));
        const { default: __VLS_224 } = __VLS_222.slots;
        const __VLS_225 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_226 = __VLS_asFunctionalComponent(__VLS_225, new __VLS_225({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Edit",
        }));
        const __VLS_227 = __VLS_226({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Edit",
        }, ...__VLS_functionalComponentArgsRest(__VLS_226));
        let __VLS_230;
        const __VLS_231 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.flowStatus === 'draft' || scope.row.flowStatus === 'cancel' || scope.row.flowStatus === 'back'))
                        return;
                    __VLS_ctx.handleOpen(scope.row, 'update');
                    // @ts-ignore
                    [handleOpen,];
                } });
        const { default: __VLS_232 } = __VLS_228.slots;
        // @ts-ignore
        [];
        var __VLS_228;
        var __VLS_229;
        // @ts-ignore
        [];
        var __VLS_222;
    }
    if (scope.row.flowStatus === 'draft' || scope.row.flowStatus === 'cancel' || scope.row.flowStatus === 'back') {
        const __VLS_233 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_234 = __VLS_asFunctionalComponent(__VLS_233, new __VLS_233({
            span: (1.5),
        }));
        const __VLS_235 = __VLS_234({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_234));
        const { default: __VLS_238 } = __VLS_236.slots;
        const __VLS_239 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_240 = __VLS_asFunctionalComponent(__VLS_239, new __VLS_239({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Delete",
        }));
        const __VLS_241 = __VLS_240({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Delete",
        }, ...__VLS_functionalComponentArgsRest(__VLS_240));
        let __VLS_244;
        const __VLS_245 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.flowStatus === 'draft' || scope.row.flowStatus === 'cancel' || scope.row.flowStatus === 'back'))
                        return;
                    __VLS_ctx.handleDelete(scope.row);
                    // @ts-ignore
                    [handleDelete,];
                } });
        const { default: __VLS_246 } = __VLS_242.slots;
        // @ts-ignore
        [];
        var __VLS_242;
        var __VLS_243;
        // @ts-ignore
        [];
        var __VLS_236;
    }
    // @ts-ignore
    [];
    var __VLS_216;
    const __VLS_247 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_248 = __VLS_asFunctionalComponent(__VLS_247, new __VLS_247({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_249 = __VLS_248({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_248));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_252 } = __VLS_250.slots;
    const __VLS_253 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_254 = __VLS_asFunctionalComponent(__VLS_253, new __VLS_253({
        span: (1.5),
    }));
    const __VLS_255 = __VLS_254({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_254));
    const { default: __VLS_258 } = __VLS_256.slots;
    const __VLS_259 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_260 = __VLS_asFunctionalComponent(__VLS_259, new __VLS_259({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }));
    const __VLS_261 = __VLS_260({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        icon: "View",
    }, ...__VLS_functionalComponentArgsRest(__VLS_260));
    let __VLS_264;
    const __VLS_265 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleOpen(scope.row, 'view');
                // @ts-ignore
                [handleOpen,];
            } });
    const { default: __VLS_266 } = __VLS_262.slots;
    // @ts-ignore
    [];
    var __VLS_262;
    var __VLS_263;
    // @ts-ignore
    [];
    var __VLS_256;
    if (scope.row.flowStatus === 'waiting') {
        const __VLS_267 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_268 = __VLS_asFunctionalComponent(__VLS_267, new __VLS_267({
            span: (1.5),
        }));
        const __VLS_269 = __VLS_268({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_268));
        const { default: __VLS_272 } = __VLS_270.slots;
        const __VLS_273 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_274 = __VLS_asFunctionalComponent(__VLS_273, new __VLS_273({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Notification",
        }));
        const __VLS_275 = __VLS_274({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Notification",
        }, ...__VLS_functionalComponentArgsRest(__VLS_274));
        let __VLS_278;
        const __VLS_279 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.flowStatus === 'waiting'))
                        return;
                    __VLS_ctx.handleCancelProcessApply(scope.row.businessId);
                    // @ts-ignore
                    [handleCancelProcessApply,];
                } });
        const { default: __VLS_280 } = __VLS_276.slots;
        // @ts-ignore
        [];
        var __VLS_276;
        var __VLS_277;
        // @ts-ignore
        [];
        var __VLS_270;
    }
    // @ts-ignore
    [];
    var __VLS_250;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_209;
// @ts-ignore
[];
var __VLS_120;
var __VLS_121;
const __VLS_281 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_282 = __VLS_asFunctionalComponent(__VLS_281, new __VLS_281({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_283 = __VLS_282({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_282));
let __VLS_286;
const __VLS_287 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.getList) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, total, total, getList,];
var __VLS_284;
var __VLS_285;
// @ts-ignore
[];
var __VLS_99;
// @ts-ignore
[];
var __VLS_37;
// @ts-ignore
[];
var __VLS_3;
const __VLS_289 = {}.submitVerify;
/** @type {[typeof ___VLS_components.SubmitVerify, typeof ___VLS_components.submitVerify, ]} */ ;
// @ts-ignore
SubmitVerify;
// @ts-ignore
const __VLS_290 = __VLS_asFunctionalComponent(__VLS_289, new __VLS_289({
    ...{ 'onSubmitCallback': {} },
    ref: "submitVerifyRef",
}));
const __VLS_291 = __VLS_290({
    ...{ 'onSubmitCallback': {} },
    ref: "submitVerifyRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_290));
let __VLS_294;
const __VLS_295 = ({ submitCallback: {} },
    { onSubmitCallback: (__VLS_ctx.getList) });
var __VLS_296 = {};
// @ts-ignore
[getList,];
var __VLS_292;
var __VLS_293;
// @ts-ignore
var __VLS_32 = __VLS_31, __VLS_58 = __VLS_57, __VLS_297 = __VLS_296;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
