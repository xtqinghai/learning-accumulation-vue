const props = defineProps();
const emit = defineEmits(['update:page', 'update:limit', 'pagination']);
function emitPagination(page, limit) {
    emit('update:page', page);
    emit('update:limit', limit);
    emit('pagination');
}
function handleCurrentChange(currentPage) {
    emitPagination(currentPage, props.limit);
}
function handleSizeChange(pageSize) {
    emitPagination(1, pageSize);
}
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
    ...{ class: "pagination-wrapper" },
});
/** @type {__VLS_StyleScopedClasses['pagination-wrapper']} */ ;
const __VLS_0 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSizeChange': {} },
    currentPage: (__VLS_ctx.page),
    pageSize: (__VLS_ctx.limit),
    pageSizes: ([10, 20, 50, 100]),
    total: (__VLS_ctx.total),
    background: true,
    layout: "total, sizes, prev, pager, next, jumper",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onCurrentChange': {} },
    ...{ 'onSizeChange': {} },
    currentPage: (__VLS_ctx.page),
    pageSize: (__VLS_ctx.limit),
    pageSizes: ([10, 20, 50, 100]),
    total: (__VLS_ctx.total),
    background: true,
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ currentChange: {} },
    { onCurrentChange: (__VLS_ctx.handleCurrentChange) });
const __VLS_7 = ({ sizeChange: {} },
    { onSizeChange: (__VLS_ctx.handleSizeChange) });
// @ts-ignore
[page, limit, total, handleCurrentChange, handleSizeChange,];
var __VLS_3;
var __VLS_4;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    emits: {},
    __typeProps: {},
});
export default {};
