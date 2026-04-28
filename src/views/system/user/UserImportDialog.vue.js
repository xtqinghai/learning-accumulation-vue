import { ref, watch } from 'vue';
import { addUser as importUser } from '@/api/sys/user';
const props = defineProps({
    visible: Boolean
});
const emits = defineEmits(['update:visible', 'success']);
// eslint-disable-next-line vue/no-dupe-keys
const visible = ref(false);
watch(() => props.visible, (v) => (visible.value = v));
const uploadFile = async ({ file }) => {
    const formData = new FormData();
    formData.append('file', file);
    await importUser(formData);
    emits('success');
    close();
};
const close = () => {
    visible.value = false;
    emits('update:visible', false);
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
const __VLS_0 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.visible),
    title: "导入用户",
    width: "480px",
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    title: "导入用户",
    width: "480px",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElUpload;
/** @type {[typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, ]} */ ;
// @ts-ignore
ElUpload;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    ...{ class: "upload-demo" },
    drag: true,
    httpRequest: (__VLS_ctx.uploadFile),
    accept: ".xls,.xlsx",
}));
const __VLS_9 = __VLS_8({
    ...{ class: "upload-demo" },
    drag: true,
    httpRequest: (__VLS_ctx.uploadFile),
    accept: ".xls,.xlsx",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
/** @type {__VLS_StyleScopedClasses['upload-demo']} */ ;
const { default: __VLS_12 } = __VLS_10.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.i)({
    ...{ class: "el-icon-upload" },
});
/** @type {__VLS_StyleScopedClasses['el-icon-upload']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "el-upload__text" },
});
/** @type {__VLS_StyleScopedClasses['el-upload__text']} */ ;
// @ts-ignore
[visible, uploadFile,];
var __VLS_10;
{
    const { footer: __VLS_13 } = __VLS_3.slots;
    const __VLS_14 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
        ...{ 'onClick': {} },
    }));
    const __VLS_16 = __VLS_15({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_15));
    let __VLS_19;
    const __VLS_20 = ({ click: {} },
        { onClick: (__VLS_ctx.close) });
    const { default: __VLS_21 } = __VLS_17.slots;
    // @ts-ignore
    [close,];
    var __VLS_17;
    var __VLS_18;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    emits: {},
    props: {
        visible: Boolean
    },
});
export default {};
