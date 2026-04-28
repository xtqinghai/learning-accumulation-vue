import { computed } from 'vue';
const props = defineProps();
const matched = computed(() => (props.options || []).find((item) => String(item.value) === String(props.value ?? '')));
const displayLabel = computed(() => matched.value?.label || props.value || '-');
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
if (__VLS_ctx.matched?.elTagType || __VLS_ctx.matched?.elTagClass) {
    const __VLS_0 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        type: (__VLS_ctx.matched?.elTagType),
        ...{ class: (__VLS_ctx.matched?.elTagClass) },
    }));
    const __VLS_2 = __VLS_1({
        type: (__VLS_ctx.matched?.elTagType),
        ...{ class: (__VLS_ctx.matched?.elTagClass) },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_5 = {};
    const { default: __VLS_6 } = __VLS_3.slots;
    (__VLS_ctx.displayLabel);
    // @ts-ignore
    [matched, matched, matched, matched, displayLabel,];
    var __VLS_3;
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (__VLS_ctx.displayLabel);
}
// @ts-ignore
[displayLabel,];
const __VLS_export = (await import('vue')).defineComponent({
    __typeProps: {},
});
export default {};
