import { addLeave, getLeave, submitAndFlowStart, updateLeave } from '@/api/workflow/leave';
import { startWorkFlow } from '@/api/workflow/task';
import SubmitVerify from '@/components/Process/submitVerify.vue';
import ApprovalRecord from '@/components/Process/approvalRecord.vue';
import ApprovalButton from '@/components/Process/approvalButton.vue';
const { proxy } = getCurrentInstance();
const buttonLoading = ref(false);
const loading = ref(true);
const leaveTime = ref([]);
//路由参数
const routeParams = ref({});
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
const flowCodeOptions = [
    {
        value: 'leave1',
        label: '请假申请-普通'
    },
    {
        value: 'leave2',
        label: '请假申请-排他网关'
    },
    {
        value: 'leave3',
        label: '请假申请-并行网关'
    },
    {
        value: 'leave4',
        label: '请假申请-会签'
    },
    {
        value: 'leave5',
        label: '请假申请-并行会签网关'
    },
    {
        value: 'leave6',
        label: '请假申请-排他并行会签'
    }
];
// 自定义流程可不选择 直接填写flowCode 例如 'leave1'
const flowCode = ref('leave1');
//提交组件
const submitVerifyRef = ref();
//审批记录组件
const approvalRecordRef = ref();
const leaveFormRef = ref();
const submitFormData = ref({
    businessId: '',
    flowCode: '',
    variables: {},
    bizExt: {}
});
const taskVariables = ref({});
const bizExt = ref({});
const initFormData = {
    id: undefined,
    leaveType: undefined,
    startDate: undefined,
    endDate: undefined,
    leaveDays: undefined,
    remark: undefined,
    status: undefined
};
const data = reactive({
    form: { ...initFormData },
    queryParams: {
        pageNum: 1,
        pageSize: 10,
        startLeaveDays: undefined,
        endLeaveDays: undefined
    },
    rules: {
        id: [{ required: true, message: '主键不能为空', trigger: 'blur' }],
        leaveType: [{ required: true, message: '请假类型不能为空', trigger: 'blur' }],
        leaveTime: [{ required: true, message: '请假时间不能为空', trigger: 'blur' }],
        leaveDays: [{ required: true, message: '请假天数不能为空', trigger: 'blur' }]
    }
});
const { form, rules } = toRefs(data);
/** 表单重置 */
const reset = () => {
    form.value = { ...initFormData };
    leaveTime.value = [];
    leaveFormRef.value?.resetFields();
};
const changeLeaveTime = () => {
    const startDate = new Date(leaveTime.value[0]).getTime();
    const endDate = new Date(leaveTime.value[1]).getTime();
    const diffInMilliseconds = endDate - startDate;
    form.value.leaveDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24)) + 1;
};
/** 获取详情 */
const getInfo = () => {
    loading.value = true;
    buttonLoading.value = false;
    nextTick(async () => {
        const res = await getLeave(routeParams.value.id);
        Object.assign(form.value, res.data);
        leaveTime.value = [];
        leaveTime.value.push(form.value.startDate);
        leaveTime.value.push(form.value.endDate);
        loading.value = false;
        buttonLoading.value = false;
    });
};
/** 提交按钮 */
const submitForm = (status, mode) => {
    if (leaveTime.value.length === 0) {
        proxy?.$modal.msgError('请假时间不能为空');
        return;
    }
    try {
        leaveFormRef.value?.validate(async (valid) => {
            form.value.startDate = leaveTime.value[0];
            form.value.endDate = leaveTime.value[1];
            if (valid) {
                buttonLoading.value = true;
                // 设置后端发起和不等于草稿状态 直接走流程发起
                if (mode && status != 'draft') {
                    const res = await submitAndFlowStart(form.value).finally(() => (buttonLoading.value = false));
                    form.value = res.data;
                    buttonLoading.value = false;
                    proxy?.$modal.msgSuccess('操作成功');
                    proxy.$tab.closePage(proxy.$route);
                    proxy.$router.go(-1);
                }
                else {
                    let res;
                    if (form.value.id) {
                        res = await updateLeave(form.value).finally(() => (buttonLoading.value = false));
                    }
                    else {
                        res = await addLeave(form.value).finally(() => (buttonLoading.value = false));
                    }
                    form.value = res.data;
                    if (status === 'draft') {
                        buttonLoading.value = false;
                        proxy?.$modal.msgSuccess('暂存成功');
                        proxy.$tab.closePage(proxy.$route);
                        proxy.$router.go(-1);
                    }
                    else {
                        await handleStartWorkFlow(res.data);
                    }
                }
            }
        });
    }
    finally {
        buttonLoading.value = false;
    }
};
//提交申请
const handleStartWorkFlow = async (data) => {
    try {
        submitFormData.value.flowCode = flowCode.value;
        submitFormData.value.businessId = data.id;
        //流程变量
        taskVariables.value = {
            // leave2/6 使用的流程变量
            leaveDays: data.leaveDays,
            // leave4/5 使用的流程变量
            userList: ['1', '3', '4']
        };
        //流程实例业务扩展字段
        bizExt.value = {
            businessTitle: '请假申请',
            businessCode: data.applyCode
        };
        submitFormData.value.variables = taskVariables.value;
        submitFormData.value.bizExt = bizExt.value;
        const resp = await startWorkFlow(submitFormData.value);
        if (submitVerifyRef.value) {
            buttonLoading.value = false;
            submitVerifyRef.value.openDialog(resp.data.taskId);
        }
    }
    finally {
        buttonLoading.value = false;
    }
};
//审批记录
const handleApprovalRecord = () => {
    approvalRecordRef.value.init(form.value.id);
};
//提交回调
const submitCallback = async () => {
    await proxy.$tab.closePage(proxy.$route);
    proxy.$router.go(-1);
};
//审批
const approvalVerifyOpen = async () => {
    submitVerifyRef.value.openDialog(routeParams.value.taskId);
};
onMounted(() => {
    nextTick(async () => {
        routeParams.value = proxy.$route.query;
        reset();
        loading.value = false;
        if (routeParams.value.type === 'update' || routeParams.value.type === 'view' || routeParams.value.type === 'approval') {
            getInfo();
        }
    });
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
const __VLS_0 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    shadow: "never",
}));
const __VLS_2 = __VLS_1({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
/** @type {[typeof ApprovalButton, ]} */ ;
// @ts-ignore
ApprovalButton;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(ApprovalButton, new ApprovalButton({
    ...{ 'onSubmitForm': {} },
    ...{ 'onApprovalVerifyOpen': {} },
    ...{ 'onHandleApprovalRecord': {} },
    buttonLoading: (__VLS_ctx.buttonLoading),
    id: (__VLS_ctx.form.id),
    status: (__VLS_ctx.form.status),
    pageType: (__VLS_ctx.routeParams.type),
    mode: (false),
}));
const __VLS_7 = __VLS_6({
    ...{ 'onSubmitForm': {} },
    ...{ 'onApprovalVerifyOpen': {} },
    ...{ 'onHandleApprovalRecord': {} },
    buttonLoading: (__VLS_ctx.buttonLoading),
    id: (__VLS_ctx.form.id),
    status: (__VLS_ctx.form.status),
    pageType: (__VLS_ctx.routeParams.type),
    mode: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
let __VLS_10;
const __VLS_11 = ({ submitForm: {} },
    { onSubmitForm: (__VLS_ctx.submitForm) });
const __VLS_12 = ({ approvalVerifyOpen: {} },
    { onApprovalVerifyOpen: (__VLS_ctx.approvalVerifyOpen) });
const __VLS_13 = ({ handleApprovalRecord: {} },
    { onHandleApprovalRecord: (__VLS_ctx.handleApprovalRecord) });
// @ts-ignore
[buttonLoading, form, form, routeParams, submitForm, approvalVerifyOpen, handleApprovalRecord,];
var __VLS_8;
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_15 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    shadow: "never",
    ...{ style: {} },
}));
const __VLS_17 = __VLS_16({
    shadow: "never",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
const { default: __VLS_20 } = __VLS_18.slots;
const __VLS_21 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
    ref: "leaveFormRef",
    disabled: (__VLS_ctx.routeParams.type === 'view'),
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "80px",
}));
const __VLS_23 = __VLS_22({
    ref: "leaveFormRef",
    disabled: (__VLS_ctx.routeParams.type === 'view'),
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "80px",
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_26 = {};
const { default: __VLS_28 } = __VLS_24.slots;
if (__VLS_ctx.routeParams.type === 'add') {
    const __VLS_29 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_30 = __VLS_asFunctionalComponent(__VLS_29, new __VLS_29({
        label: "流程定义",
    }));
    const __VLS_31 = __VLS_30({
        label: "流程定义",
    }, ...__VLS_functionalComponentArgsRest(__VLS_30));
    const { default: __VLS_34 } = __VLS_32.slots;
    const __VLS_35 = {}.ElSelect;
    /** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
    // @ts-ignore
    ElSelect;
    // @ts-ignore
    const __VLS_36 = __VLS_asFunctionalComponent(__VLS_35, new __VLS_35({
        modelValue: (__VLS_ctx.flowCode),
        placeholder: "选择流程定义",
        ...{ style: {} },
    }));
    const __VLS_37 = __VLS_36({
        modelValue: (__VLS_ctx.flowCode),
        placeholder: "选择流程定义",
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_36));
    const { default: __VLS_40 } = __VLS_38.slots;
    for (const [item] of __VLS_getVForSourceType((__VLS_ctx.flowCodeOptions))) {
        const __VLS_41 = {}.ElOption;
        /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
        // @ts-ignore
        ElOption;
        // @ts-ignore
        const __VLS_42 = __VLS_asFunctionalComponent(__VLS_41, new __VLS_41({
            key: (item.value),
            label: (item.label),
            value: (item.value),
        }));
        const __VLS_43 = __VLS_42({
            key: (item.value),
            label: (item.label),
            value: (item.value),
        }, ...__VLS_functionalComponentArgsRest(__VLS_42));
        // @ts-ignore
        [form, routeParams, routeParams, rules, vLoading, loading, flowCode, flowCodeOptions,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    var __VLS_38;
    // @ts-ignore
    [];
    var __VLS_32;
}
const __VLS_47 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_48 = __VLS_asFunctionalComponent(__VLS_47, new __VLS_47({
    label: "请假类型",
    prop: "leaveType",
}));
const __VLS_49 = __VLS_48({
    label: "请假类型",
    prop: "leaveType",
}, ...__VLS_functionalComponentArgsRest(__VLS_48));
const { default: __VLS_52 } = __VLS_50.slots;
const __VLS_53 = {}.ElSelect;
/** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
// @ts-ignore
ElSelect;
// @ts-ignore
const __VLS_54 = __VLS_asFunctionalComponent(__VLS_53, new __VLS_53({
    modelValue: (__VLS_ctx.form.leaveType),
    placeholder: "请选择请假类型",
    ...{ style: {} },
}));
const __VLS_55 = __VLS_54({
    modelValue: (__VLS_ctx.form.leaveType),
    placeholder: "请选择请假类型",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_54));
const { default: __VLS_58 } = __VLS_56.slots;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.options))) {
    const __VLS_59 = {}.ElOption;
    /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
    // @ts-ignore
    ElOption;
    // @ts-ignore
    const __VLS_60 = __VLS_asFunctionalComponent(__VLS_59, new __VLS_59({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }));
    const __VLS_61 = __VLS_60({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_60));
    // @ts-ignore
    [form, options,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_56;
// @ts-ignore
[];
var __VLS_50;
const __VLS_65 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_66 = __VLS_asFunctionalComponent(__VLS_65, new __VLS_65({
    label: "请假时间",
    required: true,
}));
const __VLS_67 = __VLS_66({
    label: "请假时间",
    required: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_66));
const { default: __VLS_70 } = __VLS_68.slots;
const __VLS_71 = {}.ElDatePicker;
/** @type {[typeof ___VLS_components.ElDatePicker, typeof ___VLS_components.elDatePicker, ]} */ ;
// @ts-ignore
ElDatePicker;
// @ts-ignore
const __VLS_72 = __VLS_asFunctionalComponent(__VLS_71, new __VLS_71({
    ...{ 'onChange': {} },
    modelValue: (__VLS_ctx.leaveTime),
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    type: "daterange",
    rangeSeparator: "To",
    startPlaceholder: "开始时间",
    endPlaceholder: "结束时间",
    defaultTime: ([new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 1, 1, 23, 59, 59)]),
}));
const __VLS_73 = __VLS_72({
    ...{ 'onChange': {} },
    modelValue: (__VLS_ctx.leaveTime),
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    type: "daterange",
    rangeSeparator: "To",
    startPlaceholder: "开始时间",
    endPlaceholder: "结束时间",
    defaultTime: ([new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 1, 1, 23, 59, 59)]),
}, ...__VLS_functionalComponentArgsRest(__VLS_72));
let __VLS_76;
const __VLS_77 = ({ change: {} },
    { onChange: (...[$event]) => {
            __VLS_ctx.changeLeaveTime();
            // @ts-ignore
            [leaveTime, changeLeaveTime,];
        } });
// @ts-ignore
[];
var __VLS_74;
var __VLS_75;
// @ts-ignore
[];
var __VLS_68;
const __VLS_79 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_80 = __VLS_asFunctionalComponent(__VLS_79, new __VLS_79({
    label: "请假天数",
    prop: "leaveDays",
}));
const __VLS_81 = __VLS_80({
    label: "请假天数",
    prop: "leaveDays",
}, ...__VLS_functionalComponentArgsRest(__VLS_80));
const { default: __VLS_84 } = __VLS_82.slots;
const __VLS_85 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_86 = __VLS_asFunctionalComponent(__VLS_85, new __VLS_85({
    modelValue: (__VLS_ctx.form.leaveDays),
    disabled: true,
    type: "number",
    placeholder: "请输入请假天数",
}));
const __VLS_87 = __VLS_86({
    modelValue: (__VLS_ctx.form.leaveDays),
    disabled: true,
    type: "number",
    placeholder: "请输入请假天数",
}, ...__VLS_functionalComponentArgsRest(__VLS_86));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_82;
const __VLS_91 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
    label: "请假原因",
    prop: "remark",
}));
const __VLS_93 = __VLS_92({
    label: "请假原因",
    prop: "remark",
}, ...__VLS_functionalComponentArgsRest(__VLS_92));
const { default: __VLS_96 } = __VLS_94.slots;
const __VLS_97 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({
    modelValue: (__VLS_ctx.form.remark),
    type: "textarea",
    rows: (3),
    placeholder: "请输入请假原因",
}));
const __VLS_99 = __VLS_98({
    modelValue: (__VLS_ctx.form.remark),
    type: "textarea",
    rows: (3),
    placeholder: "请输入请假原因",
}, ...__VLS_functionalComponentArgsRest(__VLS_98));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_94;
// @ts-ignore
[];
var __VLS_24;
// @ts-ignore
[];
var __VLS_18;
/** @type {[typeof SubmitVerify, ]} */ ;
// @ts-ignore
SubmitVerify;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(SubmitVerify, new SubmitVerify({
    ...{ 'onSubmitCallback': {} },
    ref: "submitVerifyRef",
    taskVariables: (__VLS_ctx.taskVariables),
}));
const __VLS_104 = __VLS_103({
    ...{ 'onSubmitCallback': {} },
    ref: "submitVerifyRef",
    taskVariables: (__VLS_ctx.taskVariables),
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
let __VLS_107;
const __VLS_108 = ({ submitCallback: {} },
    { onSubmitCallback: (__VLS_ctx.submitCallback) });
var __VLS_109 = {};
// @ts-ignore
[taskVariables, submitCallback,];
var __VLS_105;
var __VLS_106;
/** @type {[typeof ApprovalRecord, ]} */ ;
// @ts-ignore
ApprovalRecord;
// @ts-ignore
const __VLS_112 = __VLS_asFunctionalComponent(ApprovalRecord, new ApprovalRecord({
    ref: "approvalRecordRef",
}));
const __VLS_113 = __VLS_112({
    ref: "approvalRecordRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_112));
var __VLS_116 = {};
// @ts-ignore
[];
var __VLS_114;
// @ts-ignore
var __VLS_27 = __VLS_26, __VLS_110 = __VLS_109, __VLS_117 = __VLS_116;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
