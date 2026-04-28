import { pageByAllTaskWait, pageByAllTaskFinish, updateAssignee, urgeTask } from '@/api/workflow/task';
import UserSelect from '@/components/UserSelect/index.vue';
import workflowCommon from '@/api/workflow/workflowCommon';
import processMeddle from '@/components/Process/processMeddle.vue';
import messageType from '@/components/Process/MessageType.vue';
//选人组件
const userSelectRef = ref();
//流程干预组件
const processMeddleRef = ref();
//选人组件
const applyUserSelectRef = ref();
//消息组件
const messageTypeRef = ref();
const queryFormRef = ref();
const { proxy } = getCurrentInstance();
const { wf_business_status } = toRefs(proxy?.useDict('wf_business_status'));
const { wf_task_status } = toRefs(proxy?.useDict('wf_task_status'));
// 遮罩层
const loading = ref(true);
// 选中数组
const ids = ref([]);
// 非单个禁用
const single = ref(true);
// 非多个禁用
const multiple = ref(true);
const userMultiple = ref(false);
// 显示搜索条件
const showSearch = ref(true);
// 总条数
const total = ref(0);
// 模型定义表格数据
const taskList = ref([]);
const buttonType = ref('');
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
    createByIds: []
});
const tab = ref('waiting');
/** 搜索按钮操作 */
const handleQuery = () => {
    if ('waiting' === tab.value) {
        getWaitingList();
    }
    else {
        getFinishList();
    }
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
const changeTab = async (data) => {
    taskList.value = [];
    queryParams.value.pageNum = 1;
    if ('waiting' === data.paneName) {
        getWaitingList();
    }
    else {
        getFinishList();
    }
};
//分页
const getWaitingList = () => {
    loading.value = true;
    pageByAllTaskWait(queryParams.value).then((resp) => {
        taskList.value = resp.rows;
        total.value = resp.total;
        loading.value = false;
    });
};
const getFinishList = () => {
    loading.value = true;
    pageByAllTaskFinish(queryParams.value).then((resp) => {
        taskList.value = resp.rows;
        total.value = resp.total;
        loading.value = false;
    });
};
// 打开催办
const handleUrgeTaskOpen = () => {
    messageTypeRef.value.open();
};
//打开修改选人
const handleUserOpen = () => {
    userSelectRef.value.open();
};
//打开修改选人
const handleUserTask = async (data) => {
    await proxy?.$modal.confirm('是否确认提交？');
    data.taskIdList = ids.value;
    await urgeTask(data);
    messageTypeRef.value.close();
    proxy?.$modal.msgSuccess('操作成功');
    handleQuery();
};
//修改办理人
const submitCallback = async (data) => {
    if (data && data.length > 0) {
        await proxy?.$modal.confirm('是否确认提交？');
        loading.value = true;
        await updateAssignee(ids.value, data[0].userId);
        handleQuery();
        proxy?.$modal.msgSuccess('操作成功');
    }
    else {
        proxy?.$modal.msgWarning('请选择用户！');
    }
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
const handleMeddle = (row) => {
    processMeddleRef.value.open(row.id);
};
//打开申请人选择
const openUserSelect = () => {
    applyUserSelectRef.value.open();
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
    getWaitingList();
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
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({}));
const __VLS_70 = __VLS_69({}, ...__VLS_functionalComponentArgsRest(__VLS_69));
const { default: __VLS_73 } = __VLS_71.slots;
const __VLS_74 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_76 = __VLS_75({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
let __VLS_79;
const __VLS_80 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_81 } = __VLS_77.slots;
// @ts-ignore
[handleQuery,];
var __VLS_77;
var __VLS_78;
const __VLS_82 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_84 = __VLS_83({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
let __VLS_87;
const __VLS_88 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_89 } = __VLS_85.slots;
// @ts-ignore
[resetQuery,];
var __VLS_85;
var __VLS_86;
// @ts-ignore
[];
var __VLS_71;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_90 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    shadow: "hover",
}));
const __VLS_92 = __VLS_91({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const { default: __VLS_95 } = __VLS_93.slots;
{
    const { header: __VLS_96 } = __VLS_93.slots;
    const __VLS_97 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_99 = __VLS_98({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_98));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_102 } = __VLS_100.slots;
    if (__VLS_ctx.tab === 'waiting') {
        const __VLS_103 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
            span: (1.5),
        }));
        const __VLS_105 = __VLS_104({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_104));
        const { default: __VLS_108 } = __VLS_106.slots;
        const __VLS_109 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_110 = __VLS_asFunctionalComponent(__VLS_109, new __VLS_109({
            ...{ 'onClick': {} },
            type: "primary",
            plain: true,
            icon: "Edit",
            disabled: (__VLS_ctx.multiple),
        }));
        const __VLS_111 = __VLS_110({
            ...{ 'onClick': {} },
            type: "primary",
            plain: true,
            icon: "Edit",
            disabled: (__VLS_ctx.multiple),
        }, ...__VLS_functionalComponentArgsRest(__VLS_110));
        let __VLS_114;
        const __VLS_115 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'waiting'))
                        return;
                    __VLS_ctx.handleUserOpen();
                    // @ts-ignore
                    [tab, multiple, handleUserOpen,];
                } });
        const { default: __VLS_116 } = __VLS_112.slots;
        // @ts-ignore
        [];
        var __VLS_112;
        var __VLS_113;
        const __VLS_117 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
            ...{ 'onClick': {} },
            type: "primary",
            plain: true,
            icon: "Bell",
            disabled: (__VLS_ctx.multiple),
        }));
        const __VLS_119 = __VLS_118({
            ...{ 'onClick': {} },
            type: "primary",
            plain: true,
            icon: "Bell",
            disabled: (__VLS_ctx.multiple),
        }, ...__VLS_functionalComponentArgsRest(__VLS_118));
        let __VLS_122;
        const __VLS_123 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'waiting'))
                        return;
                    __VLS_ctx.handleUrgeTaskOpen();
                    // @ts-ignore
                    [multiple, handleUrgeTaskOpen,];
                } });
        const { default: __VLS_124 } = __VLS_120.slots;
        // @ts-ignore
        [];
        var __VLS_120;
        var __VLS_121;
        // @ts-ignore
        [];
        var __VLS_106;
    }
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
        { onQueryTable: (__VLS_ctx.handleQuery) });
    // @ts-ignore
    [showSearch, handleQuery,];
    var __VLS_128;
    var __VLS_129;
    // @ts-ignore
    [];
    var __VLS_100;
    // @ts-ignore
    [];
}
const __VLS_133 = {}.ElTabs;
/** @type {[typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, ]} */ ;
// @ts-ignore
ElTabs;
// @ts-ignore
const __VLS_134 = __VLS_asFunctionalComponent(__VLS_133, new __VLS_133({
    ...{ 'onTabClick': {} },
    modelValue: (__VLS_ctx.tab),
}));
const __VLS_135 = __VLS_134({
    ...{ 'onTabClick': {} },
    modelValue: (__VLS_ctx.tab),
}, ...__VLS_functionalComponentArgsRest(__VLS_134));
let __VLS_138;
const __VLS_139 = ({ tabClick: {} },
    { onTabClick: (__VLS_ctx.changeTab) });
const { default: __VLS_140 } = __VLS_136.slots;
const __VLS_141 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_142 = __VLS_asFunctionalComponent(__VLS_141, new __VLS_141({
    name: "waiting",
    label: "待办任务",
}));
const __VLS_143 = __VLS_142({
    name: "waiting",
    label: "待办任务",
}, ...__VLS_functionalComponentArgsRest(__VLS_142));
// @ts-ignore
[tab, changeTab,];
const __VLS_147 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_148 = __VLS_asFunctionalComponent(__VLS_147, new __VLS_147({
    name: "finish",
    label: "已办任务",
}));
const __VLS_149 = __VLS_148({
    name: "finish",
    label: "已办任务",
}, ...__VLS_functionalComponentArgsRest(__VLS_148));
// @ts-ignore
[];
const __VLS_153 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_154 = __VLS_asFunctionalComponent(__VLS_153, new __VLS_153({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.taskList),
}));
const __VLS_155 = __VLS_154({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.taskList),
}, ...__VLS_functionalComponentArgsRest(__VLS_154));
let __VLS_158;
const __VLS_159 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_160 } = __VLS_156.slots;
const __VLS_161 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_162 = __VLS_asFunctionalComponent(__VLS_161, new __VLS_161({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_163 = __VLS_162({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_162));
// @ts-ignore
[taskList, handleSelectionChange, vLoading, loading,];
const __VLS_167 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_168 = __VLS_asFunctionalComponent(__VLS_167, new __VLS_167({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}));
const __VLS_169 = __VLS_168({
    align: "center",
    type: "index",
    label: "序号",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_168));
// @ts-ignore
[];
const __VLS_173 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_174 = __VLS_asFunctionalComponent(__VLS_173, new __VLS_173({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}));
const __VLS_175 = __VLS_174({
    showOverflowTooltip: (true),
    prop: "businessCode",
    align: "center",
    label: "业务编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_174));
// @ts-ignore
[];
const __VLS_179 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_180 = __VLS_asFunctionalComponent(__VLS_179, new __VLS_179({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}));
const __VLS_181 = __VLS_180({
    showOverflowTooltip: (true),
    prop: "businessTitle",
    align: "center",
    label: "业务标题",
}, ...__VLS_functionalComponentArgsRest(__VLS_180));
// @ts-ignore
[];
const __VLS_185 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_186 = __VLS_asFunctionalComponent(__VLS_185, new __VLS_185({
    showOverflowTooltip: (true),
    prop: "flowName",
    align: "center",
    width: "120",
    label: "流程定义名称",
}));
const __VLS_187 = __VLS_186({
    showOverflowTooltip: (true),
    prop: "flowName",
    align: "center",
    width: "120",
    label: "流程定义名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_186));
// @ts-ignore
[];
const __VLS_191 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_192 = __VLS_asFunctionalComponent(__VLS_191, new __VLS_191({
    align: "center",
    prop: "flowCode",
    width: "120",
    label: "流程定义编码",
}));
const __VLS_193 = __VLS_192({
    align: "center",
    prop: "flowCode",
    width: "120",
    label: "流程定义编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_192));
// @ts-ignore
[];
const __VLS_197 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_198 = __VLS_asFunctionalComponent(__VLS_197, new __VLS_197({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}));
const __VLS_199 = __VLS_198({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
}, ...__VLS_functionalComponentArgsRest(__VLS_198));
// @ts-ignore
[];
const __VLS_203 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_204 = __VLS_asFunctionalComponent(__VLS_203, new __VLS_203({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}));
const __VLS_205 = __VLS_204({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "90",
}, ...__VLS_functionalComponentArgsRest(__VLS_204));
const { default: __VLS_208 } = __VLS_206.slots;
{
    const { default: __VLS_209 } = __VLS_206.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_209);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_206;
const __VLS_210 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_211 = __VLS_asFunctionalComponent(__VLS_210, new __VLS_210({
    align: "center",
    prop: "nodeName",
    showOverflowTooltip: (true),
    label: "任务名称",
}));
const __VLS_212 = __VLS_211({
    align: "center",
    prop: "nodeName",
    showOverflowTooltip: (true),
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_211));
// @ts-ignore
[];
const __VLS_216 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_217 = __VLS_asFunctionalComponent(__VLS_216, new __VLS_216({
    align: "center",
    prop: "createByName",
    showOverflowTooltip: (true),
    label: "申请人",
}));
const __VLS_218 = __VLS_217({
    align: "center",
    prop: "createByName",
    showOverflowTooltip: (true),
    label: "申请人",
}, ...__VLS_functionalComponentArgsRest(__VLS_217));
// @ts-ignore
[];
const __VLS_222 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_223 = __VLS_asFunctionalComponent(__VLS_222, new __VLS_222({
    align: "center",
    label: "办理人",
}));
const __VLS_224 = __VLS_223({
    align: "center",
    label: "办理人",
}, ...__VLS_functionalComponentArgsRest(__VLS_223));
const { default: __VLS_227 } = __VLS_225.slots;
{
    const { default: __VLS_228 } = __VLS_225.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_228);
    if (__VLS_ctx.tab === 'waiting') {
        if (scope.row.assigneeNames) {
            for (const [name, index] of __VLS_getVForSourceType((scope.row.assigneeNames.split(',')))) {
                const __VLS_229 = {}.ElTag;
                /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
                // @ts-ignore
                ElTag;
                // @ts-ignore
                const __VLS_230 = __VLS_asFunctionalComponent(__VLS_229, new __VLS_229({
                    key: (index),
                    type: "success",
                }));
                const __VLS_231 = __VLS_230({
                    key: (index),
                    type: "success",
                }, ...__VLS_functionalComponentArgsRest(__VLS_230));
                const { default: __VLS_234 } = __VLS_232.slots;
                (name);
                // @ts-ignore
                [tab,];
                var __VLS_232;
                // @ts-ignore
                [];
            }
        }
        else {
            const __VLS_235 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_236 = __VLS_asFunctionalComponent(__VLS_235, new __VLS_235({
                type: "success",
            }));
            const __VLS_237 = __VLS_236({
                type: "success",
            }, ...__VLS_functionalComponentArgsRest(__VLS_236));
            const { default: __VLS_240 } = __VLS_238.slots;
            // @ts-ignore
            [];
            var __VLS_238;
        }
    }
    else {
        const __VLS_241 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_242 = __VLS_asFunctionalComponent(__VLS_241, new __VLS_241({
            type: "success",
        }));
        const __VLS_243 = __VLS_242({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_242));
        const { default: __VLS_246 } = __VLS_244.slots;
        (scope.row.approveName);
        // @ts-ignore
        [];
        var __VLS_244;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_225;
const __VLS_247 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_248 = __VLS_asFunctionalComponent(__VLS_247, new __VLS_247({
    align: "center",
    label: "流程状态",
    prop: "flowStatus",
    minWidth: "70",
}));
const __VLS_249 = __VLS_248({
    align: "center",
    label: "流程状态",
    prop: "flowStatus",
    minWidth: "70",
}, ...__VLS_functionalComponentArgsRest(__VLS_248));
const { default: __VLS_252 } = __VLS_250.slots;
{
    const { default: __VLS_253 } = __VLS_250.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_253);
    const __VLS_254 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_255 = __VLS_asFunctionalComponent(__VLS_254, new __VLS_254({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }));
    const __VLS_256 = __VLS_255({
        options: (__VLS_ctx.wf_business_status),
        value: (scope.row.flowStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_255));
    // @ts-ignore
    [wf_business_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_250;
if (__VLS_ctx.tab === 'finish') {
    const __VLS_260 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_261 = __VLS_asFunctionalComponent(__VLS_260, new __VLS_260({
        align: "center",
        label: "任务状态",
        prop: "flowTaskStatus",
        minWidth: "70",
    }));
    const __VLS_262 = __VLS_261({
        align: "center",
        label: "任务状态",
        prop: "flowTaskStatus",
        minWidth: "70",
    }, ...__VLS_functionalComponentArgsRest(__VLS_261));
    const { default: __VLS_265 } = __VLS_263.slots;
    {
        const { default: __VLS_266 } = __VLS_263.slots;
        const [scope] = __VLS_getSlotParameters(__VLS_266);
        const __VLS_267 = {}.DictTag;
        /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
        // @ts-ignore
        DictTag;
        // @ts-ignore
        const __VLS_268 = __VLS_asFunctionalComponent(__VLS_267, new __VLS_267({
            options: (__VLS_ctx.wf_task_status),
            value: (scope.row.flowTaskStatus),
        }));
        const __VLS_269 = __VLS_268({
            options: (__VLS_ctx.wf_task_status),
            value: (scope.row.flowTaskStatus),
        }, ...__VLS_functionalComponentArgsRest(__VLS_268));
        // @ts-ignore
        [tab, wf_task_status,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_263;
}
const __VLS_273 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_274 = __VLS_asFunctionalComponent(__VLS_273, new __VLS_273({
    align: "center",
    prop: "createTime",
    label: "创建时间",
    width: "160",
}));
const __VLS_275 = __VLS_274({
    align: "center",
    prop: "createTime",
    label: "创建时间",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_274));
// @ts-ignore
[];
const __VLS_279 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_280 = __VLS_asFunctionalComponent(__VLS_279, new __VLS_279({
    label: "操作",
    align: "center",
    width: (__VLS_ctx.tab === 'finish' ? '88' : '188'),
}));
const __VLS_281 = __VLS_280({
    label: "操作",
    align: "center",
    width: (__VLS_ctx.tab === 'finish' ? '88' : '188'),
}, ...__VLS_functionalComponentArgsRest(__VLS_280));
const { default: __VLS_284 } = __VLS_282.slots;
{
    const { default: __VLS_285 } = __VLS_282.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_285);
    const __VLS_286 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_287 = __VLS_asFunctionalComponent(__VLS_286, new __VLS_286({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_288 = __VLS_287({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_287));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_291 } = __VLS_289.slots;
    if (__VLS_ctx.tab === 'waiting' || __VLS_ctx.tab === 'finish') {
        const __VLS_292 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_293 = __VLS_asFunctionalComponent(__VLS_292, new __VLS_292({
            span: (1.5),
        }));
        const __VLS_294 = __VLS_293({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_293));
        const { default: __VLS_297 } = __VLS_295.slots;
        const __VLS_298 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_299 = __VLS_asFunctionalComponent(__VLS_298, new __VLS_298({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "View",
        }));
        const __VLS_300 = __VLS_299({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "View",
        }, ...__VLS_functionalComponentArgsRest(__VLS_299));
        let __VLS_303;
        const __VLS_304 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'waiting' || __VLS_ctx.tab === 'finish'))
                        return;
                    __VLS_ctx.handleView(scope.row);
                    // @ts-ignore
                    [tab, tab, tab, handleView,];
                } });
        const { default: __VLS_305 } = __VLS_301.slots;
        // @ts-ignore
        [];
        var __VLS_301;
        var __VLS_302;
        // @ts-ignore
        [];
        var __VLS_295;
    }
    if (__VLS_ctx.tab === 'waiting') {
        const __VLS_306 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_307 = __VLS_asFunctionalComponent(__VLS_306, new __VLS_306({
            span: (1.5),
        }));
        const __VLS_308 = __VLS_307({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_307));
        const { default: __VLS_311 } = __VLS_309.slots;
        const __VLS_312 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_313 = __VLS_asFunctionalComponent(__VLS_312, new __VLS_312({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Setting",
        }));
        const __VLS_314 = __VLS_313({
            ...{ 'onClick': {} },
            type: "primary",
            size: "small",
            icon: "Setting",
        }, ...__VLS_functionalComponentArgsRest(__VLS_313));
        let __VLS_317;
        const __VLS_318 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(__VLS_ctx.tab === 'waiting'))
                        return;
                    __VLS_ctx.handleMeddle(scope.row);
                    // @ts-ignore
                    [tab, handleMeddle,];
                } });
        const { default: __VLS_319 } = __VLS_315.slots;
        // @ts-ignore
        [];
        var __VLS_315;
        var __VLS_316;
        // @ts-ignore
        [];
        var __VLS_309;
    }
    // @ts-ignore
    [];
    var __VLS_289;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_282;
// @ts-ignore
[];
var __VLS_156;
var __VLS_157;
const __VLS_320 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_321 = __VLS_asFunctionalComponent(__VLS_320, new __VLS_320({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_322 = __VLS_321({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_321));
let __VLS_325;
const __VLS_326 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.handleQuery) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, handleQuery, total, total,];
var __VLS_323;
var __VLS_324;
// @ts-ignore
[];
var __VLS_136;
var __VLS_137;
// @ts-ignore
[];
var __VLS_93;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_328 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectRef",
    multiple: (__VLS_ctx.userMultiple),
}));
const __VLS_329 = __VLS_328({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectRef",
    multiple: (__VLS_ctx.userMultiple),
}, ...__VLS_functionalComponentArgsRest(__VLS_328));
let __VLS_332;
const __VLS_333 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.submitCallback) });
var __VLS_334 = {};
// @ts-ignore
[userMultiple, submitCallback,];
var __VLS_330;
var __VLS_331;
/** @type {[typeof processMeddle, typeof processMeddle, ]} */ ;
// @ts-ignore
ProcessMeddle;
// @ts-ignore
const __VLS_337 = __VLS_asFunctionalComponent(processMeddle, new processMeddle({
    ...{ 'onSubmitCallback': {} },
    ref: "processMeddleRef",
}));
const __VLS_338 = __VLS_337({
    ...{ 'onSubmitCallback': {} },
    ref: "processMeddleRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_337));
let __VLS_341;
const __VLS_342 = ({ submitCallback: {} },
    { onSubmitCallback: (__VLS_ctx.getWaitingList) });
var __VLS_343 = {};
// @ts-ignore
[getWaitingList,];
var __VLS_339;
var __VLS_340;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_346 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "applyUserSelectRef",
    multiple: (true),
    data: (__VLS_ctx.selectUserIds),
}));
const __VLS_347 = __VLS_346({
    ...{ 'onConfirmCallBack': {} },
    ref: "applyUserSelectRef",
    multiple: (true),
    data: (__VLS_ctx.selectUserIds),
}, ...__VLS_functionalComponentArgsRest(__VLS_346));
let __VLS_350;
const __VLS_351 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.userSelectCallBack) });
var __VLS_352 = {};
// @ts-ignore
[selectUserIds, userSelectCallBack,];
var __VLS_348;
var __VLS_349;
/** @type {[typeof messageType, typeof messageType, ]} */ ;
// @ts-ignore
MessageType;
// @ts-ignore
const __VLS_355 = __VLS_asFunctionalComponent(messageType, new messageType({
    ...{ 'onSubmitCallback': {} },
    ref: "messageTypeRef",
}));
const __VLS_356 = __VLS_355({
    ...{ 'onSubmitCallback': {} },
    ref: "messageTypeRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_355));
let __VLS_359;
const __VLS_360 = ({ submitCallback: {} },
    { onSubmitCallback: (__VLS_ctx.handleUserTask) });
var __VLS_361 = {};
// @ts-ignore
[handleUserTask,];
var __VLS_357;
var __VLS_358;
// @ts-ignore
var __VLS_18 = __VLS_17, __VLS_335 = __VLS_334, __VLS_344 = __VLS_343, __VLS_353 = __VLS_352, __VLS_362 = __VLS_361;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
