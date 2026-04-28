import { onMounted, ref } from 'vue';
import { deleteMenu, getMenuTree } from '@/api/sys/menu';
import MenuForm from './MenuForm.vue';
function handleEdit(row) {
    formRef.value.open(row.id);
}
const formRef = ref();
const menuData = ref([]);
async function loadData() {
    menuData.value = await getMenuTree();
}
function handleAdd() {
    formRef.value.open();
}
async function handleDelete(row) {
    await deleteMenu(row.id);
    await loadData();
}
onMounted(loadData);
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-container" },
});
/** @type {__VLS_StyleScopedClasses['page-container']} */ ;
const __VLS_0 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "toolbar" },
});
/** @type {__VLS_StyleScopedClasses['toolbar']} */ ;
const __VLS_6 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_8 = __VLS_7({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
let __VLS_11;
const __VLS_12 = ({ click: {} },
    { onClick: (__VLS_ctx.handleAdd) });
const { default: __VLS_13 } = __VLS_9.slots;
// @ts-ignore
[handleAdd,];
var __VLS_9;
var __VLS_10;
const __VLS_14 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
    data: (__VLS_ctx.menuData),
    rowKey: "id",
    border: true,
    defaultExpandAll: true,
    treeProps: ({ children: 'children' }),
    height: "calc(100vh - 175px)",
}));
const __VLS_16 = __VLS_15({
    data: (__VLS_ctx.menuData),
    rowKey: "id",
    border: true,
    defaultExpandAll: true,
    treeProps: ({ children: 'children' }),
    height: "calc(100vh - 175px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
const __VLS_20 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    type: "index",
    width: "50",
}));
const __VLS_22 = __VLS_21({
    type: "index",
    width: "50",
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
// @ts-ignore
[menuData,];
const __VLS_26 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    prop: "name",
    label: "菜单名称",
}));
const __VLS_28 = __VLS_27({
    prop: "name",
    label: "菜单名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
// @ts-ignore
[];
const __VLS_32 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    label: "类型",
    width: "120",
}));
const __VLS_34 = __VLS_33({
    label: "类型",
    width: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
const { default: __VLS_37 } = __VLS_35.slots;
{
    const { default: __VLS_38 } = __VLS_35.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_38);
    if (row.type === 0) {
        const __VLS_39 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
            type: "info",
        }));
        const __VLS_41 = __VLS_40({
            type: "info",
        }, ...__VLS_functionalComponentArgsRest(__VLS_40));
        const { default: __VLS_44 } = __VLS_42.slots;
        // @ts-ignore
        [];
        var __VLS_42;
    }
    else if (row.type === 1) {
        const __VLS_45 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
            type: "success",
        }));
        const __VLS_47 = __VLS_46({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_46));
        const { default: __VLS_50 } = __VLS_48.slots;
        // @ts-ignore
        [];
        var __VLS_48;
    }
    else if (row.type === 2) {
        const __VLS_51 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({
            type: "success",
        }));
        const __VLS_53 = __VLS_52({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_52));
        const { default: __VLS_56 } = __VLS_54.slots;
        // @ts-ignore
        [];
        var __VLS_54;
    }
    else {
        const __VLS_57 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
            type: "warning",
        }));
        const __VLS_59 = __VLS_58({
            type: "warning",
        }, ...__VLS_functionalComponentArgsRest(__VLS_58));
        const { default: __VLS_62 } = __VLS_60.slots;
        // @ts-ignore
        [];
        var __VLS_60;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_35;
const __VLS_63 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_64 = __VLS_asFunctionalComponent(__VLS_63, new __VLS_63({
    prop: "path",
    label: "路由路径",
}));
const __VLS_65 = __VLS_64({
    prop: "path",
    label: "路由路径",
}, ...__VLS_functionalComponentArgsRest(__VLS_64));
// @ts-ignore
[];
const __VLS_69 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    prop: "component",
    label: "组件路径",
}));
const __VLS_71 = __VLS_70({
    prop: "component",
    label: "组件路径",
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
// @ts-ignore
[];
const __VLS_75 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_76 = __VLS_asFunctionalComponent(__VLS_75, new __VLS_75({
    prop: "sort",
    label: "排序",
    width: "80",
}));
const __VLS_77 = __VLS_76({
    prop: "sort",
    label: "排序",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_76));
// @ts-ignore
[];
const __VLS_81 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_82 = __VLS_asFunctionalComponent(__VLS_81, new __VLS_81({
    prop: "status",
    label: "状态",
    width: "100",
}));
const __VLS_83 = __VLS_82({
    prop: "status",
    label: "状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_82));
const { default: __VLS_86 } = __VLS_84.slots;
{
    const { default: __VLS_87 } = __VLS_84.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_87);
    const __VLS_88 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
        type: (row.status === 1 ? 'success' : 'danger'),
    }));
    const __VLS_90 = __VLS_89({
        type: (row.status === 1 ? 'success' : 'danger'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_89));
    const { default: __VLS_93 } = __VLS_91.slots;
    (row.status === 1 ? '正常' : '禁用');
    // @ts-ignore
    [];
    var __VLS_91;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_84;
const __VLS_94 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    label: "操作",
    width: "200",
}));
const __VLS_96 = __VLS_95({
    label: "操作",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
const { default: __VLS_99 } = __VLS_97.slots;
{
    const { default: __VLS_100 } = __VLS_97.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_100);
    const __VLS_101 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_102 = __VLS_asFunctionalComponent(__VLS_101, new __VLS_101({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_103 = __VLS_102({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_102));
    let __VLS_106;
    const __VLS_107 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleEdit(row);
                // @ts-ignore
                [handleEdit,];
            } });
    const { default: __VLS_108 } = __VLS_104.slots;
    // @ts-ignore
    [];
    var __VLS_104;
    var __VLS_105;
    const __VLS_109 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_110 = __VLS_asFunctionalComponent(__VLS_109, new __VLS_109({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }));
    const __VLS_111 = __VLS_110({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }, ...__VLS_functionalComponentArgsRest(__VLS_110));
    let __VLS_114;
    const __VLS_115 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(row);
                // @ts-ignore
                [handleDelete,];
            } });
    const { default: __VLS_116 } = __VLS_112.slots;
    // @ts-ignore
    [];
    var __VLS_112;
    var __VLS_113;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_97;
// @ts-ignore
[];
var __VLS_17;
// @ts-ignore
[];
var __VLS_3;
/** @type {[typeof MenuForm, ]} */ ;
// @ts-ignore
MenuForm;
// @ts-ignore
const __VLS_117 = __VLS_asFunctionalComponent(MenuForm, new MenuForm({
    ...{ 'onSuccess': {} },
    ref: "formRef",
}));
const __VLS_118 = __VLS_117({
    ...{ 'onSuccess': {} },
    ref: "formRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_117));
let __VLS_121;
const __VLS_122 = ({ success: {} },
    { onSuccess: (__VLS_ctx.loadData) });
var __VLS_123 = {};
// @ts-ignore
[loadData,];
var __VLS_119;
var __VLS_120;
// @ts-ignore
var __VLS_124 = __VLS_123;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
