import { ref } from 'vue';
import { ElForm } from 'element-plus';
const { proxy } = getCurrentInstance();
const emits = defineEmits(['submitCallback', 'cancelCallback']);
const props = defineProps({
    title: {
        type: String,
        default: '提示'
    }
});
const ruleFormRef = ref();
//遮罩层
const loading = ref(true);
const visible = ref(false);
const buttonDisabled = ref(true);
const form = ref({
    message: undefined,
    messageType: ['1']
});
const rules = reactive({
    messageType: [
        {
            required: true,
            message: '请选择消息提醒',
            trigger: 'change'
        }
    ],
    message: [
        {
            required: true,
            message: '请输入消息内容',
            trigger: 'blur'
        }
    ]
});
//确认
//打开弹窗
const open = async () => {
    reset();
    visible.value = true;
    loading.value = false;
    buttonDisabled.value = false;
};
//关闭弹窗
const close = async () => {
    reset();
    visible.value = false;
};
const submit = async (formEl) => {
    if (!formEl)
        return;
    await formEl.validate((valid, fields) => {
        if (valid) {
            emits('submitCallback', form.value);
        }
    });
};
//取消
const cancel = async () => {
    visible.value = false;
    buttonDisabled.value = false;
    emits('cancelCallback');
};
//重置
const reset = async () => {
    form.value.taskIdList = [];
    form.value.message = '';
    form.value.messageType = ['1'];
};
/**
 * 对外暴露子组件方法
 */
const __VLS_exposed = {
    open,
    close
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
    title: (props.title),
    width: "50%",
    draggable: true,
    beforeClose: (__VLS_ctx.cancel),
    center: true,
    closeOnClickModal: (false),
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    title: (props.title),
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
    ref: "ruleFormRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "120px",
}));
const __VLS_9 = __VLS_8({
    ref: "ruleFormRef",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    labelWidth: "120px",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
var __VLS_12 = {};
const { default: __VLS_14 } = __VLS_10.slots;
const __VLS_15 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    label: "消息提醒",
    prop: "messageType",
}));
const __VLS_17 = __VLS_16({
    label: "消息提醒",
    prop: "messageType",
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
const { default: __VLS_20 } = __VLS_18.slots;
const __VLS_21 = {}.ElCheckboxGroup;
/** @type {[typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, typeof ___VLS_components.ElCheckboxGroup, typeof ___VLS_components.elCheckboxGroup, ]} */ ;
// @ts-ignore
ElCheckboxGroup;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
    modelValue: (__VLS_ctx.form.messageType),
}));
const __VLS_23 = __VLS_22({
    modelValue: (__VLS_ctx.form.messageType),
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
const { default: __VLS_26 } = __VLS_24.slots;
const __VLS_27 = {}.ElCheckbox;
/** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
// @ts-ignore
ElCheckbox;
// @ts-ignore
const __VLS_28 = __VLS_asFunctionalComponent(__VLS_27, new __VLS_27({
    value: "1",
    name: "type",
    disabled: true,
}));
const __VLS_29 = __VLS_28({
    value: "1",
    name: "type",
    disabled: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_28));
const { default: __VLS_32 } = __VLS_30.slots;
// @ts-ignore
[visible, cancel, form, form, rules, vLoading, loading,];
var __VLS_30;
const __VLS_33 = {}.ElCheckbox;
/** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
// @ts-ignore
ElCheckbox;
// @ts-ignore
const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({
    value: "2",
    name: "type",
}));
const __VLS_35 = __VLS_34({
    value: "2",
    name: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
const { default: __VLS_38 } = __VLS_36.slots;
// @ts-ignore
[];
var __VLS_36;
const __VLS_39 = {}.ElCheckbox;
/** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
// @ts-ignore
ElCheckbox;
// @ts-ignore
const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
    value: "3",
    name: "type",
}));
const __VLS_41 = __VLS_40({
    value: "3",
    name: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
const { default: __VLS_44 } = __VLS_42.slots;
// @ts-ignore
[];
var __VLS_42;
// @ts-ignore
[];
var __VLS_24;
// @ts-ignore
[];
var __VLS_18;
const __VLS_45 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
    label: "消息内容",
    prop: "message",
}));
const __VLS_47 = __VLS_46({
    label: "消息内容",
    prop: "message",
}, ...__VLS_functionalComponentArgsRest(__VLS_46));
const { default: __VLS_50 } = __VLS_48.slots;
const __VLS_51 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({
    modelValue: (__VLS_ctx.form.message),
    type: "textarea",
    resize: "none",
}));
const __VLS_53 = __VLS_52({
    modelValue: (__VLS_ctx.form.message),
    type: "textarea",
    resize: "none",
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_48;
// @ts-ignore
[];
var __VLS_10;
{
    const { footer: __VLS_57 } = __VLS_3.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
        ...{ style: {} },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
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
        { onClick: (...[$event]) => {
                __VLS_ctx.submit(__VLS_ctx.ruleFormRef);
                // @ts-ignore
                [buttonDisabled, submit, ruleFormRef,];
            } });
    const { default: __VLS_65 } = __VLS_61.slots;
    // @ts-ignore
    [];
    var __VLS_61;
    var __VLS_62;
    const __VLS_66 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.buttonDisabled),
    }));
    const __VLS_68 = __VLS_67({
        ...{ 'onClick': {} },
        disabled: (__VLS_ctx.buttonDisabled),
    }, ...__VLS_functionalComponentArgsRest(__VLS_67));
    let __VLS_71;
    const __VLS_72 = ({ click: {} },
        { onClick: (__VLS_ctx.cancel) });
    const { default: __VLS_73 } = __VLS_69.slots;
    // @ts-ignore
    [cancel, buttonDisabled,];
    var __VLS_69;
    var __VLS_70;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
var __VLS_13 = __VLS_12;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
    props: {
        title: {
            type: String,
            default: '提示'
        }
    },
});
export default {};
