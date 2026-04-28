import { listUser } from '@/api/sys/user';
import DictLabel from '@/components/dict/DictLabel.vue';
const props = withDefaults(defineProps(), {
    multiple: true,
    data: undefined,
    userIds: undefined
});
const emit = defineEmits(['confirmCallBack']);
const visible = ref(false);
const loading = ref(false);
const total = ref(0);
const userList = ref([]);
const selectedUsers = ref([]);
const tableRef = ref();
const queryParams = reactive({
    pageNum: 1,
    pageSize: 10,
    username: '',
    mobile: ''
});
function normalizeUser(row) {
    return {
        userId: row.userId ?? row.id,
        userName: row.userName ?? row.username ?? '',
        nickName: row.nickName ?? row.nickname ?? row.userName ?? row.username ?? '',
        deptName: row.deptName,
        phonenumber: row.phonenumber ?? row.mobile,
        status: row.status,
        email: row.email
    };
}
function normalizeStatus(status) {
    if (status === 1 || status === '1') {
        return '1';
    }
    if (status === 0 || status === '0') {
        return '0';
    }
    return String(status ?? '');
}
function toIdList(source) {
    if (source === undefined || source === null || source === '') {
        return [];
    }
    if (Array.isArray(source)) {
        return source.map((item) => String(item));
    }
    return String(source).split(',').filter(Boolean);
}
function syncSelection(rows) {
    nextTick(() => {
        rows.forEach((row) => {
            tableRef.value?.toggleRowSelection(row, true);
        });
    });
}
async function loadList() {
    loading.value = true;
    try {
        const res = await listUser({
            pageNum: queryParams.pageNum,
            pageSize: queryParams.pageSize,
            username: queryParams.username,
            mobile: queryParams.mobile
        });
        const records = Array.isArray(res?.records) ? res.records : [];
        const allowIds = toIdList(props.userIds);
        const normalized = records.map(normalizeUser);
        userList.value = allowIds.length ? normalized.filter((item) => allowIds.includes(String(item.userId))) : normalized;
        total.value = allowIds.length ? userList.value.length : Number(res?.total ?? 0);
        const selectedIds = new Set(selectedUsers.value.map((item) => String(item.userId)));
        syncSelection(userList.value.filter((item) => selectedIds.has(String(item.userId))));
    }
    finally {
        loading.value = false;
    }
}
async function initSelectedUsers() {
    const selectedIds = toIdList(props.data);
    if (!selectedIds.length) {
        selectedUsers.value = [];
        return;
    }
    const res = await listUser({
        pageNum: 1,
        pageSize: 1000
    });
    const records = Array.isArray(res?.records) ? res.records : [];
    selectedUsers.value = records
        .map(normalizeUser)
        .filter((item) => selectedIds.includes(String(item.userId)));
}
function handleSelectionChange(selection) {
    if (!props.multiple) {
        selectedUsers.value = selection.slice(-1);
        return;
    }
    const currentPageIds = new Set(userList.value.map((item) => String(item.userId)));
    const retained = selectedUsers.value.filter((item) => !currentPageIds.has(String(item.userId)));
    selectedUsers.value = [...retained, ...selection];
}
function handleRowClick(row) {
    if (props.multiple) {
        tableRef.value?.toggleRowSelection(row);
        return;
    }
    selectedUsers.value = [row];
}
function removeTag(userId) {
    selectedUsers.value = selectedUsers.value.filter((item) => String(item.userId) !== String(userId));
    const row = userList.value.find((item) => String(item.userId) === String(userId));
    if (row) {
        tableRef.value?.toggleRowSelection(row, false);
    }
}
function handleSearch() {
    queryParams.pageNum = 1;
    loadList();
}
function handleReset() {
    queryParams.pageNum = 1;
    queryParams.pageSize = 10;
    queryParams.username = '';
    queryParams.mobile = '';
    loadList();
}
function confirm() {
    emit('confirmCallBack', selectedUsers.value);
    close();
}
function close() {
    visible.value = false;
}
async function open() {
    visible.value = true;
    await initSelectedUsers();
    await loadList();
}
const __VLS_exposed = {
    open,
    close
};
defineExpose(__VLS_exposed);
const __VLS_defaults = {
    multiple: true,
    data: undefined,
    userIds: undefined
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
const __VLS_0 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.visible),
    title: "选择用户",
    width: "900px",
    appendToBody: true,
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    title: "选择用户",
    width: "900px",
    appendToBody: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    shadow: "never",
    ...{ class: "mb-2" },
}));
const __VLS_9 = __VLS_8({
    shadow: "never",
    ...{ class: "mb-2" },
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
const { default: __VLS_12 } = __VLS_10.slots;
const __VLS_13 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
    model: (__VLS_ctx.queryParams),
    inline: true,
}));
const __VLS_15 = __VLS_14({
    model: (__VLS_ctx.queryParams),
    inline: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const { default: __VLS_18 } = __VLS_16.slots;
const __VLS_19 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    label: "用户名",
}));
const __VLS_21 = __VLS_20({
    label: "用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
const { default: __VLS_24 } = __VLS_22.slots;
const __VLS_25 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.username),
    clearable: true,
    placeholder: "请输入用户名",
}));
const __VLS_27 = __VLS_26({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.username),
    clearable: true,
    placeholder: "请输入用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
let __VLS_30;
const __VLS_31 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.loadList) });
// @ts-ignore
[visible, queryParams, queryParams, loadList,];
var __VLS_28;
var __VLS_29;
// @ts-ignore
[];
var __VLS_22;
const __VLS_33 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({
    label: "手机号",
}));
const __VLS_35 = __VLS_34({
    label: "手机号",
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
const { default: __VLS_38 } = __VLS_36.slots;
const __VLS_39 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.mobile),
    clearable: true,
    placeholder: "请输入手机号",
}));
const __VLS_41 = __VLS_40({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.mobile),
    clearable: true,
    placeholder: "请输入手机号",
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
let __VLS_44;
const __VLS_45 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.loadList) });
// @ts-ignore
[queryParams, loadList,];
var __VLS_42;
var __VLS_43;
// @ts-ignore
[];
var __VLS_36;
const __VLS_47 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_48 = __VLS_asFunctionalComponent(__VLS_47, new __VLS_47({}));
const __VLS_49 = __VLS_48({}, ...__VLS_functionalComponentArgsRest(__VLS_48));
const { default: __VLS_52 } = __VLS_50.slots;
const __VLS_53 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_54 = __VLS_asFunctionalComponent(__VLS_53, new __VLS_53({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_55 = __VLS_54({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_54));
let __VLS_58;
const __VLS_59 = ({ click: {} },
    { onClick: (__VLS_ctx.handleSearch) });
const { default: __VLS_60 } = __VLS_56.slots;
// @ts-ignore
[handleSearch,];
var __VLS_56;
var __VLS_57;
const __VLS_61 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({
    ...{ 'onClick': {} },
}));
const __VLS_63 = __VLS_62({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_62));
let __VLS_66;
const __VLS_67 = ({ click: {} },
    { onClick: (__VLS_ctx.handleReset) });
const { default: __VLS_68 } = __VLS_64.slots;
// @ts-ignore
[handleReset,];
var __VLS_64;
var __VLS_65;
// @ts-ignore
[];
var __VLS_50;
// @ts-ignore
[];
var __VLS_16;
// @ts-ignore
[];
var __VLS_10;
const __VLS_69 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    shadow: "never",
}));
const __VLS_71 = __VLS_70({
    shadow: "never",
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
const { default: __VLS_74 } = __VLS_72.slots;
if (__VLS_ctx.multiple && __VLS_ctx.selectedUsers.length) {
    {
        const { header: __VLS_75 } = __VLS_72.slots;
        for (const [item] of __VLS_getVForSourceType((__VLS_ctx.selectedUsers))) {
            const __VLS_76 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
                ...{ 'onClose': {} },
                key: (item.userId),
                closable: true,
                ...{ style: {} },
            }));
            const __VLS_78 = __VLS_77({
                ...{ 'onClose': {} },
                key: (item.userId),
                closable: true,
                ...{ style: {} },
            }, ...__VLS_functionalComponentArgsRest(__VLS_77));
            let __VLS_81;
            const __VLS_82 = ({ close: {} },
                { onClose: (...[$event]) => {
                        if (!(__VLS_ctx.multiple && __VLS_ctx.selectedUsers.length))
                            return;
                        __VLS_ctx.removeTag(item.userId);
                        // @ts-ignore
                        [multiple, selectedUsers, selectedUsers, removeTag,];
                    } });
            const { default: __VLS_83 } = __VLS_79.slots;
            (item.nickName);
            // @ts-ignore
            [];
            var __VLS_79;
            var __VLS_80;
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
    }
}
const __VLS_84 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    ...{ 'onSelectionChange': {} },
    ...{ 'onRowClick': {} },
    data: (__VLS_ctx.userList),
    border: true,
    rowKey: "userId",
}));
const __VLS_86 = __VLS_85({
    ...{ 'onSelectionChange': {} },
    ...{ 'onRowClick': {} },
    data: (__VLS_ctx.userList),
    border: true,
    rowKey: "userId",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
let __VLS_89;
const __VLS_90 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
const __VLS_91 = ({ rowClick: {} },
    { onRowClick: (__VLS_ctx.handleRowClick) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_92 } = __VLS_87.slots;
if (__VLS_ctx.multiple) {
    const __VLS_93 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_94 = __VLS_asFunctionalComponent(__VLS_93, new __VLS_93({
        type: "selection",
        width: "55",
    }));
    const __VLS_95 = __VLS_94({
        type: "selection",
        width: "55",
    }, ...__VLS_functionalComponentArgsRest(__VLS_94));
    // @ts-ignore
    [multiple, userList, handleSelectionChange, handleRowClick, vLoading, loading,];
}
const __VLS_99 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
    prop: "userName",
    label: "用户名",
    minWidth: "140",
}));
const __VLS_101 = __VLS_100({
    prop: "userName",
    label: "用户名",
    minWidth: "140",
}, ...__VLS_functionalComponentArgsRest(__VLS_100));
// @ts-ignore
[];
const __VLS_105 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_106 = __VLS_asFunctionalComponent(__VLS_105, new __VLS_105({
    prop: "nickName",
    label: "昵称",
    minWidth: "120",
}));
const __VLS_107 = __VLS_106({
    prop: "nickName",
    label: "昵称",
    minWidth: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_106));
// @ts-ignore
[];
const __VLS_111 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
    prop: "deptName",
    label: "部门",
    minWidth: "140",
}));
const __VLS_113 = __VLS_112({
    prop: "deptName",
    label: "部门",
    minWidth: "140",
}, ...__VLS_functionalComponentArgsRest(__VLS_112));
// @ts-ignore
[];
const __VLS_117 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
    prop: "phonenumber",
    label: "手机号",
    minWidth: "140",
}));
const __VLS_119 = __VLS_118({
    prop: "phonenumber",
    label: "手机号",
    minWidth: "140",
}, ...__VLS_functionalComponentArgsRest(__VLS_118));
// @ts-ignore
[];
const __VLS_123 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_124 = __VLS_asFunctionalComponent(__VLS_123, new __VLS_123({
    label: "状态",
    minWidth: "100",
}));
const __VLS_125 = __VLS_124({
    label: "状态",
    minWidth: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_124));
const { default: __VLS_128 } = __VLS_126.slots;
{
    const { default: __VLS_129 } = __VLS_126.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_129);
    /** @type {[typeof DictLabel, ]} */ ;
    // @ts-ignore
    DictLabel;
    // @ts-ignore
    const __VLS_130 = __VLS_asFunctionalComponent(DictLabel, new DictLabel({
        modelValue: (__VLS_ctx.normalizeStatus(row.status)),
        code: "sys_normal_disable",
    }));
    const __VLS_131 = __VLS_130({
        modelValue: (__VLS_ctx.normalizeStatus(row.status)),
        code: "sys_normal_disable",
    }, ...__VLS_functionalComponentArgsRest(__VLS_130));
    // @ts-ignore
    [normalizeStatus,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_126;
// @ts-ignore
[];
var __VLS_87;
var __VLS_88;
const __VLS_135 = {}.Pagination;
/** @type {[typeof ___VLS_components.Pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_137 = __VLS_136({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_136));
let __VLS_140;
const __VLS_141 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.loadList) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, loadList, total, total,];
var __VLS_138;
var __VLS_139;
// @ts-ignore
[];
var __VLS_72;
{
    const { footer: __VLS_143 } = __VLS_3.slots;
    const __VLS_144 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
        ...{ 'onClick': {} },
    }));
    const __VLS_146 = __VLS_145({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_145));
    let __VLS_149;
    const __VLS_150 = ({ click: {} },
        { onClick: (__VLS_ctx.close) });
    const { default: __VLS_151 } = __VLS_147.slots;
    // @ts-ignore
    [close,];
    var __VLS_147;
    var __VLS_148;
    const __VLS_152 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_154 = __VLS_153({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_153));
    let __VLS_157;
    const __VLS_158 = ({ click: {} },
        { onClick: (__VLS_ctx.confirm) });
    const { default: __VLS_159 } = __VLS_155.slots;
    // @ts-ignore
    [confirm,];
    var __VLS_155;
    var __VLS_156;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
    __typeProps: {},
    props: {},
});
export default {};
