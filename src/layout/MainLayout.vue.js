import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';
import { computed } from 'vue';
import { useAppStore } from '@/store/app';
defineOptions({ name: 'MainLayout' });
const appStore = useAppStore();
const isCollapsed = computed(() => appStore.sidebarCollapsed);
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
/** @type {__VLS_StyleScopedClasses['layout-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['layout-content']} */ ;
/** @type {__VLS_StyleScopedClasses['layout-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['layout-content']} */ ;
/** @type {__VLS_StyleScopedClasses['layout-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['layout-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['layout-content']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "layout-container" },
});
/** @type {__VLS_StyleScopedClasses['layout-container']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.aside, __VLS_intrinsics.aside)({
    ...{ class: "layout-sidebar" },
    ...{ class: ({ 'is-collapsed': __VLS_ctx.isCollapsed }) },
});
/** @type {__VLS_StyleScopedClasses['layout-sidebar']} */ ;
/** @type {__VLS_StyleScopedClasses['is-collapsed']} */ ;
/** @type {[typeof Sidebar, ]} */ ;
// @ts-ignore
Sidebar;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(Sidebar, new Sidebar({}));
const __VLS_1 = __VLS_0({}, ...__VLS_functionalComponentArgsRest(__VLS_0));
// @ts-ignore
[isCollapsed,];
__VLS_asFunctionalElement(__VLS_intrinsics.main, __VLS_intrinsics.main)({
    ...{ class: "layout-main" },
});
/** @type {__VLS_StyleScopedClasses['layout-main']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.header, __VLS_intrinsics.header)({
    ...{ class: "layout-header" },
});
/** @type {__VLS_StyleScopedClasses['layout-header']} */ ;
/** @type {[typeof Navbar, ]} */ ;
// @ts-ignore
Navbar;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(Navbar, new Navbar({}));
const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
// @ts-ignore
[];
__VLS_asFunctionalElement(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    ...{ class: "layout-content" },
});
/** @type {__VLS_StyleScopedClasses['layout-content']} */ ;
const __VLS_10 = {}.RouterView;
/** @type {[typeof ___VLS_components.RouterView, typeof ___VLS_components.routerView, typeof ___VLS_components.RouterView, typeof ___VLS_components.routerView, ]} */ ;
// @ts-ignore
RouterView;
// @ts-ignore
const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({}));
const __VLS_12 = __VLS_11({}, ...__VLS_functionalComponentArgsRest(__VLS_11));
{
    const { default: __VLS_15 } = __VLS_13.slots;
    const [{ Component, route: currentRoute }] = __VLS_getSlotParameters(__VLS_15);
    if (Component) {
        const __VLS_16 = ((Component));
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
            key: (currentRoute.fullPath),
        }));
        const __VLS_18 = __VLS_17({
            key: (currentRoute.fullPath),
        }, ...__VLS_functionalComponentArgsRest(__VLS_17));
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    __VLS_13.slots['' /* empty slot name completion */];
}
var __VLS_13;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
