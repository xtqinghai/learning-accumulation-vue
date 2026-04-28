import { propTypes } from '@/utils/propTypes';
const { proxy } = getCurrentInstance();
const props = defineProps({
    status: propTypes.string.def(''),
    pageType: propTypes.string.def(''),
    buttonLoading: propTypes.bool.def(false),
    id: propTypes.string.def('') || propTypes.number.def(),
    mode: propTypes.bool.def(false)
});
const emits = defineEmits(['submitForm', 'approvalVerifyOpen', 'handleApprovalRecord']);
//暂存，提交
const submitForm = async (type, mode) => {
    emits('submitForm', type, mode);
};
//审批
const approvalVerifyOpen = async () => {
    emits('approvalVerifyOpen');
};
//审批记录
const handleApprovalRecord = () => {
    emits('handleApprovalRecord');
};
//校验提交按钮是否显示
const submitButtonShow = computed(() => {
    return (props.pageType === 'add' ||
        (props.pageType === 'update' && props.status && (props.status === 'draft' || props.status === 'cancel' || props.status === 'back')));
});
//校验审批按钮是否显示
const approvalButtonShow = computed(() => {
    return props.pageType === 'approval' && props.status && props.status === 'waiting';
});
//返回
const goBack = () => {
    proxy.$tab.closePage(proxy.$route);
    proxy.$router.go(-1);
};
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
if (__VLS_ctx.submitButtonShow) {
    const __VLS_0 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        ...{ 'onClick': {} },
        loading: (props.buttonLoading),
        type: "info",
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onClick': {} },
        loading: (props.buttonLoading),
        type: "info",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = ({ click: {} },
        { onClick: (...[$event]) => {
                if (!(__VLS_ctx.submitButtonShow))
                    return;
                __VLS_ctx.submitForm('draft', __VLS_ctx.mode);
                // @ts-ignore
                [submitButtonShow, submitForm, mode,];
            } });
    const { default: __VLS_7 } = __VLS_3.slots;
    // @ts-ignore
    [];
    var __VLS_3;
    var __VLS_4;
}
if (__VLS_ctx.submitButtonShow) {
    const __VLS_8 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        ...{ 'onClick': {} },
        loading: (props.buttonLoading),
        type: "primary",
    }));
    const __VLS_10 = __VLS_9({
        ...{ 'onClick': {} },
        loading: (props.buttonLoading),
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    let __VLS_13;
    const __VLS_14 = ({ click: {} },
        { onClick: (...[$event]) => {
                if (!(__VLS_ctx.submitButtonShow))
                    return;
                __VLS_ctx.submitForm('submit', __VLS_ctx.mode);
                // @ts-ignore
                [submitButtonShow, submitForm, mode,];
            } });
    const { default: __VLS_15 } = __VLS_11.slots;
    // @ts-ignore
    [];
    var __VLS_11;
    var __VLS_12;
}
if (__VLS_ctx.approvalButtonShow) {
    const __VLS_16 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        ...{ 'onClick': {} },
        loading: (props.buttonLoading),
        type: "primary",
    }));
    const __VLS_18 = __VLS_17({
        ...{ 'onClick': {} },
        loading: (props.buttonLoading),
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    let __VLS_21;
    const __VLS_22 = ({ click: {} },
        { onClick: (__VLS_ctx.approvalVerifyOpen) });
    const { default: __VLS_23 } = __VLS_19.slots;
    // @ts-ignore
    [approvalButtonShow, approvalVerifyOpen,];
    var __VLS_19;
    var __VLS_20;
}
if (props.id && props.status !== 'draft') {
    const __VLS_24 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_26 = __VLS_25({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    let __VLS_29;
    const __VLS_30 = ({ click: {} },
        { onClick: (__VLS_ctx.handleApprovalRecord) });
    const { default: __VLS_31 } = __VLS_27.slots;
    // @ts-ignore
    [handleApprovalRecord,];
    var __VLS_27;
    var __VLS_28;
}
var __VLS_32 = {};
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
const __VLS_34 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    ...{ 'onClick': {} },
    ...{ style: {} },
}));
const __VLS_36 = __VLS_35({
    ...{ 'onClick': {} },
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
let __VLS_39;
const __VLS_40 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.goBack();
            // @ts-ignore
            [goBack,];
        } });
const { default: __VLS_41 } = __VLS_37.slots;
// @ts-ignore
[];
var __VLS_37;
var __VLS_38;
// @ts-ignore
var __VLS_33 = __VLS_32;
// @ts-ignore
[];
const __VLS_base = (await import('vue')).defineComponent({
    emits: {},
    props: {
        status: propTypes.string.def(''),
        pageType: propTypes.string.def(''),
        buttonLoading: propTypes.bool.def(false),
        id: propTypes.string.def('') || propTypes.number.def(),
        mode: propTypes.bool.def(false)
    },
});
const __VLS_export = {};
export default {};
