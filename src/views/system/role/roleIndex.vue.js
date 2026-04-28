import { ref, reactive, onMounted } from "vue";
import { getRolePage, deleteRole } from "@/api/sys/role";
import RoleForm from "./RoleForm.vue";
import RoleMenu from "./RoleMenuForm.vue";
const formRef = ref();
const menuRef = ref();
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    name: '',
});
const tableData = reactive({
    records: [],
    total: 0
});
const handleSearch = () => {
    queryParams.value.pageNum = 1;
    loadData();
};
async function loadData() {
    const res = await getRolePage(queryParams.value);
    tableData.records = res.records;
    tableData.total = res.total;
}
function handleAdd() {
    formRef.value.open(null);
}
function handleEdit(row) {
    formRef.value.open(row);
}
function handleAssign(row) {
    menuRef.value.open(row.id);
}
async function handleDelete(row) {
    await deleteRole(row.id);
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
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: "mb-2" },
    ...{ style: {} },
}));
const __VLS_2 = __VLS_1({
    ...{ class: "mb-2" },
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    inline: (true),
    model: (__VLS_ctx.queryParams),
}));
const __VLS_8 = __VLS_7({
    inline: (true),
    model: (__VLS_ctx.queryParams),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    label: "角色名称",
}));
const __VLS_14 = __VLS_13({
    label: "角色名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
const { default: __VLS_17 } = __VLS_15.slots;
const __VLS_18 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
    modelValue: (__VLS_ctx.queryParams.name),
    placeholder: "角色名称",
}));
const __VLS_20 = __VLS_19({
    modelValue: (__VLS_ctx.queryParams.name),
    placeholder: "角色名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
// @ts-ignore
[queryParams, queryParams,];
// @ts-ignore
[];
var __VLS_15;
const __VLS_24 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
const { default: __VLS_29 } = __VLS_27.slots;
const __VLS_30 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_32 = __VLS_31({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
let __VLS_35;
const __VLS_36 = ({ click: {} },
    { onClick: (__VLS_ctx.handleSearch) });
const { default: __VLS_37 } = __VLS_33.slots;
// @ts-ignore
[handleSearch,];
var __VLS_33;
var __VLS_34;
const __VLS_38 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    ...{ 'onClick': {} },
}));
const __VLS_40 = __VLS_39({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
let __VLS_43;
const __VLS_44 = ({ click: {} },
    { onClick: (__VLS_ctx.handleReset) });
const { default: __VLS_45 } = __VLS_41.slots;
// @ts-ignore
[handleReset,];
var __VLS_41;
var __VLS_42;
const __VLS_46 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    ...{ 'onClick': {} },
    type: "success",
}));
const __VLS_48 = __VLS_47({
    ...{ 'onClick': {} },
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
let __VLS_51;
const __VLS_52 = ({ click: {} },
    { onClick: (__VLS_ctx.handleAdd) });
const { default: __VLS_53 } = __VLS_49.slots;
// @ts-ignore
[handleAdd,];
var __VLS_49;
var __VLS_50;
// @ts-ignore
[];
var __VLS_27;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_54 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({}));
const __VLS_56 = __VLS_55({}, ...__VLS_functionalComponentArgsRest(__VLS_55));
const { default: __VLS_59 } = __VLS_57.slots;
const __VLS_60 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    data: (__VLS_ctx.tableData.records),
    border: true,
    ...{ style: {} },
    height: "calc(100vh - 235px)",
}));
const __VLS_62 = __VLS_61({
    data: (__VLS_ctx.tableData.records),
    border: true,
    ...{ style: {} },
    height: "calc(100vh - 235px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
const __VLS_66 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    type: "index",
    width: "50",
}));
const __VLS_68 = __VLS_67({
    type: "index",
    width: "50",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
// @ts-ignore
[tableData,];
const __VLS_72 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    prop: "name",
    label: "角色名称",
}));
const __VLS_74 = __VLS_73({
    prop: "name",
    label: "角色名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
// @ts-ignore
[];
const __VLS_78 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
    prop: "code",
    label: "角色编码",
}));
const __VLS_80 = __VLS_79({
    prop: "code",
    label: "角色编码",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
// @ts-ignore
[];
const __VLS_84 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    prop: "sort",
    label: "排序",
    width: "80",
}));
const __VLS_86 = __VLS_85({
    prop: "sort",
    label: "排序",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
// @ts-ignore
[];
const __VLS_90 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    prop: "status",
    label: "状态",
    width: "100",
}));
const __VLS_92 = __VLS_91({
    prop: "status",
    label: "状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const { default: __VLS_95 } = __VLS_93.slots;
{
    const { default: __VLS_96 } = __VLS_93.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_96);
    const __VLS_97 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({
        type: (row.status === 1 ? 'success' : 'danger'),
    }));
    const __VLS_99 = __VLS_98({
        type: (row.status === 1 ? 'success' : 'danger'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_98));
    const { default: __VLS_102 } = __VLS_100.slots;
    (row.status === 1 ? "正常" : "禁用");
    // @ts-ignore
    [];
    var __VLS_100;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_93;
const __VLS_103 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
    label: "操作",
    width: "260",
}));
const __VLS_105 = __VLS_104({
    label: "操作",
    width: "260",
}, ...__VLS_functionalComponentArgsRest(__VLS_104));
const { default: __VLS_108 } = __VLS_106.slots;
{
    const { default: __VLS_109 } = __VLS_106.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_109);
    const __VLS_110 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_112 = __VLS_111({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_111));
    let __VLS_115;
    const __VLS_116 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleEdit(row);
                // @ts-ignore
                [handleEdit,];
            } });
    const { default: __VLS_117 } = __VLS_113.slots;
    // @ts-ignore
    [];
    var __VLS_113;
    var __VLS_114;
    const __VLS_118 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_120 = __VLS_119({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_119));
    let __VLS_123;
    const __VLS_124 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleAssign(row);
                // @ts-ignore
                [handleAssign,];
            } });
    const { default: __VLS_125 } = __VLS_121.slots;
    // @ts-ignore
    [];
    var __VLS_121;
    var __VLS_122;
    const __VLS_126 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_127 = __VLS_asFunctionalComponent(__VLS_126, new __VLS_126({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }));
    const __VLS_128 = __VLS_127({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }, ...__VLS_functionalComponentArgsRest(__VLS_127));
    let __VLS_131;
    const __VLS_132 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(row);
                // @ts-ignore
                [handleDelete,];
            } });
    const { default: __VLS_133 } = __VLS_129.slots;
    // @ts-ignore
    [];
    var __VLS_129;
    var __VLS_130;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_106;
// @ts-ignore
[];
var __VLS_63;
const __VLS_134 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_135 = __VLS_asFunctionalComponent(__VLS_134, new __VLS_134({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.tableData.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}));
const __VLS_136 = __VLS_135({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.tableData.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_135));
let __VLS_139;
const __VLS_140 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.loadData(); }) });
const __VLS_141 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.loadData(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, tableData, disabled, background, loadData, loadData,];
var __VLS_137;
var __VLS_138;
// @ts-ignore
[];
var __VLS_57;
/** @type {[typeof RoleForm, ]} */ ;
// @ts-ignore
RoleForm;
// @ts-ignore
const __VLS_143 = __VLS_asFunctionalComponent(RoleForm, new RoleForm({
    ...{ 'onRefresh': {} },
    ref: "formRef",
}));
const __VLS_144 = __VLS_143({
    ...{ 'onRefresh': {} },
    ref: "formRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_143));
let __VLS_147;
const __VLS_148 = ({ refresh: {} },
    { onRefresh: (__VLS_ctx.loadData) });
var __VLS_149 = {};
// @ts-ignore
[loadData,];
var __VLS_145;
var __VLS_146;
/** @type {[typeof RoleMenu, ]} */ ;
// @ts-ignore
RoleMenu;
// @ts-ignore
const __VLS_152 = __VLS_asFunctionalComponent(RoleMenu, new RoleMenu({
    ...{ 'onRefresh': {} },
    ref: "menuRef",
}));
const __VLS_153 = __VLS_152({
    ...{ 'onRefresh': {} },
    ref: "menuRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_152));
let __VLS_156;
const __VLS_157 = ({ refresh: {} },
    { onRefresh: (__VLS_ctx.loadData) });
var __VLS_158 = {};
// @ts-ignore
[loadData,];
var __VLS_154;
var __VLS_155;
// @ts-ignore
var __VLS_150 = __VLS_149, __VLS_159 = __VLS_158;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
