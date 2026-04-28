import { ref, watch, onMounted } from 'vue';
import { listDictData } from '@/api/sys/dict.ts';
import { ElMessage } from 'element-plus';
const props = withDefaults(defineProps(), {
    placeholder: '请选择',
    clearable: true,
    disabled: false
});
const emit = defineEmits();
const selectedValue = ref(null);
const dictOptions = ref([]);
const loadDictOptions = async () => {
    try {
        const response = await listDictData(props.code);
        dictOptions.value = response.map((item) => ({
            label: item.label || item.name,
            value: String(item.value || item.code) // 统一成字符串
        }));
        // 数据加载完成后再赋值，保证能匹配
        if (props.modelValue != null) {
            selectedValue.value = String(props.modelValue);
        }
    }
    catch (error) {
        console.error('获取字典数据失败:', error);
        ElMessage.error('获取字典数据失败');
    }
};
const handleChange = (value) => {
    emit('update:modelValue', value);
    emit('change', value);
};
// 监听外部值变化，在字典加载完成后再更新
watch(() => props.modelValue, (newValue) => {
    if (newValue != null && dictOptions.value.length > 0) {
        selectedValue.value = String(newValue);
    }
});
onMounted(() => {
    loadDictOptions();
});
const __VLS_defaults = {
    placeholder: '请选择',
    clearable: true,
    disabled: false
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
const __VLS_0 = {}.ElSelect;
/** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
// @ts-ignore
ElSelect;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onChange': {} },
    modelValue: (__VLS_ctx.selectedValue),
    placeholder: (__VLS_ctx.placeholder),
    clearable: (__VLS_ctx.clearable),
    disabled: (__VLS_ctx.disabled),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onChange': {} },
    modelValue: (__VLS_ctx.selectedValue),
    placeholder: (__VLS_ctx.placeholder),
    clearable: (__VLS_ctx.clearable),
    disabled: (__VLS_ctx.disabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ change: {} },
    { onChange: (__VLS_ctx.handleChange) });
var __VLS_7 = {};
const { default: __VLS_8 } = __VLS_3.slots;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.dictOptions))) {
    const __VLS_9 = {}.ElOption;
    /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
    // @ts-ignore
    ElOption;
    // @ts-ignore
    const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }));
    const __VLS_11 = __VLS_10({
        key: (item.value),
        label: (item.label),
        value: (item.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_10));
    // @ts-ignore
    [selectedValue, placeholder, clearable, disabled, handleChange, dictOptions,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
var __VLS_4;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
