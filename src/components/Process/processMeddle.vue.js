import { propTypes } from '@/utils/propTypes';
import UserSelect from '@/components/UserSelect/index.vue';
const { proxy } = getCurrentInstance();
import { getTask, taskOperation, currentTaskAllUser, terminationTask } from '@/api/workflow/task';
const props = defineProps({
    width: propTypes.string.def('50%'),
    height: propTypes.string.def('100%')
});
const emits = defineEmits(['submitCallback']);
const transferTaskRef = ref();
const multiInstanceUserRef = ref();
//遮罩层
const loading = ref(true);
//按钮
const buttonDisabled = ref(true);
const visible = ref(false);
//减签弹窗
const deleteSignatureVisible = ref(false);
//可减签的人员
const deleteUserList = ref([]);
//任务
const task = ref({
    id: undefined,
    createTime: undefined,
    updateTime: undefined,
    tenantId: undefined,
    definitionId: undefined,
    instanceId: undefined,
    flowName: undefined,
    businessId: undefined,
    nodeCode: undefined,
    nodeName: undefined,
    flowCode: undefined,
    flowStatus: undefined,
    formCustom: undefined,
    formPath: undefined,
    nodeType: undefined,
    nodeRatio: undefined,
    version: undefined,
    applyNode: undefined,
    buttonList: []
});
const open = (taskId) => {
    visible.value = true;
    getTask(taskId).then((response) => {
        loading.value = false;
        buttonDisabled.value = false;
        task.value = response.data;
    });
};
//打开转办
const openTransferTask = () => {
    transferTaskRef.value.open();
};
//转办
const handleTransferTask = async (data) => {
    if (data && data.length > 0) {
        const taskOperationBo = reactive({
            userId: data[0].userId,
            taskId: task.value.id,
            message: ''
        });
        await proxy?.$modal.confirm('是否确认提交？');
        loading.value = true;
        buttonDisabled.value = true;
        await taskOperation(taskOperationBo, 'transferTask').finally(() => {
            loading.value = false;
            buttonDisabled.value = false;
        });
        visible.value = false;
        emits('submitCallback');
        proxy?.$modal.msgSuccess('操作成功');
    }
    else {
        proxy?.$modal.msgWarning('请选择用户！');
    }
};
//加签
const openMultiInstanceUser = async () => {
    multiInstanceUserRef.value.open();
};
//加签
const addMultiInstanceUser = async (data) => {
    if (data && data.length > 0) {
        const taskOperationBo = reactive({
            userIds: data.map((e) => e.userId),
            taskId: task.value.id,
            message: ''
        });
        await proxy?.$modal.confirm('是否确认提交？');
        loading.value = true;
        buttonDisabled.value = true;
        await taskOperation(taskOperationBo, 'addSignature').finally(() => {
            loading.value = false;
            buttonDisabled.value = false;
        });
        visible.value = false;
        emits('submitCallback');
        proxy?.$modal.msgSuccess('操作成功');
    }
    else {
        proxy?.$modal.msgWarning('请选择用户！');
    }
};
//减签
const deleteMultiInstanceUser = async (row) => {
    await proxy?.$modal.confirm('是否确认提交？');
    loading.value = true;
    buttonDisabled.value = true;
    const taskOperationBo = reactive({
        userIds: [row.userId],
        taskId: task.value.id,
        message: ''
    });
    await taskOperation(taskOperationBo, 'reductionSignature').finally(() => {
        loading.value = false;
        buttonDisabled.value = false;
    });
    visible.value = false;
    emits('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
};
//获取办理人
const handleTaskUser = async () => {
    const data = await currentTaskAllUser(task.value.id);
    deleteUserList.value = data.data;
    if (deleteUserList.value && deleteUserList.value.length > 0) {
        deleteUserList.value.forEach((e) => {
            e.nodeName = task.value.nodeName;
        });
    }
    deleteSignatureVisible.value = true;
};
//终止任务
const handleTerminationTask = async () => {
    const params = {
        taskId: task.value.id,
        comment: ''
    };
    await proxy?.$modal.confirm('是否确认终止？');
    loading.value = true;
    buttonDisabled.value = true;
    await terminationTask(params).finally(() => {
        loading.value = false;
        buttonDisabled.value = false;
    });
    visible.value = false;
    emits('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
};
/**
 * 对外暴露子组件方法
 */
const __VLS_exposed = {
    open
};
defineExpose(__VLS_exposed);
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
const __VLS_0 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.visible),
    draggable: true,
    title: "流程干预",
    width: (props.width),
    height: (props.height),
    closeOnClickModal: (false),
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    draggable: true,
    title: "流程干预",
    width: (props.width),
    height: (props.height),
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElDescriptions;
/** @type {[typeof ___VLS_components.ElDescriptions, typeof ___VLS_components.elDescriptions, typeof ___VLS_components.ElDescriptions, typeof ___VLS_components.elDescriptions, ]} */ ;
// @ts-ignore
ElDescriptions;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    ...{ class: "margin-top" },
    title: (`${__VLS_ctx.task.flowName}(${__VLS_ctx.task.flowCode})`),
    column: (2),
    border: true,
}));
const __VLS_9 = __VLS_8({
    ...{ class: "margin-top" },
    title: (`${__VLS_ctx.task.flowName}(${__VLS_ctx.task.flowCode})`),
    column: (2),
    border: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
/** @type {__VLS_StyleScopedClasses['margin-top']} */ ;
const { default: __VLS_12 } = __VLS_10.slots;
const __VLS_13 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
    label: "任务名称",
}));
const __VLS_15 = __VLS_14({
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const { default: __VLS_18 } = __VLS_16.slots;
(__VLS_ctx.task.nodeName);
// @ts-ignore
[visible, task, task, task, vLoading, loading,];
var __VLS_16;
const __VLS_19 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    label: "节点编码",
}));
const __VLS_21 = __VLS_20({
    label: "节点编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
const { default: __VLS_24 } = __VLS_22.slots;
(__VLS_ctx.task.nodeCode);
// @ts-ignore
[task,];
var __VLS_22;
const __VLS_25 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
    label: "开始时间",
}));
const __VLS_27 = __VLS_26({
    label: "开始时间",
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
const { default: __VLS_30 } = __VLS_28.slots;
(__VLS_ctx.task.createTime);
// @ts-ignore
[task,];
var __VLS_28;
const __VLS_31 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_32 = __VLS_asFunctionalComponent(__VLS_31, new __VLS_31({
    label: "流程实例ID",
}));
const __VLS_33 = __VLS_32({
    label: "流程实例ID",
}, ...__VLS_functionalComponentArgsRest(__VLS_32));
const { default: __VLS_36 } = __VLS_34.slots;
(__VLS_ctx.task.instanceId);
// @ts-ignore
[task,];
var __VLS_34;
const __VLS_37 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({
    label: "版本号",
}));
const __VLS_39 = __VLS_38({
    label: "版本号",
}, ...__VLS_functionalComponentArgsRest(__VLS_38));
const { default: __VLS_42 } = __VLS_40.slots;
(__VLS_ctx.task.version);
// @ts-ignore
[task,];
var __VLS_40;
const __VLS_43 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_44 = __VLS_asFunctionalComponent(__VLS_43, new __VLS_43({
    label: "业务ID",
}));
const __VLS_45 = __VLS_44({
    label: "业务ID",
}, ...__VLS_functionalComponentArgsRest(__VLS_44));
const { default: __VLS_48 } = __VLS_46.slots;
(__VLS_ctx.task.businessId);
// @ts-ignore
[task,];
var __VLS_46;
// @ts-ignore
[];
var __VLS_10;
{
    const { footer: __VLS_49 } = __VLS_3.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    if (__VLS_ctx.task.flowStatus === 'waiting') {
        const __VLS_50 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_52 = __VLS_51({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_51));
        let __VLS_55;
        const __VLS_56 = ({ click: {} },
            { onClick: (__VLS_ctx.openTransferTask) });
        const { default: __VLS_57 } = __VLS_53.slots;
        // @ts-ignore
        [task, buttonDisabled, openTransferTask,];
        var __VLS_53;
        var __VLS_54;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && Number(__VLS_ctx.task.nodeRatio) > 0) {
        const __VLS_58 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_60 = __VLS_59({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_59));
        let __VLS_63;
        const __VLS_64 = ({ click: {} },
            { onClick: (__VLS_ctx.openMultiInstanceUser) });
        const { default: __VLS_65 } = __VLS_61.slots;
        // @ts-ignore
        [task, task, buttonDisabled, openMultiInstanceUser,];
        var __VLS_61;
        var __VLS_62;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && Number(__VLS_ctx.task.nodeRatio) > 0) {
        const __VLS_66 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_68 = __VLS_67({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_67));
        let __VLS_71;
        const __VLS_72 = ({ click: {} },
            { onClick: (__VLS_ctx.handleTaskUser) });
        const { default: __VLS_73 } = __VLS_69.slots;
        // @ts-ignore
        [task, task, buttonDisabled, handleTaskUser,];
        var __VLS_69;
        var __VLS_70;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting') {
        const __VLS_74 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "danger",
        }));
        const __VLS_76 = __VLS_75({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_75));
        let __VLS_79;
        const __VLS_80 = ({ click: {} },
            { onClick: (__VLS_ctx.handleTerminationTask) });
        const { default: __VLS_81 } = __VLS_77.slots;
        // @ts-ignore
        [task, buttonDisabled, handleTerminationTask,];
        var __VLS_77;
        var __VLS_78;
    }
    // @ts-ignore
    [];
}
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_82 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "transferTaskRef",
    multiple: (false),
}));
const __VLS_83 = __VLS_82({
    ...{ 'onConfirmCallBack': {} },
    ref: "transferTaskRef",
    multiple: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_82));
let __VLS_86;
const __VLS_87 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.handleTransferTask) });
var __VLS_88 = {};
// @ts-ignore
[handleTransferTask,];
var __VLS_84;
var __VLS_85;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "multiInstanceUserRef",
    multiple: (true),
}));
const __VLS_92 = __VLS_91({
    ...{ 'onConfirmCallBack': {} },
    ref: "multiInstanceUserRef",
    multiple: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
let __VLS_95;
const __VLS_96 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.addMultiInstanceUser) });
var __VLS_97 = {};
// @ts-ignore
[addMultiInstanceUser,];
var __VLS_93;
var __VLS_94;
const __VLS_100 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    modelValue: (__VLS_ctx.deleteSignatureVisible),
    draggable: true,
    title: "减签人员",
    width: "700px",
    height: "400px",
    appendToBody: true,
    closeOnClickModal: (false),
}));
const __VLS_102 = __VLS_101({
    modelValue: (__VLS_ctx.deleteSignatureVisible),
    draggable: true,
    title: "减签人员",
    width: "700px",
    height: "400px",
    appendToBody: true,
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
const { default: __VLS_105 } = __VLS_103.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
const __VLS_106 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
    data: (__VLS_ctx.deleteUserList),
    border: true,
}));
const __VLS_108 = __VLS_107({
    data: (__VLS_ctx.deleteUserList),
    border: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
const { default: __VLS_111 } = __VLS_109.slots;
const __VLS_112 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
    prop: "nodeName",
    label: "任务名称",
}));
const __VLS_114 = __VLS_113({
    prop: "nodeName",
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_113));
// @ts-ignore
[deleteSignatureVisible, deleteUserList,];
const __VLS_118 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
    prop: "nickName",
    label: "办理人",
}));
const __VLS_120 = __VLS_119({
    prop: "nickName",
    label: "办理人",
}, ...__VLS_functionalComponentArgsRest(__VLS_119));
// @ts-ignore
[];
const __VLS_124 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
    label: "操作",
    align: "center",
    width: "160",
}));
const __VLS_126 = __VLS_125({
    label: "操作",
    align: "center",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_125));
const { default: __VLS_129 } = __VLS_127.slots;
{
    const { default: __VLS_130 } = __VLS_127.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_130);
    const __VLS_131 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        icon: "Delete",
    }));
    const __VLS_133 = __VLS_132({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        icon: "Delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_132));
    let __VLS_136;
    const __VLS_137 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.deleteMultiInstanceUser(scope.row);
                // @ts-ignore
                [deleteMultiInstanceUser,];
            } });
    const { default: __VLS_138 } = __VLS_134.slots;
    // @ts-ignore
    [];
    var __VLS_134;
    var __VLS_135;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_127;
// @ts-ignore
[];
var __VLS_109;
// @ts-ignore
[];
var __VLS_103;
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
var __VLS_89 = __VLS_88, __VLS_98 = __VLS_97;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
    props: {
        width: propTypes.string.def('50%'),
        height: propTypes.string.def('100%')
    },
});
export default {};
