import { onMounted, ref } from 'vue';
import { deleteDept, getDeptTree } from '@/api/sys/dept';
import DeptForm from './DeptForm.vue';
const deptTree = ref([]);
const formRef = ref();
async function loadTree() {
    deptTree.value = await getDeptTree();
}
function handleAdd() {
    formRef.value.open(null, deptTree.value);
}
function handleEdit(row) {
    formRef.value.open(row, deptTree.value);
}
async function handleDelete(row) {
    await deleteDept(row.id);
    await loadTree();
}
onMounted(loadTree);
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
    data: (__VLS_ctx.deptTree),
    rowKey: "id",
    border: true,
    defaultExpandAll: true,
    height: "calc(100vh - 175px)",
}));
const __VLS_16 = __VLS_15({
    data: (__VLS_ctx.deptTree),
    rowKey: "id",
    border: true,
    defaultExpandAll: true,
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
[deptTree,];
const __VLS_26 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    prop: "name",
    label: "机构名称",
    minWidth: "220",
}));
const __VLS_28 = __VLS_27({
    prop: "name",
    label: "机构名称",
    minWidth: "220",
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
// @ts-ignore
[];
const __VLS_32 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    prop: "sort",
    label: "排序",
    width: "80",
}));
const __VLS_34 = __VLS_33({
    prop: "sort",
    label: "排序",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
// @ts-ignore
[];
const __VLS_38 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    prop: "status",
    label: "状态",
    width: "100",
}));
const __VLS_40 = __VLS_39({
    prop: "status",
    label: "状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
const { default: __VLS_43 } = __VLS_41.slots;
{
    const { default: __VLS_44 } = __VLS_41.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_44);
    const __VLS_45 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
        type: (row.status === 1 ? 'success' : 'danger'),
    }));
    const __VLS_47 = __VLS_46({
        type: (row.status === 1 ? 'success' : 'danger'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_46));
    const { default: __VLS_50 } = __VLS_48.slots;
    (row.status === 1 ? '正常' : '禁用');
    // @ts-ignore
    [];
    var __VLS_48;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_41;
const __VLS_51 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({
    label: "操作",
    width: "200",
}));
const __VLS_53 = __VLS_52({
    label: "操作",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
const { default: __VLS_56 } = __VLS_54.slots;
{
    const { default: __VLS_57 } = __VLS_54.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_57);
    const __VLS_58 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_59 = __VLS_asFunctionalComponent(__VLS_58, new __VLS_58({
        ...{ 'onClick': {} },
        type: "primary",
        text: true,
    }));
    const __VLS_60 = __VLS_59({
        ...{ 'onClick': {} },
        type: "primary",
        text: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_59));
    let __VLS_63;
    const __VLS_64 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleEdit(row);
                // @ts-ignore
                [handleEdit,];
            } });
    const { default: __VLS_65 } = __VLS_61.slots;
    // @ts-ignore
    [];
    var __VLS_61;
    var __VLS_62;
    const __VLS_66 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
        ...{ 'onClick': {} },
        type: "danger",
        text: true,
    }));
    const __VLS_68 = __VLS_67({
        ...{ 'onClick': {} },
        type: "danger",
        text: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_67));
    let __VLS_71;
    const __VLS_72 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(row);
                // @ts-ignore
                [handleDelete,];
            } });
    const { default: __VLS_73 } = __VLS_69.slots;
    // @ts-ignore
    [];
    var __VLS_69;
    var __VLS_70;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_54;
// @ts-ignore
[];
var __VLS_17;
// @ts-ignore
[];
var __VLS_3;
/** @type {[typeof DeptForm, ]} */ ;
// @ts-ignore
DeptForm;
// @ts-ignore
const __VLS_74 = __VLS_asFunctionalComponent(DeptForm, new DeptForm({
    ...{ 'onSuccess': {} },
    ref: "formRef",
}));
const __VLS_75 = __VLS_74({
    ...{ 'onSuccess': {} },
    ref: "formRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_74));
let __VLS_78;
const __VLS_79 = ({ success: {} },
    { onSuccess: (__VLS_ctx.loadTree) });
var __VLS_80 = {};
// @ts-ignore
[loadTree,];
var __VLS_76;
var __VLS_77;
// @ts-ignore
var __VLS_81 = __VLS_80;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
