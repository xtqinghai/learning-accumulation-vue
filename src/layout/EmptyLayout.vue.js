import { FolderOpened } from '@element-plus/icons-vue';
defineOptions({ name: 'EmptyLayout' });
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "empty-layout" },
});
/** @type {__VLS_StyleScopedClasses['empty-layout']} */ ;
const __VLS_0 = {}.RouterView;
/** @type {[typeof ___VLS_components.RouterView, typeof ___VLS_components.routerView, typeof ___VLS_components.RouterView, typeof ___VLS_components.routerView, ]} */ ;
// @ts-ignore
RouterView;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
{
    const { default: __VLS_5 } = __VLS_3.slots;
    const [{ Component }] = __VLS_getSlotParameters(__VLS_5);
    if (Component) {
        const __VLS_6 = ((Component));
        // @ts-ignore
        const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({}));
        const __VLS_8 = __VLS_7({}, ...__VLS_functionalComponentArgsRest(__VLS_7));
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "empty-placeholder" },
        });
        /** @type {__VLS_StyleScopedClasses['empty-placeholder']} */ ;
        const __VLS_12 = {}.ElIcon;
        /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
        // @ts-ignore
        ElIcon;
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
            ...{ class: "placeholder-icon" },
            size: (48),
        }));
        const __VLS_14 = __VLS_13({
            ...{ class: "placeholder-icon" },
            size: (48),
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
        /** @type {__VLS_StyleScopedClasses['placeholder-icon']} */ ;
        const { default: __VLS_17 } = __VLS_15.slots;
        const __VLS_18 = {}.FolderOpened;
        /** @type {[typeof ___VLS_components.FolderOpened, ]} */ ;
        // @ts-ignore
        FolderOpened;
        // @ts-ignore
        const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({}));
        const __VLS_20 = __VLS_19({}, ...__VLS_functionalComponentArgsRest(__VLS_19));
        var __VLS_15;
        __VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "placeholder-text" },
        });
        /** @type {__VLS_StyleScopedClasses['placeholder-text']} */ ;
    }
    __VLS_3.slots['' /* empty slot name completion */];
}
var __VLS_3;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
