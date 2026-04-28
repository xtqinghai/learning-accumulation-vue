import { ref, watch, onMounted } from 'vue';
import { listDictData, } from '@/api/sys/dict.ts';
const props = defineProps();
const displayText = ref('');
const getDictLabel = async () => {
    if (props.modelValue === undefined || props.modelValue === null || !props.code) {
        displayText.value = '';
        return;
    }
    try {
        const options = await listDictData(props.code);
        const option = options.find((item) => item.value == props.modelValue);
        displayText.value = option ? option.label : '';
    }
    catch (error) {
        console.error('获取字典标签失败:', error);
        displayText.value = props.modelValue.toString();
    }
};
watch(() => props.modelValue, () => {
    getDictLabel();
});
watch(() => props.code, () => {
    getDictLabel();
});
onMounted(() => {
    getDictLabel();
});
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.displayText);
// @ts-ignore
[displayText,];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
