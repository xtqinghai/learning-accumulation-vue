import { ref } from 'vue';
import { ElForm } from 'element-plus';
import { completeTask, backProcess, getTask, taskOperation, terminationTask, getBackTaskNode, currentTaskAllUser, getNextNodeList } from '@/api/workflow/task';
import UserSelect from '@/components/UserSelect/index.vue';
const { proxy } = getCurrentInstance();
const userSelectCopyRef = ref();
const transferTaskRef = ref();
const delegateTaskRef = ref();
const multiInstanceUserRef = ref();
const porUserRef = ref();
const props = defineProps({
    taskVariables: {
        type: Object,
        default: () => { }
    }
});
//遮罩层
const loading = ref(true);
//按钮
const buttonDisabled = ref(true);
//任务id
const taskId = ref('');
//抄送人
const selectCopyUserList = ref([]);
//抄送人id
const selectCopyUserIds = ref(undefined);
//自定义节点变量
const varNodeList = ref(undefined);
//可减签的人员
const deleteUserList = ref([]);
//弹窗可选择的人员id
const popUserIds = ref([]);
//驳回是否显示
const backVisible = ref(false);
const backLoading = ref(true);
const backButtonDisabled = ref(true);
// 可驳回得任务节点
const taskNodeList = ref([]);
const nickName = ref({});
//节点编码
const nodeCode = ref('');
const buttonObj = ref({
    pop: false,
    trust: false,
    transfer: false,
    addSign: false,
    subSign: false,
    termination: false,
    back: false
});
//下一节点列表
const nestNodeList = ref([]);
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
    applyNode: false,
    buttonList: [],
    copyList: [],
    varList: undefined,
    businessCode: undefined,
    businessTitle: undefined
});
const dialog = reactive({
    visible: false,
    title: '提示'
});
//减签弹窗
const deleteSignatureVisible = ref(false);
const form = ref({
    taskId: undefined,
    message: undefined,
    assigneeMap: {},
    variables: {},
    messageType: ['1'],
    flowCopyList: []
});
const backForm = ref({
    taskId: undefined,
    nodeCode: undefined,
    message: undefined,
    variables: {},
    messageType: ['1']
});
//打开弹窗
const openDialog = async (id) => {
    selectCopyUserIds.value = undefined;
    selectCopyUserList.value = [];
    form.value.fileId = undefined;
    taskId.value = id;
    form.value.message = undefined;
    dialog.visible = true;
    loading.value = true;
    buttonDisabled.value = true;
    const response = await getTask(taskId.value);
    task.value = response.data;
    buttonObj.value = {};
    task.value.buttonList?.forEach((e) => {
        buttonObj.value[e.code] = e.show;
    });
    selectCopyUserList.value = task.value.copyList;
    selectCopyUserIds.value = task.value.copyList.map((e) => e.userId).join(',');
    varNodeList.value = task.value.varList;
    console.log('varNodeList', varNodeList.value);
    buttonDisabled.value = false;
    try {
        const data = {
            taskId: taskId.value,
            variables: props.taskVariables
        };
        const nextData = await getNextNodeList(data);
        nestNodeList.value = nextData.data;
    }
    finally {
        loading.value = false;
    }
};
onMounted(() => { });
const emits = defineEmits(['submitCallback', 'cancelCallback']);
/** 办理流程 */
const handleCompleteTask = async () => {
    form.value.taskId = taskId.value;
    form.value.variables = props.taskVariables;
    let verify = false;
    if (buttonObj.value.pop && nestNodeList.value && nestNodeList.value.length > 0) {
        nestNodeList.value.forEach((e) => {
            if (Object.keys(form.value.assigneeMap).length === 0 ||
                form.value.assigneeMap[e.nodeCode] === '' ||
                form.value.assigneeMap[e.nodeCode] === null ||
                form.value.assigneeMap[e.nodeCode] === undefined) {
                verify = true;
            }
        });
        if (verify) {
            proxy?.$modal.msgWarning('请选择审批人！');
            return false;
        }
    }
    else {
        form.value.assigneeMap = {};
    }
    if (selectCopyUserList.value && selectCopyUserList.value.length > 0) {
        const flowCopyList = [];
        selectCopyUserList.value.forEach((e) => {
            const copyUser = {
                userId: e.userId,
                userName: e.userName
            };
            flowCopyList.push(copyUser);
        });
        form.value.flowCopyList = flowCopyList;
    }
    await proxy?.$modal.confirm('是否确认提交？');
    loading.value = true;
    buttonDisabled.value = true;
    try {
        await completeTask(form.value);
        dialog.visible = false;
        emits('submitCallback');
        proxy?.$modal.msgSuccess('操作成功');
    }
    finally {
        loading.value = false;
        buttonDisabled.value = false;
    }
};
/** 驳回弹窗打开 */
const handleBackProcessOpen = async () => {
    backForm.value = {};
    backForm.value.messageType = ['1'];
    backVisible.value = true;
    backLoading.value = true;
    backButtonDisabled.value = true;
    const data = await getBackTaskNode(task.value.id, task.value.nodeCode);
    taskNodeList.value = data.data;
    backLoading.value = false;
    backButtonDisabled.value = false;
    backForm.value.nodeCode = taskNodeList.value[0].nodeCode;
};
/** 驳回流程 */
const handleBackProcess = async () => {
    backForm.value.taskId = taskId.value;
    await proxy?.$modal.confirm('是否确认驳回到申请人？');
    loading.value = true;
    backLoading.value = true;
    backButtonDisabled.value = true;
    await backProcess(backForm.value).finally(() => {
        loading.value = false;
        buttonDisabled.value = false;
    });
    dialog.visible = false;
    backLoading.value = false;
    backButtonDisabled.value = false;
    emits('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
};
//取消
const cancel = async () => {
    dialog.visible = false;
    buttonDisabled.value = false;
    nickName.value = {};
    form.value.assigneeMap = {};
    emits('cancelCallback');
};
//打开抄送人员
const openUserSelectCopy = () => {
    userSelectCopyRef.value.open();
};
//确认抄送人员
const userSelectCopyCallBack = (data) => {
    if (data && data.length > 0) {
        selectCopyUserList.value = data;
        selectCopyUserIds.value = selectCopyUserList.value.map((item) => item.userId).join(',');
    }
};
//删除抄送人员
const handleCopyCloseTag = (user) => {
    const userId = user.userId;
    // 使用split删除用户
    const index = selectCopyUserList.value.findIndex((item) => item.userId === userId);
    selectCopyUserList.value.splice(index, 1);
    selectCopyUserIds.value = selectCopyUserList.value.map((item) => item.userId).join(',');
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
            taskId: taskId.value,
            message: form.value.message
        });
        await proxy?.$modal.confirm('是否确认提交？');
        loading.value = true;
        buttonDisabled.value = true;
        await taskOperation(taskOperationBo, 'addSignature').finally(() => {
            loading.value = false;
            buttonDisabled.value = false;
        });
        dialog.visible = false;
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
        taskId: taskId.value,
        message: form.value.message
    });
    await taskOperation(taskOperationBo, 'reductionSignature').finally(() => {
        loading.value = false;
        buttonDisabled.value = false;
    });
    dialog.visible = false;
    emits('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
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
            taskId: taskId.value,
            message: form.value.message
        });
        await proxy?.$modal.confirm('是否确认提交？');
        loading.value = true;
        buttonDisabled.value = true;
        await taskOperation(taskOperationBo, 'transferTask').finally(() => {
            loading.value = false;
            buttonDisabled.value = false;
        });
        dialog.visible = false;
        emits('submitCallback');
        proxy?.$modal.msgSuccess('操作成功');
    }
    else {
        proxy?.$modal.msgWarning('请选择用户！');
    }
};
//打开委托
const openDelegateTask = () => {
    delegateTaskRef.value.open();
};
//委托
const handleDelegateTask = async (data) => {
    if (data && data.length > 0) {
        const taskOperationBo = reactive({
            userId: data[0].userId,
            taskId: taskId.value,
            message: form.value.message
        });
        await proxy?.$modal.confirm('是否确认提交？');
        loading.value = true;
        buttonDisabled.value = true;
        await taskOperation(taskOperationBo, 'delegateTask').finally(() => {
            loading.value = false;
            buttonDisabled.value = false;
        });
        dialog.visible = false;
        emits('submitCallback');
        proxy?.$modal.msgSuccess('操作成功');
    }
    else {
        proxy?.$modal.msgWarning('请选择用户！');
    }
};
//终止任务
const handleTerminationTask = async () => {
    const params = {
        taskId: taskId.value,
        comment: form.value.message
    };
    await proxy?.$modal.confirm('是否确认终止？');
    loading.value = true;
    buttonDisabled.value = true;
    await terminationTask(params).finally(() => {
        loading.value = false;
        buttonDisabled.value = false;
    });
    dialog.visible = false;
    emits('submitCallback');
    proxy?.$modal.msgSuccess('操作成功');
};
const handleTaskUser = async () => {
    const data = await currentTaskAllUser(taskId.value);
    deleteUserList.value = data.data;
    if (deleteUserList.value && deleteUserList.value.length > 0) {
        deleteUserList.value.forEach((e) => {
            e.nodeName = task.value.nodeName;
        });
    }
    deleteSignatureVisible.value = true;
};
// 选择人员
const choosePeople = async (data) => {
    if (!data.permissionFlag) {
        proxy?.$modal.msgError('没有可选择的人员，请联系管理员！');
    }
    popUserIds.value = data.permissionFlag;
    nodeCode.value = data.nodeCode;
    porUserRef.value.open();
};
//确认选择
const handlePopUser = async (userList) => {
    const userIds = userList.map((item) => {
        return item.userId;
    });
    const nickNames = userList.map((item) => {
        return item.nickName;
    });
    form.value.assigneeMap[nodeCode.value] = userIds.join(',');
    nickName.value[nodeCode.value] = nickNames.join(',');
};
/**
 * 对外暴露子组件方法
 */
const __VLS_exposed = {
    openDialog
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
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "50%",
    draggable: true,
    beforeClose: (__VLS_ctx.cancel),
    center: true,
    closeOnClickModal: (false),
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.dialog.visible),
    title: (__VLS_ctx.dialog.title),
    width: "50%",
    draggable: true,
    beforeClose: (__VLS_ctx.cancel),
    center: true,
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    model: (__VLS_ctx.form),
    labelWidth: "120px",
}));
const __VLS_9 = __VLS_8({
    model: (__VLS_ctx.form),
    labelWidth: "120px",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_12 } = __VLS_10.slots;
const __VLS_13 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
    label: "消息提醒",
}));
const __VLS_15 = __VLS_14({
    label: "消息提醒",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const { default: __VLS_18 } = __VLS_16.slots;
const __VLS_19 = {}.ElCheckboxGroup;
/** @type {[typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, ]} */ ;
// @ts-ignore
ElCheckboxGroup;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    modelValue: (__VLS_ctx.form.messageType),
}));
const __VLS_21 = __VLS_20({
    modelValue: (__VLS_ctx.form.messageType),
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
const { default: __VLS_24 } = __VLS_22.slots;
const __VLS_25 = {}.ElCheckbox;
/** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
// @ts-ignore
ElCheckbox;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
    value: "1",
    name: "type",
    disabled: true,
}));
const __VLS_27 = __VLS_26({
    value: "1",
    name: "type",
    disabled: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
const { default: __VLS_30 } = __VLS_28.slots;
// @ts-ignore
[dialog, dialog, cancel, form, form, vLoading, loading,];
var __VLS_28;
const __VLS_31 = {}.ElCheckbox;
/** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
// @ts-ignore
ElCheckbox;
// @ts-ignore
const __VLS_32 = __VLS_asFunctionalComponent(__VLS_31, new __VLS_31({
    value: "2",
    name: "type",
}));
const __VLS_33 = __VLS_32({
    value: "2",
    name: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_32));
const { default: __VLS_36 } = __VLS_34.slots;
// @ts-ignore
[];
var __VLS_34;
const __VLS_37 = {}.ElCheckbox;
/** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
// @ts-ignore
ElCheckbox;
// @ts-ignore
const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({
    value: "3",
    name: "type",
}));
const __VLS_39 = __VLS_38({
    value: "3",
    name: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_38));
const { default: __VLS_42 } = __VLS_40.slots;
// @ts-ignore
[];
var __VLS_40;
// @ts-ignore
[];
var __VLS_22;
// @ts-ignore
[];
var __VLS_16;
if (__VLS_ctx.buttonObj.file) {
    const __VLS_43 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_44 = __VLS_asFunctionalComponent(__VLS_43, new __VLS_43({
        label: "附件",
    }));
    const __VLS_45 = __VLS_44({
        label: "附件",
    }, ...__VLS_functionalComponentArgsRest(__VLS_44));
    const { default: __VLS_48 } = __VLS_46.slots;
    const __VLS_49 = {}.fileUpload;
    /** @type {[typeof ___VLS_components.FileUpload, typeof ___VLS_components.fileUpload, ]} */ ;
    // @ts-ignore
    FileUpload;
    // @ts-ignore
    const __VLS_50 = __VLS_asFunctionalComponent(__VLS_49, new __VLS_49({
        modelValue: (__VLS_ctx.form.fileId),
        fileType: (['png', 'jpg', 'jpeg', 'doc', 'docx', 'xlsx', 'xls', 'ppt', 'txt', 'pdf']),
        fileSize: (20),
    }));
    const __VLS_51 = __VLS_50({
        modelValue: (__VLS_ctx.form.fileId),
        fileType: (['png', 'jpg', 'jpeg', 'doc', 'docx', 'xlsx', 'xls', 'ppt', 'txt', 'pdf']),
        fileSize: (20),
    }, ...__VLS_functionalComponentArgsRest(__VLS_50));
    // @ts-ignore
    [form, buttonObj,];
    // @ts-ignore
    [];
    var __VLS_46;
}
if (__VLS_ctx.buttonObj.copy) {
    const __VLS_55 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_56 = __VLS_asFunctionalComponent(__VLS_55, new __VLS_55({
        label: "抄送",
    }));
    const __VLS_57 = __VLS_56({
        label: "抄送",
    }, ...__VLS_functionalComponentArgsRest(__VLS_56));
    const { default: __VLS_60 } = __VLS_58.slots;
    const __VLS_61 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({
        ...{ 'onClick': {} },
        type: "primary",
        icon: "Plus",
        circle: true,
    }));
    const __VLS_63 = __VLS_62({
        ...{ 'onClick': {} },
        type: "primary",
        icon: "Plus",
        circle: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_62));
    let __VLS_66;
    const __VLS_67 = ({ click: {} },
        { onClick: (__VLS_ctx.openUserSelectCopy) });
    // @ts-ignore
    [buttonObj, openUserSelectCopy,];
    var __VLS_64;
    var __VLS_65;
    for (const [user] of __VLS_getVForSourceType((__VLS_ctx.selectCopyUserList))) {
        const __VLS_69 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
            ...{ 'onClose': {} },
            key: (user.userId),
            closable: true,
            ...{ style: {} },
        }));
        const __VLS_71 = __VLS_70({
            ...{ 'onClose': {} },
            key: (user.userId),
            closable: true,
            ...{ style: {} },
        }, ...__VLS_functionalComponentArgsRest(__VLS_70));
        let __VLS_74;
        const __VLS_75 = ({ close: {} },
            { onClose: (...[$event]) => {
                    if (!(__VLS_ctx.buttonObj.copy))
                        return;
                    __VLS_ctx.handleCopyCloseTag(user);
                    // @ts-ignore
                    [selectCopyUserList, handleCopyCloseTag,];
                } });
        const { default: __VLS_76 } = __VLS_72.slots;
        (user.userName);
        // @ts-ignore
        [];
        var __VLS_72;
        var __VLS_73;
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_58;
}
if (__VLS_ctx.buttonObj.pop && __VLS_ctx.nestNodeList && __VLS_ctx.nestNodeList.length > 0) {
    const __VLS_77 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_78 = __VLS_asFunctionalComponent(__VLS_77, new __VLS_77({
        label: "下一步审批人",
        prop: "assigneeMap",
    }));
    const __VLS_79 = __VLS_78({
        label: "下一步审批人",
        prop: "assigneeMap",
    }, ...__VLS_functionalComponentArgsRest(__VLS_78));
    const { default: __VLS_82 } = __VLS_80.slots;
    for (const [item, index] of __VLS_getVForSourceType((__VLS_ctx.nestNodeList))) {
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            key: (index),
            ...{ style: {} },
        });
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        (item.nodeName);
        if (false) {
            const __VLS_83 = {}.ElInput;
            /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
            // @ts-ignore
            ElInput;
            // @ts-ignore
            const __VLS_84 = __VLS_asFunctionalComponent(__VLS_83, new __VLS_83({
                modelValue: (__VLS_ctx.form.assigneeMap[item.nodeCode]),
            }));
            const __VLS_85 = __VLS_84({
                modelValue: (__VLS_ctx.form.assigneeMap[item.nodeCode]),
            }, ...__VLS_functionalComponentArgsRest(__VLS_84));
            // @ts-ignore
            [form, buttonObj, nestNodeList, nestNodeList, nestNodeList,];
        }
        const __VLS_89 = {}.ElInput;
        /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
        // @ts-ignore
        ElInput;
        // @ts-ignore
        const __VLS_90 = __VLS_asFunctionalComponent(__VLS_89, new __VLS_89({
            placeholder: "请选择审批人",
            readonly: true,
            modelValue: (__VLS_ctx.nickName[item.nodeCode]),
        }));
        const __VLS_91 = __VLS_90({
            placeholder: "请选择审批人",
            readonly: true,
            modelValue: (__VLS_ctx.nickName[item.nodeCode]),
        }, ...__VLS_functionalComponentArgsRest(__VLS_90));
        const { default: __VLS_94 } = __VLS_92.slots;
        {
            const { append: __VLS_95 } = __VLS_92.slots;
            const __VLS_96 = {}.ElButton;
            /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
            // @ts-ignore
            ElButton;
            // @ts-ignore
            const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
                ...{ 'onClick': {} },
                icon: "search",
            }));
            const __VLS_98 = __VLS_97({
                ...{ 'onClick': {} },
                icon: "search",
            }, ...__VLS_functionalComponentArgsRest(__VLS_97));
            let __VLS_101;
            const __VLS_102 = ({ click: {} },
                { onClick: (...[$event]) => {
                        if (!(__VLS_ctx.buttonObj.pop && __VLS_ctx.nestNodeList && __VLS_ctx.nestNodeList.length > 0))
                            return;
                        __VLS_ctx.choosePeople(item);
                        // @ts-ignore
                        [nickName, choosePeople,];
                    } });
            const { default: __VLS_103 } = __VLS_99.slots;
            // @ts-ignore
            [];
            var __VLS_99;
            var __VLS_100;
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_92;
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_80;
}
if (__VLS_ctx.task.flowStatus === 'waiting') {
    const __VLS_104 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
        label: "审批意见",
    }));
    const __VLS_106 = __VLS_105({
        label: "审批意见",
    }, ...__VLS_functionalComponentArgsRest(__VLS_105));
    const { default: __VLS_109 } = __VLS_107.slots;
    const __VLS_110 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
        modelValue: (__VLS_ctx.form.message),
        type: "textarea",
        resize: "none",
    }));
    const __VLS_112 = __VLS_111({
        modelValue: (__VLS_ctx.form.message),
        type: "textarea",
        resize: "none",
    }, ...__VLS_functionalComponentArgsRest(__VLS_111));
    // @ts-ignore
    [form, task,];
    // @ts-ignore
    [];
    var __VLS_107;
}
// @ts-ignore
[];
var __VLS_10;
{
    const { footer: __VLS_116 } = __VLS_3.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_117 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.buttonDisabled),
        type: "primary",
    }));
    const __VLS_119 = __VLS_118({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.buttonDisabled),
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_118));
    let __VLS_122;
    const __VLS_123 = ({ click: {} },
        { onClick: (__VLS_ctx.handleCompleteTask) });
    const { default: __VLS_124 } = __VLS_120.slots;
    // @ts-ignore
    [buttonDisabled, handleCompleteTask,];
    var __VLS_120;
    var __VLS_121;
    if (__VLS_ctx.task.flowStatus === 'waiting' && __VLS_ctx.buttonObj.trust) {
        const __VLS_125 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_127 = __VLS_126({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_126));
        let __VLS_130;
        const __VLS_131 = ({ click: {} },
            { onClick: (__VLS_ctx.openDelegateTask) });
        const { default: __VLS_132 } = __VLS_128.slots;
        // @ts-ignore
        [buttonObj, task, buttonDisabled, openDelegateTask,];
        var __VLS_128;
        var __VLS_129;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && __VLS_ctx.buttonObj.transfer) {
        const __VLS_133 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_134 = __VLS_asFunctionalComponent(__VLS_133, new __VLS_133({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_135 = __VLS_134({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_134));
        let __VLS_138;
        const __VLS_139 = ({ click: {} },
            { onClick: (__VLS_ctx.openTransferTask) });
        const { default: __VLS_140 } = __VLS_136.slots;
        // @ts-ignore
        [buttonObj, task, buttonDisabled, openTransferTask,];
        var __VLS_136;
        var __VLS_137;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && Number(__VLS_ctx.task.nodeRatio) > 0 && __VLS_ctx.buttonObj.addSign) {
        const __VLS_141 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_142 = __VLS_asFunctionalComponent(__VLS_141, new __VLS_141({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_143 = __VLS_142({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_142));
        let __VLS_146;
        const __VLS_147 = ({ click: {} },
            { onClick: (__VLS_ctx.openMultiInstanceUser) });
        const { default: __VLS_148 } = __VLS_144.slots;
        // @ts-ignore
        [buttonObj, task, task, buttonDisabled, openMultiInstanceUser,];
        var __VLS_144;
        var __VLS_145;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && Number(__VLS_ctx.task.nodeRatio) > 0 && __VLS_ctx.buttonObj.subSign) {
        const __VLS_149 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_150 = __VLS_asFunctionalComponent(__VLS_149, new __VLS_149({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }));
        const __VLS_151 = __VLS_150({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_150));
        let __VLS_154;
        const __VLS_155 = ({ click: {} },
            { onClick: (__VLS_ctx.handleTaskUser) });
        const { default: __VLS_156 } = __VLS_152.slots;
        // @ts-ignore
        [buttonObj, task, task, buttonDisabled, handleTaskUser,];
        var __VLS_152;
        var __VLS_153;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && __VLS_ctx.buttonObj.termination) {
        const __VLS_157 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_158 = __VLS_asFunctionalComponent(__VLS_157, new __VLS_157({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "danger",
        }));
        const __VLS_159 = __VLS_158({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_158));
        let __VLS_162;
        const __VLS_163 = ({ click: {} },
            { onClick: (__VLS_ctx.handleTerminationTask) });
        const { default: __VLS_164 } = __VLS_160.slots;
        // @ts-ignore
        [buttonObj, task, buttonDisabled, handleTerminationTask,];
        var __VLS_160;
        var __VLS_161;
    }
    if (__VLS_ctx.task.flowStatus === 'waiting' && __VLS_ctx.buttonObj.back) {
        const __VLS_165 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_166 = __VLS_asFunctionalComponent(__VLS_165, new __VLS_165({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "danger",
        }));
        const __VLS_167 = __VLS_166({
            ...{ 'onClick': {} },
            disabled: (__VLS_ctx.buttonDisabled),
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_166));
        let __VLS_170;
        const __VLS_171 = ({ click: {} },
            { onClick: (__VLS_ctx.handleBackProcessOpen) });
        const { default: __VLS_172 } = __VLS_168.slots;
        // @ts-ignore
        [buttonObj, task, buttonDisabled, handleBackProcessOpen,];
        var __VLS_168;
        var __VLS_169;
    }
    const __VLS_173 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_174 = __VLS_asFunctionalComponent(__VLS_173, new __VLS_173({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.buttonDisabled),
    }));
    const __VLS_175 = __VLS_174({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.buttonDisabled),
    }, ...__VLS_functionalComponentArgsRest(__VLS_174));
    let __VLS_178;
    const __VLS_179 = ({ click: {} },
        { onClick: (__VLS_ctx.cancel) });
    const { default: __VLS_180 } = __VLS_176.slots;
    // @ts-ignore
    [cancel, buttonDisabled,];
    var __VLS_176;
    var __VLS_177;
    // @ts-ignore
    [];
}
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_181 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectCopyRef",
    multiple: (true),
    data: (__VLS_ctx.selectCopyUserIds),
}));
const __VLS_182 = __VLS_181({
    ...{ 'onConfirmCallBack': {} },
    ref: "userSelectCopyRef",
    multiple: (true),
    data: (__VLS_ctx.selectCopyUserIds),
}, ...__VLS_functionalComponentArgsRest(__VLS_181));
let __VLS_185;
const __VLS_186 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.userSelectCopyCallBack) });
var __VLS_187 = {};
// @ts-ignore
[selectCopyUserIds, userSelectCopyCallBack,];
var __VLS_183;
var __VLS_184;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_190 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "transferTaskRef",
    multiple: (false),
}));
const __VLS_191 = __VLS_190({
    ...{ 'onConfirmCallBack': {} },
    ref: "transferTaskRef",
    multiple: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_190));
let __VLS_194;
const __VLS_195 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.handleTransferTask) });
var __VLS_196 = {};
// @ts-ignore
[handleTransferTask,];
var __VLS_192;
var __VLS_193;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_199 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "delegateTaskRef",
    multiple: (false),
}));
const __VLS_200 = __VLS_199({
    ...{ 'onConfirmCallBack': {} },
    ref: "delegateTaskRef",
    multiple: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_199));
let __VLS_203;
const __VLS_204 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.handleDelegateTask) });
var __VLS_205 = {};
// @ts-ignore
[handleDelegateTask,];
var __VLS_201;
var __VLS_202;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_208 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "multiInstanceUserRef",
    multiple: (true),
}));
const __VLS_209 = __VLS_208({
    ...{ 'onConfirmCallBack': {} },
    ref: "multiInstanceUserRef",
    multiple: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_208));
let __VLS_212;
const __VLS_213 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.addMultiInstanceUser) });
var __VLS_214 = {};
// @ts-ignore
[addMultiInstanceUser,];
var __VLS_210;
var __VLS_211;
/** @type {[typeof UserSelect, typeof UserSelect, ]} */ ;
// @ts-ignore
UserSelect;
// @ts-ignore
const __VLS_217 = __VLS_asFunctionalComponent(UserSelect, new UserSelect({
    ...{ 'onConfirmCallBack': {} },
    ref: "porUserRef",
    data: (__VLS_ctx.form.assigneeMap[__VLS_ctx.nodeCode]),
    multiple: (true),
    userIds: (__VLS_ctx.popUserIds),
}));
const __VLS_218 = __VLS_217({
    ...{ 'onConfirmCallBack': {} },
    ref: "porUserRef",
    data: (__VLS_ctx.form.assigneeMap[__VLS_ctx.nodeCode]),
    multiple: (true),
    userIds: (__VLS_ctx.popUserIds),
}, ...__VLS_functionalComponentArgsRest(__VLS_217));
let __VLS_221;
const __VLS_222 = ({ confirmCallBack: {} },
    { onConfirmCallBack: (__VLS_ctx.handlePopUser) });
var __VLS_223 = {};
// @ts-ignore
[form, nodeCode, popUserIds, handlePopUser,];
var __VLS_219;
var __VLS_220;
const __VLS_226 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_227 = __VLS_asFunctionalComponent(__VLS_226, new __VLS_226({
    modelValue: (__VLS_ctx.backVisible),
    draggable: true,
    title: "驳回",
    width: "40%",
    closeOnClickModal: (false),
}));
const __VLS_228 = __VLS_227({
    modelValue: (__VLS_ctx.backVisible),
    draggable: true,
    title: "驳回",
    width: "40%",
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_227));
const { default: __VLS_231 } = __VLS_229.slots;
if (__VLS_ctx.task.flowStatus === 'waiting') {
    const __VLS_232 = {}.ElForm;
    /** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
    // @ts-ignore
    ElForm;
    // @ts-ignore
    const __VLS_233 = __VLS_asFunctionalComponent(__VLS_232, new __VLS_232({
        model: (__VLS_ctx.backForm),
        labelWidth: "120px",
    }));
    const __VLS_234 = __VLS_233({
        model: (__VLS_ctx.backForm),
        labelWidth: "120px",
    }, ...__VLS_functionalComponentArgsRest(__VLS_233));
    __VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.backLoading) }, null, null);
    const { default: __VLS_237 } = __VLS_235.slots;
    const __VLS_238 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_239 = __VLS_asFunctionalComponent(__VLS_238, new __VLS_238({
        label: "驳回节点",
    }));
    const __VLS_240 = __VLS_239({
        label: "驳回节点",
    }, ...__VLS_functionalComponentArgsRest(__VLS_239));
    const { default: __VLS_243 } = __VLS_241.slots;
    const __VLS_244 = {}.ElSelect;
    /** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
    // @ts-ignore
    ElSelect;
    // @ts-ignore
    const __VLS_245 = __VLS_asFunctionalComponent(__VLS_244, new __VLS_244({
        modelValue: (__VLS_ctx.backForm.nodeCode),
        clearable: true,
        placeholder: "请选择",
        ...{ style: {} },
    }));
    const __VLS_246 = __VLS_245({
        modelValue: (__VLS_ctx.backForm.nodeCode),
        clearable: true,
        placeholder: "请选择",
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_245));
    const { default: __VLS_249 } = __VLS_247.slots;
    for (const [item] of __VLS_getVForSourceType((__VLS_ctx.taskNodeList))) {
        const __VLS_250 = {}.ElOption;
        /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
        // @ts-ignore
        ElOption;
        // @ts-ignore
        const __VLS_251 = __VLS_asFunctionalComponent(__VLS_250, new __VLS_250({
            key: (item.nodeCode),
            label: (item.nodeName),
            value: (item.nodeCode),
        }));
        const __VLS_252 = __VLS_251({
            key: (item.nodeCode),
            label: (item.nodeName),
            value: (item.nodeCode),
        }, ...__VLS_functionalComponentArgsRest(__VLS_251));
        // @ts-ignore
        [vLoading, task, backVisible, backForm, backForm, backLoading, taskNodeList,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_247;
    // @ts-ignore
    [];
    var __VLS_241;
    const __VLS_256 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_257 = __VLS_asFunctionalComponent(__VLS_256, new __VLS_256({
        label: "消息提醒",
    }));
    const __VLS_258 = __VLS_257({
        label: "消息提醒",
    }, ...__VLS_functionalComponentArgsRest(__VLS_257));
    const { default: __VLS_261 } = __VLS_259.slots;
    const __VLS_262 = {}.ElCheckboxGroup;
    /** @type {[typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, ]} */ ;
    // @ts-ignore
    ElCheckboxGroup;
    // @ts-ignore
    const __VLS_263 = __VLS_asFunctionalComponent(__VLS_262, new __VLS_262({
        modelValue: (__VLS_ctx.backForm.messageType),
    }));
    const __VLS_264 = __VLS_263({
        modelValue: (__VLS_ctx.backForm.messageType),
    }, ...__VLS_functionalComponentArgsRest(__VLS_263));
    const { default: __VLS_267 } = __VLS_265.slots;
    const __VLS_268 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_269 = __VLS_asFunctionalComponent(__VLS_268, new __VLS_268({
        label: "1",
        name: "type",
        disabled: true,
    }));
    const __VLS_270 = __VLS_269({
        label: "1",
        name: "type",
        disabled: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_269));
    const { default: __VLS_273 } = __VLS_271.slots;
    // @ts-ignore
    [backForm,];
    var __VLS_271;
    const __VLS_274 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_275 = __VLS_asFunctionalComponent(__VLS_274, new __VLS_274({
        label: "2",
        name: "type",
    }));
    const __VLS_276 = __VLS_275({
        label: "2",
        name: "type",
    }, ...__VLS_functionalComponentArgsRest(__VLS_275));
    const { default: __VLS_279 } = __VLS_277.slots;
    // @ts-ignore
    [];
    var __VLS_277;
    const __VLS_280 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_281 = __VLS_asFunctionalComponent(__VLS_280, new __VLS_280({
        label: "3",
        name: "type",
    }));
    const __VLS_282 = __VLS_281({
        label: "3",
        name: "type",
    }, ...__VLS_functionalComponentArgsRest(__VLS_281));
    const { default: __VLS_285 } = __VLS_283.slots;
    // @ts-ignore
    [];
    var __VLS_283;
    // @ts-ignore
    [];
    var __VLS_265;
    // @ts-ignore
    [];
    var __VLS_259;
    if (__VLS_ctx.task.flowStatus === 'waiting') {
        const __VLS_286 = {}.ElFormItem;
        /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
        // @ts-ignore
        ElFormItem;
        // @ts-ignore
        const __VLS_287 = __VLS_asFunctionalComponent(__VLS_286, new __VLS_286({
            label: "附件",
        }));
        const __VLS_288 = __VLS_287({
            label: "附件",
        }, ...__VLS_functionalComponentArgsRest(__VLS_287));
        const { default: __VLS_291 } = __VLS_289.slots;
        const __VLS_292 = {}.fileUpload;
        /** @type {[typeof ___VLS_components.FileUpload, typeof ___VLS_components.fileUpload, ]} */ ;
        // @ts-ignore
        FileUpload;
        // @ts-ignore
        const __VLS_293 = __VLS_asFunctionalComponent(__VLS_292, new __VLS_292({
            modelValue: (__VLS_ctx.backForm.fileId),
            fileType: (['png', 'jpg', 'jpeg', 'doc', 'docx', 'xlsx', 'xls', 'ppt', 'txt', 'pdf']),
            fileSize: (20),
        }));
        const __VLS_294 = __VLS_293({
            modelValue: (__VLS_ctx.backForm.fileId),
            fileType: (['png', 'jpg', 'jpeg', 'doc', 'docx', 'xlsx', 'xls', 'ppt', 'txt', 'pdf']),
            fileSize: (20),
        }, ...__VLS_functionalComponentArgsRest(__VLS_293));
        // @ts-ignore
        [task, backForm,];
        // @ts-ignore
        [];
        var __VLS_289;
    }
    const __VLS_298 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_299 = __VLS_asFunctionalComponent(__VLS_298, new __VLS_298({
        label: "审批意见",
    }));
    const __VLS_300 = __VLS_299({
        label: "审批意见",
    }, ...__VLS_functionalComponentArgsRest(__VLS_299));
    const { default: __VLS_303 } = __VLS_301.slots;
    const __VLS_304 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_305 = __VLS_asFunctionalComponent(__VLS_304, new __VLS_304({
        modelValue: (__VLS_ctx.backForm.message),
        type: "textarea",
        resize: "none",
    }));
    const __VLS_306 = __VLS_305({
        modelValue: (__VLS_ctx.backForm.message),
        type: "textarea",
        resize: "none",
    }, ...__VLS_functionalComponentArgsRest(__VLS_305));
    // @ts-ignore
    [backForm,];
    // @ts-ignore
    [];
    var __VLS_301;
    // @ts-ignore
    [];
    var __VLS_235;
}
{
    const { footer: __VLS_310 } = __VLS_229.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
        ...{ style: {} },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_311 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_312 = __VLS_asFunctionalComponent(__VLS_311, new __VLS_311({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.backButtonDisabled),
        type: "primary",
    }));
    const __VLS_313 = __VLS_312({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.backButtonDisabled),
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_312));
    let __VLS_316;
    const __VLS_317 = ({ click: {} },
        { onClick: (__VLS_ctx.handleBackProcess) });
    const { default: __VLS_318 } = __VLS_314.slots;
    // @ts-ignore
    [backButtonDisabled, handleBackProcess,];
    var __VLS_314;
    var __VLS_315;
    const __VLS_319 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_320 = __VLS_asFunctionalComponent(__VLS_319, new __VLS_319({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.backButtonDisabled),
    }));
    const __VLS_321 = __VLS_320({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.backButtonDisabled),
    }, ...__VLS_functionalComponentArgsRest(__VLS_320));
    let __VLS_324;
    const __VLS_325 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.backVisible = false;
                // @ts-ignore
                [backVisible, backButtonDisabled,];
            } });
    const { default: __VLS_326 } = __VLS_322.slots;
    // @ts-ignore
    [];
    var __VLS_322;
    var __VLS_323;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_229;
const __VLS_327 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_328 = __VLS_asFunctionalComponent(__VLS_327, new __VLS_327({
    modelValue: (__VLS_ctx.deleteSignatureVisible),
    draggable: true,
    title: "减签人员",
    width: "700px",
    height: "400px",
    appendToBody: true,
    closeOnClickModal: (false),
}));
const __VLS_329 = __VLS_328({
    modelValue: (__VLS_ctx.deleteSignatureVisible),
    draggable: true,
    title: "减签人员",
    width: "700px",
    height: "400px",
    appendToBody: true,
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_328));
const { default: __VLS_332 } = __VLS_330.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
const __VLS_333 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_334 = __VLS_asFunctionalComponent(__VLS_333, new __VLS_333({
    data: (__VLS_ctx.deleteUserList),
    border: true,
}));
const __VLS_335 = __VLS_334({
    data: (__VLS_ctx.deleteUserList),
    border: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_334));
const { default: __VLS_338 } = __VLS_336.slots;
const __VLS_339 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_340 = __VLS_asFunctionalComponent(__VLS_339, new __VLS_339({
    prop: "nodeName",
    label: "任务名称",
}));
const __VLS_341 = __VLS_340({
    prop: "nodeName",
    label: "任务名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_340));
// @ts-ignore
[deleteSignatureVisible, deleteUserList,];
const __VLS_345 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_346 = __VLS_asFunctionalComponent(__VLS_345, new __VLS_345({
    prop: "nickName",
    label: "办理人",
}));
const __VLS_347 = __VLS_346({
    prop: "nickName",
    label: "办理人",
}, ...__VLS_functionalComponentArgsRest(__VLS_346));
// @ts-ignore
[];
const __VLS_351 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_352 = __VLS_asFunctionalComponent(__VLS_351, new __VLS_351({
    label: "操作",
    align: "center",
    width: "160",
}));
const __VLS_353 = __VLS_352({
    label: "操作",
    align: "center",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_352));
const { default: __VLS_356 } = __VLS_354.slots;
{
    const { default: __VLS_357 } = __VLS_354.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_357);
    const __VLS_358 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_359 = __VLS_asFunctionalComponent(__VLS_358, new __VLS_358({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        icon: "Delete",
    }));
    const __VLS_360 = __VLS_359({
        ...{ 'onClick': {} },
        type: "danger",
        size: "small",
        icon: "Delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_359));
    let __VLS_363;
    const __VLS_364 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.deleteMultiInstanceUser(scope.row);
                // @ts-ignore
                [deleteMultiInstanceUser,];
            } });
    const { default: __VLS_365 } = __VLS_361.slots;
    // @ts-ignore
    [];
    var __VLS_361;
    var __VLS_362;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_354;
// @ts-ignore
[];
var __VLS_336;
// @ts-ignore
[];
var __VLS_330;
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
var __VLS_188 = __VLS_187, __VLS_197 = __VLS_196, __VLS_206 = __VLS_205, __VLS_215 = __VLS_214, __VLS_224 = __VLS_223;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
    props: {
        taskVariables: {
            type: Object,
            default: () => { }
        }
    },
});
export default {};
