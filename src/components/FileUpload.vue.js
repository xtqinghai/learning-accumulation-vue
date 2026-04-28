import { upload } from '@/utils/request/upload';
const props = withDefaults(defineProps(), {
    modelValue: undefined,
    fileType: () => [],
    fileSize: 20
});
const emit = defineEmits(['update:modelValue']);
const loading = ref(false);
function beforeUpload(file) {
    const allowTypes = props.fileType.map((item) => item.toLowerCase());
    if (allowTypes.length) {
        const ext = file.name.split('.').pop()?.toLowerCase() || '';
        if (!allowTypes.includes(ext)) {
            ElMessage.error(`仅支持 ${allowTypes.join('、')} 文件`);
            return false;
        }
    }
    if (props.fileSize && file.size / 1024 / 1024 > props.fileSize) {
        ElMessage.error(`文件大小不能超过 ${props.fileSize}MB`);
        return false;
    }
    return true;
}
async function handleUpload(options) {
    const form = new FormData();
    form.append('file', options.file);
    loading.value = true;
    try {
        const res = await upload('/v1/file/upload', form);
        emit('update:modelValue', res?.id ?? res?.fileId ?? res?.data?.id);
        ElMessage.success('上传成功');
    }
    finally {
        loading.value = false;
    }
}
const __VLS_defaults = {
    modelValue: undefined,
    fileType: () => [],
    fileSize: 20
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
    ...{ class: "file-upload" },
});
/** @type {__VLS_StyleScopedClasses['file-upload']} */ ;
const __VLS_0 = {}.ElUpload;
/** @type {[typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, ]} */ ;
// @ts-ignore
ElUpload;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    showFileList: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
    httpRequest: (__VLS_ctx.handleUpload),
    disabled: (__VLS_ctx.loading),
}));
const __VLS_2 = __VLS_1({
    showFileList: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
    httpRequest: (__VLS_ctx.handleUpload),
    disabled: (__VLS_ctx.loading),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    loading: (__VLS_ctx.loading),
    type: "primary",
    icon: "Upload",
}));
const __VLS_8 = __VLS_7({
    loading: (__VLS_ctx.loading),
    type: "primary",
    icon: "Upload",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
// @ts-ignore
[beforeUpload, handleUpload, loading, loading,];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
if (__VLS_ctx.modelValue) {
    const __VLS_12 = {}.ElText;
    /** @type {[typeof ___VLS_components.ElText, typeof ___VLS_components.elText, typeof ___VLS_components.ElText, typeof ___VLS_components.elText, ]} */ ;
    // @ts-ignore
    ElText;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        ...{ class: "upload-hint" },
        type: "success",
    }));
    const __VLS_14 = __VLS_13({
        ...{ class: "upload-hint" },
        type: "success",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    /** @type {__VLS_StyleScopedClasses['upload-hint']} */ ;
    const { default: __VLS_17 } = __VLS_15.slots;
    (__VLS_ctx.modelValue);
    // @ts-ignore
    [modelValue, modelValue,];
    var __VLS_15;
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    emits: {},
    __typeProps: {},
    props: {},
});
export default {};
