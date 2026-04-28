import { computed } from 'vue';
import { useMenuStore } from '@/store/menu';
import { useAppStore } from '@/store/app';
import { useRoute, useRouter } from 'vue-router';
import logoSvg from '@/assets/logo.svg';
import { Expand, Fold } from '@element-plus/icons-vue';
defineOptions({ name: 'SidebarMenu' });
// ==================== Store & Router ====================
const menuStore = useMenuStore();
const appStore = useAppStore();
const route = useRoute();
const router = useRouter();
// ==================== 响应式状态 ====================
/** 侧边栏折叠状态 */
const isCollapsed = computed(() => appStore.sidebarCollapsed);
// ==================== 计算属性 ====================
/** 菜单数据源 */
const menus = computed(() => menuStore.menus);
/** 当前激活的菜单路径 */
const activePath = computed(() => route.path);
// ==================== 工具函数 ====================
/**
 * 判断菜单项是否有子菜单
 * @param item - 菜单项
 */
const hasChildren = (item) => {
    return Array.isArray(item.children) && item.children.length > 0;
};
/**
 * 扁平化菜单数据
 * @description 将树形菜单转为 Map 结构，便于通过 path 快速查找
 * @param list - 菜单列表
 * @param map - 存储结果的 Map
 */
function flattenMenus(list, map = new Map()) {
    list.forEach(menu => {
        map.set(menu.path, menu);
        if (hasChildren(menu)) {
            flattenMenus(menu.children, map);
        }
    });
    return map;
}
/** 扁平化后的菜单映射表 */
const menuMap = computed(() => flattenMenus(menus.value));
// ==================== 事件处理 ====================
/**
 * 菜单选择处理
 * @param path - 选中的菜单路径
 */
function handleSelect(path) {
    const menu = menuMap.value.get(path);
    if (!menu)
        return;
    // 外链菜单 - 新窗口打开
    if (menu.type === 3 && menu.component?.startsWith('http')) {
        window.open(menu.component, '_blank');
        return;
    }
    // 普通路由 - 内部跳转
    router.push(path);
}
/** 切换侧边栏折叠状态 */
function toggleCollapse() {
    appStore.toggleSidebar();
}
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
/** @type {__VLS_StyleScopedClasses['el-menu-item']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu__title']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu-item']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu__title']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu']} */ ;
/** @type {__VLS_StyleScopedClasses['is-opened']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu__title']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu__icon-arrow']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu-item']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu__title']} */ ;
/** @type {__VLS_StyleScopedClasses['el-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu--collapse']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu-item']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu--collapse']} */ ;
/** @type {__VLS_StyleScopedClasses['el-sub-menu__title']} */ ;
/** @type {__VLS_StyleScopedClasses['el-menu--collapse']} */ ;
/** @type {__VLS_StyleScopedClasses['el-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['collapse-btn']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "sidebar-container" },
});
/** @type {__VLS_StyleScopedClasses['sidebar-container']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "logo-section" },
});
/** @type {__VLS_StyleScopedClasses['logo-section']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "logo-wrapper" },
});
/** @type {__VLS_StyleScopedClasses['logo-wrapper']} */ ;
const __VLS_0 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    src: (__VLS_ctx.logoSvg),
    ...{ class: "logo-image" },
    fit: "contain",
}));
const __VLS_2 = __VLS_1({
    src: (__VLS_ctx.logoSvg),
    ...{ class: "logo-image" },
    fit: "contain",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {__VLS_StyleScopedClasses['logo-image']} */ ;
// @ts-ignore
[logoSvg,];
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "logo-title" },
});
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (!__VLS_ctx.isCollapsed) }, null, null);
/** @type {__VLS_StyleScopedClasses['logo-title']} */ ;
const __VLS_6 = {}.ElScrollbar;
/** @type {[typeof ___VLS_components.ElScrollbar, typeof ___VLS_components.elScrollbar, typeof ___VLS_components.ElScrollbar, typeof ___VLS_components.elScrollbar, ]} */ ;
// @ts-ignore
ElScrollbar;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    ...{ class: "menu-scrollbar" },
}));
const __VLS_8 = __VLS_7({
    ...{ class: "menu-scrollbar" },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
/** @type {__VLS_StyleScopedClasses['menu-scrollbar']} */ ;
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElMenu;
/** @type {[typeof ___VLS_components.ElMenu, typeof ___VLS_components.elMenu, typeof ___VLS_components.ElMenu, typeof ___VLS_components.elMenu, ]} */ ;
// @ts-ignore
ElMenu;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ...{ 'onSelect': {} },
    defaultActive: (__VLS_ctx.activePath),
    collapse: (__VLS_ctx.isCollapsed),
    collapseTransition: (false),
    uniqueOpened: true,
    ...{ class: "sidebar-menu" },
}));
const __VLS_14 = __VLS_13({
    ...{ 'onSelect': {} },
    defaultActive: (__VLS_ctx.activePath),
    collapse: (__VLS_ctx.isCollapsed),
    collapseTransition: (false),
    uniqueOpened: true,
    ...{ class: "sidebar-menu" },
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
let __VLS_17;
const __VLS_18 = ({ select: {} },
    { onSelect: (__VLS_ctx.handleSelect) });
/** @type {__VLS_StyleScopedClasses['sidebar-menu']} */ ;
const { default: __VLS_19 } = __VLS_15.slots;
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.menus))) {
    (item.id);
    if (__VLS_ctx.hasChildren(item)) {
        const __VLS_20 = {}.ElSubMenu;
        /** @type {[typeof ___VLS_components.ElSubMenu, typeof ___VLS_components.elSubMenu, typeof ___VLS_components.ElSubMenu, typeof ___VLS_components.elSubMenu, ]} */ ;
        // @ts-ignore
        ElSubMenu;
        // @ts-ignore
        const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
            index: (item.path),
        }));
        const __VLS_22 = __VLS_21({
            index: (item.path),
        }, ...__VLS_functionalComponentArgsRest(__VLS_21));
        const { default: __VLS_25 } = __VLS_23.slots;
        {
            const { title: __VLS_26 } = __VLS_23.slots;
            if (item.icon) {
                const __VLS_27 = {}.ElIcon;
                /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
                // @ts-ignore
                ElIcon;
                // @ts-ignore
                const __VLS_28 = __VLS_asFunctionalComponent(__VLS_27, new __VLS_27({}));
                const __VLS_29 = __VLS_28({}, ...__VLS_functionalComponentArgsRest(__VLS_28));
                const { default: __VLS_32 } = __VLS_30.slots;
                const __VLS_33 = ((item.icon));
                // @ts-ignore
                const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({}));
                const __VLS_35 = __VLS_34({}, ...__VLS_functionalComponentArgsRest(__VLS_34));
                // @ts-ignore
                [isCollapsed, isCollapsed, activePath, handleSelect, menus, hasChildren,];
                // @ts-ignore
                [];
                var __VLS_30;
            }
            __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
            (item.name);
            // @ts-ignore
            [];
        }
        for (const [child] of __VLS_getVForSourceType((item.children))) {
            const __VLS_39 = {}.ElMenuItem;
            /** @type {[typeof ___VLS_components.ElMenuItem, typeof ___VLS_components.elMenuItem, typeof ___VLS_components.ElMenuItem, typeof ___VLS_components.elMenuItem, ]} */ ;
            // @ts-ignore
            ElMenuItem;
            // @ts-ignore
            const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
                key: (child.id),
                index: (child.path),
            }));
            const __VLS_41 = __VLS_40({
                key: (child.id),
                index: (child.path),
            }, ...__VLS_functionalComponentArgsRest(__VLS_40));
            const { default: __VLS_44 } = __VLS_42.slots;
            if (child.icon) {
                const __VLS_45 = {}.ElIcon;
                /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
                // @ts-ignore
                ElIcon;
                // @ts-ignore
                const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({}));
                const __VLS_47 = __VLS_46({}, ...__VLS_functionalComponentArgsRest(__VLS_46));
                const { default: __VLS_50 } = __VLS_48.slots;
                const __VLS_51 = ((child.icon));
                // @ts-ignore
                const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({}));
                const __VLS_53 = __VLS_52({}, ...__VLS_functionalComponentArgsRest(__VLS_52));
                // @ts-ignore
                [];
                // @ts-ignore
                [];
                var __VLS_48;
            }
            {
                const { title: __VLS_57 } = __VLS_42.slots;
                __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
                (child.name);
                // @ts-ignore
                [];
            }
            // @ts-ignore
            [];
            var __VLS_42;
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_23;
    }
    else {
        const __VLS_58 = {}.ElMenuItem;
        /** @type {[typeof ___VLS_components.ElMenuItem, typeof ___VLS_components.elMenuItem, typeof ___VLS_components.ElMenuItem, typeof ___VLS_components.elMenuItem, ]} */ ;
        // @ts-ignore
        ElMenuItem;
        // @ts-ignore
        const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
            index: (item.path),
        }));
        const __VLS_60 = __VLS_59({
            index: (item.path),
        }, ...__VLS_functionalComponentArgsRest(__VLS_59));
        const { default: __VLS_63 } = __VLS_61.slots;
        if (item.icon) {
            const __VLS_64 = {}.ElIcon;
            /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
            // @ts-ignore
            ElIcon;
            // @ts-ignore
            const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({}));
            const __VLS_66 = __VLS_65({}, ...__VLS_functionalComponentArgsRest(__VLS_65));
            const { default: __VLS_69 } = __VLS_67.slots;
            const __VLS_70 = ((item.icon));
            // @ts-ignore
            const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({}));
            const __VLS_72 = __VLS_71({}, ...__VLS_functionalComponentArgsRest(__VLS_71));
            // @ts-ignore
            [];
            // @ts-ignore
            [];
            var __VLS_67;
        }
        {
            const { title: __VLS_76 } = __VLS_61.slots;
            __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
            (item.name);
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_61;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_15;
var __VLS_16;
// @ts-ignore
[];
var __VLS_9;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (__VLS_ctx.toggleCollapse) },
    ...{ class: "collapse-btn" },
});
/** @type {__VLS_StyleScopedClasses['collapse-btn']} */ ;
const __VLS_77 = {}.ElIcon;
/** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
// @ts-ignore
ElIcon;
// @ts-ignore
const __VLS_78 = __VLS_asFunctionalComponent(__VLS_77, new __VLS_77({
    size: (18),
}));
const __VLS_79 = __VLS_78({
    size: (18),
}, ...__VLS_functionalComponentArgsRest(__VLS_78));
const { default: __VLS_82 } = __VLS_80.slots;
const __VLS_83 = ((__VLS_ctx.isCollapsed ? __VLS_ctx.Expand : __VLS_ctx.Fold));
// @ts-ignore
const __VLS_84 = __VLS_asFunctionalComponent(__VLS_83, new __VLS_83({}));
const __VLS_85 = __VLS_84({}, ...__VLS_functionalComponentArgsRest(__VLS_84));
// @ts-ignore
[isCollapsed, toggleCollapse, Expand, Fold,];
// @ts-ignore
[];
var __VLS_80;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
