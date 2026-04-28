import { ref, computed, watch, onMounted } from 'vue';
import { useUserStore } from '@/store/user';
import { useRouter, useRoute } from 'vue-router';
import { ArrowDown, User, Setting, SwitchButton, Refresh, Close, FolderRemove, FolderDelete } from '@element-plus/icons-vue';
defineOptions({ name: 'NavbarBar' });
// ==================== Store & Router ====================
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
// ==================== 右键菜单相关 ====================
const contextMenuRef = ref();
/** 当前右键选中的标签信息 */
const currentContextTab = ref({
    path: '/',
    title: '首页'
});
/** 虚拟触发器 - 用于定位右键菜单弹出位置 */
const virtualTrigger = ref({
    getBoundingClientRect: () => ({
        x: 0, y: 0,
        top: 0, left: 0, right: 0, bottom: 0,
        width: 0, height: 0
    })
});
// ==================== 标签页状态 ====================
/** 已访问的标签列表（不含首页） */
const visitedTabs = ref([]);
/** 当前激活的标签路径 */
const activeTab = ref(route.path || '/');
// ==================== 计算属性 ====================
/** 面包屑数据 - 从路由匹配信息中提取 */
const breadcrumbs = computed(() => {
    const matched = route.matched.filter(item => item.meta?.title);
    return matched.length
        ? matched.map(item => item.meta.title)
        : ['首页'];
});
// ==================== 标签页操作 ====================
/**
 * 添加新标签页
 * @param route - 路由对象
 * @description 过滤首页和无标题路由，防止重复添加
 */
const addTab = (route) => {
    const { path, meta } = route;
    // 跳过首页和无标题的路由
    if (path === '/' || meta.title === '首页' || !meta.title)
        return;
    // 去重检查
    if (!visitedTabs.value.some(tab => tab.path === path)) {
        visitedTabs.value.push({ path, title: meta.title });
    }
};
/**
 * 关闭指定标签页
 * @param tabPath - 标签路径
 */
const handleTabRemove = (tabPath) => {
    // 首页不可关闭
    if (tabPath === '/')
        return;
    visitedTabs.value = visitedTabs.value.filter(tab => tab.path !== tabPath);
    // 如果关闭的是当前标签，跳转到最后一个或首页
    if (activeTab.value === tabPath) {
        const target = visitedTabs.value.at(-1) || { path: '/' };
        activeTab.value = target.path;
        router.push(target.path);
    }
};
/** 标签点击切换路由 */
const handleTabClick = (tab) => {
    router.push(tab.props.name);
};
// ==================== 右键菜单操作 ====================
/**
 * 处理右键点击事件
 * @param event - 鼠标事件
 */
const handleRightClick = (event) => {
    const tabNode = event.target.closest('.el-tabs__item');
    if (!tabNode)
        return;
    // 从 aria-controls 属性提取标签路径
    const tabPath = tabNode.getAttribute('aria-controls')?.replace('pane-', '') || '/';
    currentContextTab.value = visitedTabs.value.find(t => t.path === tabPath)
        || { path: '/', title: '首页' };
    // 更新虚拟触发器位置为鼠标点击处
    virtualTrigger.value.getBoundingClientRect = () => ({
        x: event.clientX, y: event.clientY,
        top: event.clientY, left: event.clientX,
        right: event.clientX, bottom: event.clientY,
        width: 0, height: 0
    });
    contextMenuRef.value?.handleOpen();
};
/**
 * 处理右键菜单命令
 * @param command - 命令类型
 */
const handleContextCommand = (command) => {
    const { path } = currentContextTab.value;
    switch (command) {
        case 'refresh':
            refreshCurrentTab();
            break;
        case 'close':
            handleTabRemove(path);
            break;
        case 'close-others':
            visitedTabs.value = visitedTabs.value.filter(t => t.path === path);
            activeTab.value = path;
            router.push(path);
            break;
        case 'close-all':
            visitedTabs.value = [];
            activeTab.value = '/';
            router.push('/');
            break;
    }
};
// ==================== 用户操作 ====================
/**
 * 处理用户下拉菜单命令
 * @param command - 命令类型
 */
const handleCommand = (command) => {
    switch (command) {
        case 'logout':
            userStore.logout();
            router.push('/login');
            break;
        case 'profile':
            router.push('/profile');
            break;
        case 'settings':
            router.push('/settings');
            break;
    }
};
/** 刷新当前标签页 - 通过改变 query 参数强制重新渲染 */
const refreshCurrentTab = () => {
    const { path, query } = router.currentRoute.value;
    router.replace({
        path,
        query: { ...query, _t: Date.now() }
    });
};
// ==================== 生命周期 & 监听 ====================
/** 监听路由变化，同步更新标签状态 */
watch(() => route.path, (newPath) => {
    activeTab.value = newPath;
    if (newPath !== '/' && route.meta.title !== '首页') {
        addTab(route);
    }
}, { immediate: true });
/** 组件挂载时初始化当前路由的标签 */
onMounted(() => {
    if (route.path !== '/' && route.meta.title !== '首页') {
        addTab(route);
    }
});
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
/** @type {__VLS_StyleScopedClasses['el-breadcrumb__item']} */ ;
/** @type {__VLS_StyleScopedClasses['el-breadcrumb__inner']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['el-tabs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['el-tabs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['el-tabs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['el-tabs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['el-tabs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
/** @type {__VLS_StyleScopedClasses['el-tabs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['el-icon-close']} */ ;
/** @type {__VLS_StyleScopedClasses['user-info']} */ ;
/** @type {__VLS_StyleScopedClasses['user-info']} */ ;
/** @type {__VLS_StyleScopedClasses['dropdown-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['el-dropdown-menu__item']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "navbar" },
});
/** @type {__VLS_StyleScopedClasses['navbar']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "breadcrumb-wrapper" },
});
/** @type {__VLS_StyleScopedClasses['breadcrumb-wrapper']} */ ;
const __VLS_0 = {}.ElBreadcrumb;
/** @type {[typeof ___VLS_components.ElBreadcrumb, typeof ___VLS_components.elBreadcrumb, typeof ___VLS_components.ElBreadcrumb, typeof ___VLS_components.elBreadcrumb, ]} */ ;
// @ts-ignore
ElBreadcrumb;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    separator: "/",
}));
const __VLS_2 = __VLS_1({
    separator: "/",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
for (const [item, index] of __VLS_getVForSourceType((__VLS_ctx.breadcrumbs))) {
    const __VLS_6 = {}.ElBreadcrumbItem;
    /** @type {[typeof ___VLS_components.ElBreadcrumbItem, typeof ___VLS_components.elBreadcrumbItem, typeof ___VLS_components.ElBreadcrumbItem, typeof ___VLS_components.elBreadcrumbItem, ]} */ ;
    // @ts-ignore
    ElBreadcrumbItem;
    // @ts-ignore
    const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
        key: (index),
    }));
    const __VLS_8 = __VLS_7({
        key: (index),
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    const { default: __VLS_11 } = __VLS_9.slots;
    (item);
    // @ts-ignore
    [breadcrumbs,];
    var __VLS_9;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tabs-wrapper" },
});
/** @type {__VLS_StyleScopedClasses['tabs-wrapper']} */ ;
const __VLS_12 = {}.ElTabs;
/** @type {[typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, ]} */ ;
// @ts-ignore
ElTabs;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ...{ 'onTabClick': {} },
    ...{ 'onTabRemove': {} },
    ...{ 'onContextmenu': {} },
    modelValue: (__VLS_ctx.activeTab),
    type: "card",
    ...{ class: "nav-tabs" },
}));
const __VLS_14 = __VLS_13({
    ...{ 'onTabClick': {} },
    ...{ 'onTabRemove': {} },
    ...{ 'onContextmenu': {} },
    modelValue: (__VLS_ctx.activeTab),
    type: "card",
    ...{ class: "nav-tabs" },
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
let __VLS_17;
const __VLS_18 = ({ tabClick: {} },
    { onTabClick: (__VLS_ctx.handleTabClick) });
const __VLS_19 = ({ tabRemove: {} },
    { onTabRemove: (__VLS_ctx.handleTabRemove) });
const __VLS_20 = ({ contextmenu: {} },
    { onContextmenu: (__VLS_ctx.handleRightClick) });
/** @type {__VLS_StyleScopedClasses['nav-tabs']} */ ;
const { default: __VLS_21 } = __VLS_15.slots;
const __VLS_22 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
    label: "首页",
    name: "/",
    closable: (false),
}));
const __VLS_24 = __VLS_23({
    label: "首页",
    name: "/",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
// @ts-ignore
[activeTab, handleTabClick, handleTabRemove, handleRightClick,];
for (const [tab] of __VLS_getVForSourceType((__VLS_ctx.visitedTabs))) {
    const __VLS_28 = {}.ElTabPane;
    /** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
    // @ts-ignore
    ElTabPane;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        key: (tab.path),
        name: (tab.path),
        label: (tab.title),
        closable: (true),
    }));
    const __VLS_30 = __VLS_29({
        key: (tab.path),
        name: (tab.path),
        label: (tab.title),
        closable: (true),
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    // @ts-ignore
    [visitedTabs,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_15;
var __VLS_16;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "user-actions" },
});
/** @type {__VLS_StyleScopedClasses['user-actions']} */ ;
const __VLS_34 = {}.ElDropdown;
/** @type {[typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, ]} */ ;
// @ts-ignore
ElDropdown;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    ...{ 'onCommand': {} },
    trigger: "click",
}));
const __VLS_36 = __VLS_35({
    ...{ 'onCommand': {} },
    trigger: "click",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
let __VLS_39;
const __VLS_40 = ({ command: {} },
    { onCommand: (__VLS_ctx.handleCommand) });
const { default: __VLS_41 } = __VLS_37.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "user-info" },
});
/** @type {__VLS_StyleScopedClasses['user-info']} */ ;
const __VLS_42 = {}.ElAvatar;
/** @type {[typeof ___VLS_components.ElAvatar, typeof ___VLS_components.elAvatar, typeof ___VLS_components.ElAvatar, typeof ___VLS_components.elAvatar, ]} */ ;
// @ts-ignore
ElAvatar;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    size: (28),
    ...{ class: "user-avatar" },
}));
const __VLS_44 = __VLS_43({
    size: (28),
    ...{ class: "user-avatar" },
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
/** @type {__VLS_StyleScopedClasses['user-avatar']} */ ;
const { default: __VLS_47 } = __VLS_45.slots;
(__VLS_ctx.userStore.userInfo?.username?.charAt(0)?.toUpperCase() || 'U');
// @ts-ignore
[handleCommand, userStore,];
var __VLS_45;
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "username" },
});
/** @type {__VLS_StyleScopedClasses['username']} */ ;
(__VLS_ctx.userStore.userInfo?.username || '用户');
const __VLS_48 = {}.ElIcon;
/** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
// @ts-ignore
ElIcon;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    ...{ class: "dropdown-icon" },
}));
const __VLS_50 = __VLS_49({
    ...{ class: "dropdown-icon" },
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
/** @type {__VLS_StyleScopedClasses['dropdown-icon']} */ ;
const { default: __VLS_53 } = __VLS_51.slots;
const __VLS_54 = {}.ArrowDown;
/** @type {[typeof ___VLS_components.ArrowDown, ]} */ ;
// @ts-ignore
ArrowDown;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({}));
const __VLS_56 = __VLS_55({}, ...__VLS_functionalComponentArgsRest(__VLS_55));
// @ts-ignore
[userStore,];
// @ts-ignore
[];
var __VLS_51;
{
    const { dropdown: __VLS_60 } = __VLS_37.slots;
    const __VLS_61 = {}.ElDropdownMenu;
    /** @type {[typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, ]} */ ;
    // @ts-ignore
    ElDropdownMenu;
    // @ts-ignore
    const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({}));
    const __VLS_63 = __VLS_62({}, ...__VLS_functionalComponentArgsRest(__VLS_62));
    const { default: __VLS_66 } = __VLS_64.slots;
    const __VLS_67 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_68 = __VLS_asFunctionalComponent(__VLS_67, new __VLS_67({
        command: "profile",
    }));
    const __VLS_69 = __VLS_68({
        command: "profile",
    }, ...__VLS_functionalComponentArgsRest(__VLS_68));
    const { default: __VLS_72 } = __VLS_70.slots;
    const __VLS_73 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_74 = __VLS_asFunctionalComponent(__VLS_73, new __VLS_73({}));
    const __VLS_75 = __VLS_74({}, ...__VLS_functionalComponentArgsRest(__VLS_74));
    const { default: __VLS_78 } = __VLS_76.slots;
    const __VLS_79 = {}.User;
    /** @type {[typeof ___VLS_components.User, ]} */ ;
    // @ts-ignore
    User;
    // @ts-ignore
    const __VLS_80 = __VLS_asFunctionalComponent(__VLS_79, new __VLS_79({}));
    const __VLS_81 = __VLS_80({}, ...__VLS_functionalComponentArgsRest(__VLS_80));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_76;
    // @ts-ignore
    [];
    var __VLS_70;
    const __VLS_85 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_86 = __VLS_asFunctionalComponent(__VLS_85, new __VLS_85({
        command: "settings",
    }));
    const __VLS_87 = __VLS_86({
        command: "settings",
    }, ...__VLS_functionalComponentArgsRest(__VLS_86));
    const { default: __VLS_90 } = __VLS_88.slots;
    const __VLS_91 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({}));
    const __VLS_93 = __VLS_92({}, ...__VLS_functionalComponentArgsRest(__VLS_92));
    const { default: __VLS_96 } = __VLS_94.slots;
    const __VLS_97 = {}.Setting;
    /** @type {[typeof ___VLS_components.Setting, ]} */ ;
    // @ts-ignore
    Setting;
    // @ts-ignore
    const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({}));
    const __VLS_99 = __VLS_98({}, ...__VLS_functionalComponentArgsRest(__VLS_98));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_94;
    // @ts-ignore
    [];
    var __VLS_88;
    const __VLS_103 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
        divided: true,
        command: "logout",
    }));
    const __VLS_105 = __VLS_104({
        divided: true,
        command: "logout",
    }, ...__VLS_functionalComponentArgsRest(__VLS_104));
    const { default: __VLS_108 } = __VLS_106.slots;
    const __VLS_109 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_110 = __VLS_asFunctionalComponent(__VLS_109, new __VLS_109({}));
    const __VLS_111 = __VLS_110({}, ...__VLS_functionalComponentArgsRest(__VLS_110));
    const { default: __VLS_114 } = __VLS_112.slots;
    const __VLS_115 = {}.SwitchButton;
    /** @type {[typeof ___VLS_components.SwitchButton, ]} */ ;
    // @ts-ignore
    SwitchButton;
    // @ts-ignore
    const __VLS_116 = __VLS_asFunctionalComponent(__VLS_115, new __VLS_115({}));
    const __VLS_117 = __VLS_116({}, ...__VLS_functionalComponentArgsRest(__VLS_116));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_112;
    // @ts-ignore
    [];
    var __VLS_106;
    // @ts-ignore
    [];
    var __VLS_64;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_37;
var __VLS_38;
const __VLS_121 = {}.ElDropdown;
/** @type {[typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, typeof ___VLS_components.ElDropdown, typeof ___VLS_components.elDropdown, ]} */ ;
// @ts-ignore
ElDropdown;
// @ts-ignore
const __VLS_122 = __VLS_asFunctionalComponent(__VLS_121, new __VLS_121({
    ...{ 'onCommand': {} },
    ref: "contextMenuRef",
    trigger: "manual",
    virtualRef: (__VLS_ctx.virtualTrigger),
    virtualTriggering: true,
}));
const __VLS_123 = __VLS_122({
    ...{ 'onCommand': {} },
    ref: "contextMenuRef",
    trigger: "manual",
    virtualRef: (__VLS_ctx.virtualTrigger),
    virtualTriggering: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_122));
let __VLS_126;
const __VLS_127 = ({ command: {} },
    { onCommand: (__VLS_ctx.handleContextCommand) });
var __VLS_128 = {};
const { default: __VLS_130 } = __VLS_124.slots;
{
    const { dropdown: __VLS_131 } = __VLS_124.slots;
    const __VLS_132 = {}.ElDropdownMenu;
    /** @type {[typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, typeof ___VLS_components.ElDropdownMenu, typeof ___VLS_components.elDropdownMenu, ]} */ ;
    // @ts-ignore
    ElDropdownMenu;
    // @ts-ignore
    const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({}));
    const __VLS_134 = __VLS_133({}, ...__VLS_functionalComponentArgsRest(__VLS_133));
    const { default: __VLS_137 } = __VLS_135.slots;
    const __VLS_138 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
        command: "refresh",
    }));
    const __VLS_140 = __VLS_139({
        command: "refresh",
    }, ...__VLS_functionalComponentArgsRest(__VLS_139));
    const { default: __VLS_143 } = __VLS_141.slots;
    const __VLS_144 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({}));
    const __VLS_146 = __VLS_145({}, ...__VLS_functionalComponentArgsRest(__VLS_145));
    const { default: __VLS_149 } = __VLS_147.slots;
    const __VLS_150 = {}.Refresh;
    /** @type {[typeof ___VLS_components.Refresh, ]} */ ;
    // @ts-ignore
    Refresh;
    // @ts-ignore
    const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({}));
    const __VLS_152 = __VLS_151({}, ...__VLS_functionalComponentArgsRest(__VLS_151));
    // @ts-ignore
    [virtualTrigger, handleContextCommand,];
    // @ts-ignore
    [];
    var __VLS_147;
    // @ts-ignore
    [];
    var __VLS_141;
    const __VLS_156 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
        command: "close",
    }));
    const __VLS_158 = __VLS_157({
        command: "close",
    }, ...__VLS_functionalComponentArgsRest(__VLS_157));
    const { default: __VLS_161 } = __VLS_159.slots;
    const __VLS_162 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({}));
    const __VLS_164 = __VLS_163({}, ...__VLS_functionalComponentArgsRest(__VLS_163));
    const { default: __VLS_167 } = __VLS_165.slots;
    const __VLS_168 = {}.Close;
    /** @type {[typeof ___VLS_components.Close, ]} */ ;
    // @ts-ignore
    Close;
    // @ts-ignore
    const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({}));
    const __VLS_170 = __VLS_169({}, ...__VLS_functionalComponentArgsRest(__VLS_169));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_165;
    // @ts-ignore
    [];
    var __VLS_159;
    const __VLS_174 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_175 = __VLS_asFunctionalComponent(__VLS_174, new __VLS_174({
        command: "close-others",
    }));
    const __VLS_176 = __VLS_175({
        command: "close-others",
    }, ...__VLS_functionalComponentArgsRest(__VLS_175));
    const { default: __VLS_179 } = __VLS_177.slots;
    const __VLS_180 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_181 = __VLS_asFunctionalComponent(__VLS_180, new __VLS_180({}));
    const __VLS_182 = __VLS_181({}, ...__VLS_functionalComponentArgsRest(__VLS_181));
    const { default: __VLS_185 } = __VLS_183.slots;
    const __VLS_186 = {}.FolderRemove;
    /** @type {[typeof ___VLS_components.FolderRemove, ]} */ ;
    // @ts-ignore
    FolderRemove;
    // @ts-ignore
    const __VLS_187 = __VLS_asFunctionalComponent(__VLS_186, new __VLS_186({}));
    const __VLS_188 = __VLS_187({}, ...__VLS_functionalComponentArgsRest(__VLS_187));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_183;
    // @ts-ignore
    [];
    var __VLS_177;
    const __VLS_192 = {}.ElDropdownItem;
    /** @type {[typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, typeof ___VLS_components.ElDropdownItem, typeof ___VLS_components.elDropdownItem, ]} */ ;
    // @ts-ignore
    ElDropdownItem;
    // @ts-ignore
    const __VLS_193 = __VLS_asFunctionalComponent(__VLS_192, new __VLS_192({
        divided: true,
        command: "close-all",
    }));
    const __VLS_194 = __VLS_193({
        divided: true,
        command: "close-all",
    }, ...__VLS_functionalComponentArgsRest(__VLS_193));
    const { default: __VLS_197 } = __VLS_195.slots;
    const __VLS_198 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_199 = __VLS_asFunctionalComponent(__VLS_198, new __VLS_198({}));
    const __VLS_200 = __VLS_199({}, ...__VLS_functionalComponentArgsRest(__VLS_199));
    const { default: __VLS_203 } = __VLS_201.slots;
    const __VLS_204 = {}.FolderDelete;
    /** @type {[typeof ___VLS_components.FolderDelete, ]} */ ;
    // @ts-ignore
    FolderDelete;
    // @ts-ignore
    const __VLS_205 = __VLS_asFunctionalComponent(__VLS_204, new __VLS_204({}));
    const __VLS_206 = __VLS_205({}, ...__VLS_functionalComponentArgsRest(__VLS_205));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    var __VLS_201;
    // @ts-ignore
    [];
    var __VLS_195;
    // @ts-ignore
    [];
    var __VLS_135;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_124;
var __VLS_125;
// @ts-ignore
var __VLS_129 = __VLS_128;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
