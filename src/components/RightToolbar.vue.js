const props = withDefaults(defineProps(), {
    showSearch: true
});
const emit = defineEmits(['update:showSearch', 'queryTable']);
function toggleSearch() {
    emit('update:showSearch', !props.showSearch);
}
const __VLS_defaults = {
    showSearch: true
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
    ...{ class: "right-toolbar" },
});
/** @type {__VLS_StyleScopedClasses['right-toolbar']} */ ;
const __VLS_0 = {}.ElTooltip;
/** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
// @ts-ignore
ElTooltip;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    content: "刷新",
    placement: "top",
}));
const __VLS_2 = __VLS_1({
    content: "刷新",
    placement: "top",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    ...{ 'onClick': {} },
    circle: true,
    icon: "Refresh",
}));
const __VLS_8 = __VLS_7({
    ...{ 'onClick': {} },
    circle: true,
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
let __VLS_11;
const __VLS_12 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.emit('queryTable');
            // @ts-ignore
            [emit,];
        } });
// @ts-ignore
[];
var __VLS_9;
var __VLS_10;
// @ts-ignore
[];
var __VLS_3;
const __VLS_14 = {}.ElTooltip;
/** @type {[typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, typeof ___VLS_components.ElTooltip, typeof ___VLS_components.elTooltip, ]} */ ;
// @ts-ignore
ElTooltip;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
    content: (__VLS_ctx.showSearch ? '隐藏搜索' : '显示搜索'),
    placement: "top",
}));
const __VLS_16 = __VLS_15({
    content: (__VLS_ctx.showSearch ? '隐藏搜索' : '显示搜索'),
    placement: "top",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ 'onClick': {} },
    circle: true,
    icon: "Search",
}));
const __VLS_22 = __VLS_21({
    ...{ 'onClick': {} },
    circle: true,
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
let __VLS_25;
const __VLS_26 = ({ click: {} },
    { onClick: (__VLS_ctx.toggleSearch) });
// @ts-ignore
[showSearch, toggleSearch,];
var __VLS_23;
var __VLS_24;
// @ts-ignore
[];
var __VLS_17;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    emits: {},
    __typeProps: {},
    props: {},
});
export default {};
