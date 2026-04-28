import { ref, onMounted } from 'vue';
import { listUser, deleteUser, resetPwd } from '@/api/sys/user';
import UserForm from './UserForm.vue';
import { ElMessageBox, ElMessage } from 'element-plus';
const loading = ref(false); // 在 script setup 中添加以下接口定义
const tableData = ref([]);
const total = ref(0);
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    username: '',
    mobile: '',
    email: '',
    status: ''
});
const formRef = ref();
const getList = async () => {
    loading.value = true;
    try {
        const data = await listUser(queryParams.value);
        console.log("data");
        console.log(data);
        tableData.value = data.records;
        total.value = data.total;
    }
    finally {
        loading.value = false;
    }
};
const handleSearch = () => {
    queryParams.value.pageNum = 1;
    getList();
};
const handleReset = () => {
    queryParams.value = {
        pageNum: 1,
        pageSize: 10,
        username: '',
        mobile: '',
        status: ''
    };
    getList();
};
const handleAdd = () => {
    formRef.value.open('add');
};
const handleEdit = (row) => {
    formRef.value.open('edit', row.id);
};
const handleDelete = (row) => {
    ElMessageBox.confirm(`确认删除用户 “${row.username}” ?`, '提示', {
        type: 'warning'
    }).then(async () => {
        await deleteUser(row.id);
        ElMessage.success('删除成功');
        await getList();
    });
};
const handleResetPwd = (row) => {
    ElMessageBox.confirm(`确认重置用户 ${row.username} 的密码？`, '提示', {
        type: 'warning'
    }).then(async () => {
        await resetPwd(row.id);
        ElMessage.success('密码已重置');
    });
};
onMounted(getList);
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
    label: "用户名",
}));
const __VLS_14 = __VLS_13({
    label: "用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
const { default: __VLS_17 } = __VLS_15.slots;
const __VLS_18 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
    modelValue: (__VLS_ctx.queryParams.username),
    placeholder: "用户名",
}));
const __VLS_20 = __VLS_19({
    modelValue: (__VLS_ctx.queryParams.username),
    placeholder: "用户名",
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
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    label: "手机号",
}));
const __VLS_26 = __VLS_25({
    label: "手机号",
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
const { default: __VLS_29 } = __VLS_27.slots;
const __VLS_30 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
    modelValue: (__VLS_ctx.queryParams.mobile),
    placeholder: "手机号",
}));
const __VLS_32 = __VLS_31({
    modelValue: (__VLS_ctx.queryParams.mobile),
    placeholder: "手机号",
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
// @ts-ignore
[queryParams,];
// @ts-ignore
[];
var __VLS_27;
const __VLS_36 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
    label: "状态",
}));
const __VLS_38 = __VLS_37({
    label: "状态",
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
const { default: __VLS_41 } = __VLS_39.slots;
const __VLS_42 = {}.ElSelect;
/** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
// @ts-ignore
ElSelect;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    modelValue: (__VLS_ctx.queryParams.status),
    clearable: true,
    placeholder: "状态",
    ...{ style: {} },
}));
const __VLS_44 = __VLS_43({
    modelValue: (__VLS_ctx.queryParams.status),
    clearable: true,
    placeholder: "状态",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
const { default: __VLS_47 } = __VLS_45.slots;
const __VLS_48 = {}.ElOption;
/** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
// @ts-ignore
ElOption;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    label: "正常",
    value: "1",
}));
const __VLS_50 = __VLS_49({
    label: "正常",
    value: "1",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
// @ts-ignore
[queryParams,];
const __VLS_54 = {}.ElOption;
/** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
// @ts-ignore
ElOption;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    label: "禁用",
    value: "0",
}));
const __VLS_56 = __VLS_55({
    label: "禁用",
    value: "0",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_45;
// @ts-ignore
[];
var __VLS_39;
const __VLS_60 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({}));
const __VLS_62 = __VLS_61({}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
const __VLS_66 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_68 = __VLS_67({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
let __VLS_71;
const __VLS_72 = ({ click: {} },
    { onClick: (__VLS_ctx.handleSearch) });
const { default: __VLS_73 } = __VLS_69.slots;
// @ts-ignore
[handleSearch,];
var __VLS_69;
var __VLS_70;
const __VLS_74 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    ...{ 'onClick': {} },
}));
const __VLS_76 = __VLS_75({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
let __VLS_79;
const __VLS_80 = ({ click: {} },
    { onClick: (__VLS_ctx.handleReset) });
const { default: __VLS_81 } = __VLS_77.slots;
// @ts-ignore
[handleReset,];
var __VLS_77;
var __VLS_78;
const __VLS_82 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
    ...{ 'onClick': {} },
    type: "success",
}));
const __VLS_84 = __VLS_83({
    ...{ 'onClick': {} },
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
let __VLS_87;
const __VLS_88 = ({ click: {} },
    { onClick: (__VLS_ctx.handleAdd) });
const { default: __VLS_89 } = __VLS_85.slots;
// @ts-ignore
[handleAdd,];
var __VLS_85;
var __VLS_86;
const __VLS_90 = {}.ElText;
/** @type {[typeof ___VLS_components.ElText, typeof ___VLS_components.elText, typeof ___VLS_components.ElText, typeof ___VLS_components.elText, ]} */ ;
// @ts-ignore
ElText;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    ...{ class: "mx-1" },
    type: "warning",
}));
const __VLS_92 = __VLS_91({
    ...{ class: "mx-1" },
    type: "warning",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
/** @type {__VLS_StyleScopedClasses['mx-1']} */ ;
const { default: __VLS_95 } = __VLS_93.slots;
// @ts-ignore
[];
var __VLS_93;
// @ts-ignore
[];
var __VLS_63;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
const __VLS_96 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({}));
const __VLS_98 = __VLS_97({}, ...__VLS_functionalComponentArgsRest(__VLS_97));
const { default: __VLS_101 } = __VLS_99.slots;
const __VLS_102 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    data: (__VLS_ctx.tableData),
    border: true,
    height: "calc(100vh - 235px)",
}));
const __VLS_104 = __VLS_103({
    data: (__VLS_ctx.tableData),
    border: true,
    height: "calc(100vh - 235px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_107 } = __VLS_105.slots;
const __VLS_108 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    type: "index",
    width: "50",
}));
const __VLS_110 = __VLS_109({
    type: "index",
    width: "50",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
// @ts-ignore
[tableData, vLoading, loading,];
const __VLS_114 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_115 = __VLS_asFunctionalComponent(__VLS_114, new __VLS_114({
    prop: "username",
    label: "用户名",
}));
const __VLS_116 = __VLS_115({
    prop: "username",
    label: "用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_115));
// @ts-ignore
[];
const __VLS_120 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
    prop: "nickname",
    label: "昵称",
}));
const __VLS_122 = __VLS_121({
    prop: "nickname",
    label: "昵称",
}, ...__VLS_functionalComponentArgsRest(__VLS_121));
// @ts-ignore
[];
const __VLS_126 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_127 = __VLS_asFunctionalComponent(__VLS_126, new __VLS_126({
    prop: "mobile",
    label: "手机号",
}));
const __VLS_128 = __VLS_127({
    prop: "mobile",
    label: "手机号",
}, ...__VLS_functionalComponentArgsRest(__VLS_127));
// @ts-ignore
[];
const __VLS_132 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({
    prop: "email",
    label: "邮箱",
}));
const __VLS_134 = __VLS_133({
    prop: "email",
    label: "邮箱",
}, ...__VLS_functionalComponentArgsRest(__VLS_133));
// @ts-ignore
[];
const __VLS_138 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
    prop: "deptName",
    label: "部门",
}));
const __VLS_140 = __VLS_139({
    prop: "deptName",
    label: "部门",
}, ...__VLS_functionalComponentArgsRest(__VLS_139));
// @ts-ignore
[];
const __VLS_144 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
    prop: "postName",
    label: "岗位",
}));
const __VLS_146 = __VLS_145({
    prop: "postName",
    label: "岗位",
}, ...__VLS_functionalComponentArgsRest(__VLS_145));
// @ts-ignore
[];
const __VLS_150 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({
    prop: "roleName",
    label: "角色",
}));
const __VLS_152 = __VLS_151({
    prop: "roleName",
    label: "角色",
}, ...__VLS_functionalComponentArgsRest(__VLS_151));
// @ts-ignore
[];
const __VLS_156 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
    prop: "status",
    label: "状态",
}));
const __VLS_158 = __VLS_157({
    prop: "status",
    label: "状态",
}, ...__VLS_functionalComponentArgsRest(__VLS_157));
const { default: __VLS_161 } = __VLS_159.slots;
{
    const { default: __VLS_162 } = __VLS_159.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_162);
    if (row.status === 1) {
        const __VLS_163 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_164 = __VLS_asFunctionalComponent(__VLS_163, new __VLS_163({
            type: "success",
        }));
        const __VLS_165 = __VLS_164({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_164));
        const { default: __VLS_168 } = __VLS_166.slots;
        // @ts-ignore
        [];
        var __VLS_166;
    }
    else {
        const __VLS_169 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_170 = __VLS_asFunctionalComponent(__VLS_169, new __VLS_169({
            type: "danger",
        }));
        const __VLS_171 = __VLS_170({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_170));
        const { default: __VLS_174 } = __VLS_172.slots;
        // @ts-ignore
        [];
        var __VLS_172;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_159;
const __VLS_175 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
    label: "操作",
    width: "260",
}));
const __VLS_177 = __VLS_176({
    label: "操作",
    width: "260",
}, ...__VLS_functionalComponentArgsRest(__VLS_176));
const { default: __VLS_180 } = __VLS_178.slots;
{
    const { default: __VLS_181 } = __VLS_178.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_181);
    const __VLS_182 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_183 = __VLS_asFunctionalComponent(__VLS_182, new __VLS_182({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }));
    const __VLS_184 = __VLS_183({
        ...{ 'onClick': {} },
        text: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_183));
    let __VLS_187;
    const __VLS_188 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleEdit(row);
                // @ts-ignore
                [handleEdit,];
            } });
    const { default: __VLS_189 } = __VLS_185.slots;
    // @ts-ignore
    [];
    var __VLS_185;
    var __VLS_186;
    const __VLS_190 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_191 = __VLS_asFunctionalComponent(__VLS_190, new __VLS_190({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }));
    const __VLS_192 = __VLS_191({
        ...{ 'onClick': {} },
        text: true,
        type: "danger",
    }, ...__VLS_functionalComponentArgsRest(__VLS_191));
    let __VLS_195;
    const __VLS_196 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(row);
                // @ts-ignore
                [handleDelete,];
            } });
    const { default: __VLS_197 } = __VLS_193.slots;
    // @ts-ignore
    [];
    var __VLS_193;
    var __VLS_194;
    const __VLS_198 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_199 = __VLS_asFunctionalComponent(__VLS_198, new __VLS_198({
        ...{ 'onClick': {} },
        text: true,
        type: "warning",
    }));
    const __VLS_200 = __VLS_199({
        ...{ 'onClick': {} },
        text: true,
        type: "warning",
    }, ...__VLS_functionalComponentArgsRest(__VLS_199));
    let __VLS_203;
    const __VLS_204 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleResetPwd(row);
                // @ts-ignore
                [handleResetPwd,];
            } });
    const { default: __VLS_205 } = __VLS_201.slots;
    // @ts-ignore
    [];
    var __VLS_201;
    var __VLS_202;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_178;
// @ts-ignore
[];
var __VLS_105;
const __VLS_206 = {}.ElPagination;
/** @type {[typeof ___VLS_components.ElPagination, typeof ___VLS_components.elPagination, ]} */ ;
// @ts-ignore
ElPagination;
// @ts-ignore
const __VLS_207 = __VLS_asFunctionalComponent(__VLS_206, new __VLS_206({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}));
const __VLS_208 = __VLS_207({
    ...{ 'onSizeChange': {} },
    ...{ 'onCurrentChange': {} },
    total: (__VLS_ctx.total),
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    size: (__VLS_ctx.queryParams.pageSize),
    disabled: (__VLS_ctx.disabled),
    background: (__VLS_ctx.background),
    layout: "total, sizes, prev, pager, next, jumper",
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
let __VLS_211;
const __VLS_212 = ({ sizeChange: {} },
    { onSizeChange: ((val) => { __VLS_ctx.queryParams.pageSize = val; __VLS_ctx.getList(); }) });
const __VLS_213 = ({ currentChange: {} },
    { onCurrentChange: ((val) => { __VLS_ctx.queryParams.pageNum = val; __VLS_ctx.getList(); }) });
// @ts-ignore
[queryParams, queryParams, queryParams, queryParams, queryParams, total, disabled, background, getList, getList,];
var __VLS_209;
var __VLS_210;
// @ts-ignore
[];
var __VLS_99;
/** @type {[typeof UserForm, ]} */ ;
// @ts-ignore
UserForm;
// @ts-ignore
const __VLS_215 = __VLS_asFunctionalComponent(UserForm, new UserForm({
    ...{ 'onRefresh': {} },
    ref: "formRef",
}));
const __VLS_216 = __VLS_215({
    ...{ 'onRefresh': {} },
    ref: "formRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_215));
let __VLS_219;
const __VLS_220 = ({ refresh: {} },
    { onRefresh: (__VLS_ctx.getList) });
var __VLS_221 = {};
// @ts-ignore
[getList,];
var __VLS_217;
var __VLS_218;
// @ts-ignore
var __VLS_222 = __VLS_221;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
