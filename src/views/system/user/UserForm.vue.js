import { ref } from 'vue';
import { addUser, getUser, updateUser } from '@/api/sys/user';
import { ElMessage, ElTreeSelect } from 'element-plus';
import { getDeptTree } from '@/api/sys/dept.ts';
import PostAPI from '@/api/sys/post';
import { getRolePage } from '@/api/sys/role';
const emit = defineEmits(['refresh']);
const visible = ref(false);
const title = ref('');
const isEdit = ref(false);
const form = ref({
    id: '',
    username: '',
    password: '',
    nickname: '',
    mobile: '',
    email: '',
    status: 1,
    deptId: null,
});
const deptTree = ref([]);
const queryOptions = ref([]);
const queryRoleOptions = ref([]);
const rules = ref({
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
    mobile: [{ required: false, message: '请输入手机号', trigger: 'blur' }],
    email: [{ required: false, message: '请输入邮箱', trigger: 'blur' }],
});
const formRef = ref();
const open = async (mode, id) => {
    visible.value = true;
    isEdit.value = mode === 'edit';
    title.value = isEdit.value ? '编辑用户' : '新增用户';
    deptTree.value = await getDeptTree();
    // if (form.value.deptId) {
    await queryPost();
    // }
    await queryRolePost();
    if (isEdit.value && id) {
        form.value = await getUser(id);
    }
    else {
        form.value = {
            id: '',
            username: '',
            password: '',
            nickname: '',
            mobile: '',
            status: 1,
            deptId: null,
            postId: null,
            email: '',
        };
    }
};
const queryPost = async () => {
    queryOptions.value = await PostAPI.getPage({}).then((data) => {
        return data.records.map((item) => {
            return {
                id: item.id,
                name: item.postName,
                deptName: item.deptName,
            };
        });
    });
};
const queryRolePost = async () => {
    queryRoleOptions.value = await getRolePage({ pageSize: 1000, pageNum: 1 }).then((data) => {
        return data.records.map((item) => {
            return {
                id: item.id,
                name: item.name,
            };
        });
    });
};
const submit = () => {
    formRef.value.validate(async (valid) => {
        if (!valid)
            return;
        if (isEdit.value) {
            await updateUser(form.value);
            ElMessage.success('修改成功');
        }
        else {
            await addUser(form.value);
            ElMessage.success('新增成功');
        }
        visible.value = false;
        emit('refresh');
    });
};
const __VLS_exposed = { open };
defineExpose(__VLS_exposed);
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
    title: (__VLS_ctx.title),
    width: "500px",
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    title: (__VLS_ctx.title),
    width: "500px",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    ref: "formRef",
    labelWidth: "80px",
}));
const __VLS_9 = __VLS_8({
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    ref: "formRef",
    labelWidth: "80px",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
var __VLS_12 = {};
const { default: __VLS_14 } = __VLS_10.slots;
const __VLS_15 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    label: "用户名",
    prop: "username",
}));
const __VLS_17 = __VLS_16({
    label: "用户名",
    prop: "username",
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
const { default: __VLS_20 } = __VLS_18.slots;
const __VLS_21 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
    modelValue: (__VLS_ctx.form.username),
}));
const __VLS_23 = __VLS_22({
    modelValue: (__VLS_ctx.form.username),
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
// @ts-ignore
[visible, title, form, form, rules,];
// @ts-ignore
[];
var __VLS_18;
if (!__VLS_ctx.isEdit) {
    const __VLS_27 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_28 = __VLS_asFunctionalComponent(__VLS_27, new __VLS_27({
        label: "密码",
        prop: "password",
    }));
    const __VLS_29 = __VLS_28({
        label: "密码",
        prop: "password",
    }, ...__VLS_functionalComponentArgsRest(__VLS_28));
    const { default: __VLS_32 } = __VLS_30.slots;
    const __VLS_33 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({
        type: "password",
        modelValue: (__VLS_ctx.form.password),
    }));
    const __VLS_35 = __VLS_34({
        type: "password",
        modelValue: (__VLS_ctx.form.password),
    }, ...__VLS_functionalComponentArgsRest(__VLS_34));
    // @ts-ignore
    [form, isEdit,];
    // @ts-ignore
    [];
    var __VLS_30;
}
const __VLS_39 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
    label: "昵称",
    prop: "nickname",
}));
const __VLS_41 = __VLS_40({
    label: "昵称",
    prop: "nickname",
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
const { default: __VLS_44 } = __VLS_42.slots;
const __VLS_45 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
    modelValue: (__VLS_ctx.form.nickname),
}));
const __VLS_47 = __VLS_46({
    modelValue: (__VLS_ctx.form.nickname),
}, ...__VLS_functionalComponentArgsRest(__VLS_46));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_42;
const __VLS_51 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({
    label: "手机号",
    prop: "mobile",
}));
const __VLS_53 = __VLS_52({
    label: "手机号",
    prop: "mobile",
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
const { default: __VLS_56 } = __VLS_54.slots;
const __VLS_57 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
    modelValue: (__VLS_ctx.form.mobile),
}));
const __VLS_59 = __VLS_58({
    modelValue: (__VLS_ctx.form.mobile),
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_54;
const __VLS_63 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_64 = __VLS_asFunctionalComponent(__VLS_63, new __VLS_63({
    label: "邮箱",
    prop: "email",
}));
const __VLS_65 = __VLS_64({
    label: "邮箱",
    prop: "email",
}, ...__VLS_functionalComponentArgsRest(__VLS_64));
const { default: __VLS_68 } = __VLS_66.slots;
const __VLS_69 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    modelValue: (__VLS_ctx.form.email),
}));
const __VLS_71 = __VLS_70({
    modelValue: (__VLS_ctx.form.email),
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_66;
const __VLS_75 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_76 = __VLS_asFunctionalComponent(__VLS_75, new __VLS_75({
    label: "部门",
    prop: "deptId",
}));
const __VLS_77 = __VLS_76({
    label: "部门",
    prop: "deptId",
}, ...__VLS_functionalComponentArgsRest(__VLS_76));
const { default: __VLS_80 } = __VLS_78.slots;
const __VLS_81 = {}.ElTreeSelect;
/** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
// @ts-ignore
ElTreeSelect;
// @ts-ignore
const __VLS_82 = __VLS_asFunctionalComponent(__VLS_81, new __VLS_81({
    modelValue: (__VLS_ctx.form.deptId),
    data: (__VLS_ctx.deptTree),
    checkStrictly: true,
    placeholder: "请选择机构",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}));
const __VLS_83 = __VLS_82({
    modelValue: (__VLS_ctx.form.deptId),
    data: (__VLS_ctx.deptTree),
    checkStrictly: true,
    placeholder: "请选择机构",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_82));
// @ts-ignore
[form, deptTree,];
// @ts-ignore
[];
var __VLS_78;
const __VLS_87 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_88 = __VLS_asFunctionalComponent(__VLS_87, new __VLS_87({
    label: "岗位",
    prop: "deptId",
}));
const __VLS_89 = __VLS_88({
    label: "岗位",
    prop: "deptId",
}, ...__VLS_functionalComponentArgsRest(__VLS_88));
const { default: __VLS_92 } = __VLS_90.slots;
const __VLS_93 = {}.ElSelect;
/** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
// @ts-ignore
ElSelect;
// @ts-ignore
const __VLS_94 = __VLS_asFunctionalComponent(__VLS_93, new __VLS_93({
    modelValue: (__VLS_ctx.form.postId),
    placeholder: "请选择",
}));
const __VLS_95 = __VLS_94({
    modelValue: (__VLS_ctx.form.postId),
    placeholder: "请选择",
}, ...__VLS_functionalComponentArgsRest(__VLS_94));
const { default: __VLS_98 } = __VLS_96.slots;
for (const [item, key] of __VLS_getVForSourceType((__VLS_ctx.queryOptions))) {
    const __VLS_99 = {}.ElOption;
    /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
    // @ts-ignore
    ElOption;
    // @ts-ignore
    const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
        key: (key),
        label: (item.deptName + ' / ' + item.name),
        value: (item.id),
    }));
    const __VLS_101 = __VLS_100({
        key: (key),
        label: (item.deptName + ' / ' + item.name),
        value: (item.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_100));
    // @ts-ignore
    [form, queryOptions,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_96;
// @ts-ignore
[];
var __VLS_90;
const __VLS_105 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_106 = __VLS_asFunctionalComponent(__VLS_105, new __VLS_105({
    label: "角色",
    prop: "roleId",
}));
const __VLS_107 = __VLS_106({
    label: "角色",
    prop: "roleId",
}, ...__VLS_functionalComponentArgsRest(__VLS_106));
const { default: __VLS_110 } = __VLS_108.slots;
const __VLS_111 = {}.ElSelect;
/** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
// @ts-ignore
ElSelect;
// @ts-ignore
const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
    modelValue: (__VLS_ctx.form.roleId),
    placeholder: "请选择",
}));
const __VLS_113 = __VLS_112({
    modelValue: (__VLS_ctx.form.roleId),
    placeholder: "请选择",
}, ...__VLS_functionalComponentArgsRest(__VLS_112));
const { default: __VLS_116 } = __VLS_114.slots;
for (const [item, key] of __VLS_getVForSourceType((__VLS_ctx.queryRoleOptions))) {
    const __VLS_117 = {}.ElOption;
    /** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
    // @ts-ignore
    ElOption;
    // @ts-ignore
    const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
        key: (key),
        label: (item.name),
        value: (item.id),
    }));
    const __VLS_119 = __VLS_118({
        key: (key),
        label: (item.name),
        value: (item.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_118));
    // @ts-ignore
    [form, queryRoleOptions,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_114;
// @ts-ignore
[];
var __VLS_108;
const __VLS_123 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_124 = __VLS_asFunctionalComponent(__VLS_123, new __VLS_123({
    label: "状态",
    prop: "status",
}));
const __VLS_125 = __VLS_124({
    label: "状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_124));
const { default: __VLS_128 } = __VLS_126.slots;
const __VLS_129 = {}.ElSelect;
/** @type {[typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, typeof ___VLS_components.ElSelect, typeof ___VLS_components.elSelect, ]} */ ;
// @ts-ignore
ElSelect;
// @ts-ignore
const __VLS_130 = __VLS_asFunctionalComponent(__VLS_129, new __VLS_129({
    modelValue: (__VLS_ctx.form.status),
}));
const __VLS_131 = __VLS_130({
    modelValue: (__VLS_ctx.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_130));
const { default: __VLS_134 } = __VLS_132.slots;
const __VLS_135 = {}.ElOption;
/** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
// @ts-ignore
ElOption;
// @ts-ignore
const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
    label: "正常",
    value: (1),
}));
const __VLS_137 = __VLS_136({
    label: "正常",
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_136));
// @ts-ignore
[form,];
const __VLS_141 = {}.ElOption;
/** @type {[typeof ___VLS_components.ElOption, typeof ___VLS_components.elOption, ]} */ ;
// @ts-ignore
ElOption;
// @ts-ignore
const __VLS_142 = __VLS_asFunctionalComponent(__VLS_141, new __VLS_141({
    label: "禁用",
    value: (0),
}));
const __VLS_143 = __VLS_142({
    label: "禁用",
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_142));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_132;
// @ts-ignore
[];
var __VLS_126;
// @ts-ignore
[];
var __VLS_10;
{
    const { footer: __VLS_147 } = __VLS_3.slots;
    const __VLS_148 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_149 = __VLS_asFunctionalComponent(__VLS_148, new __VLS_148({
        ...{ 'onClick': {} },
    }));
    const __VLS_150 = __VLS_149({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_149));
    let __VLS_153;
    const __VLS_154 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.visible = false;
                // @ts-ignore
                [visible,];
            } });
    const { default: __VLS_155 } = __VLS_151.slots;
    // @ts-ignore
    [];
    var __VLS_151;
    var __VLS_152;
    const __VLS_156 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_158 = __VLS_157({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_157));
    let __VLS_161;
    const __VLS_162 = ({ click: {} },
        { onClick: (__VLS_ctx.submit) });
    const { default: __VLS_163 } = __VLS_159.slots;
    // @ts-ignore
    [submit,];
    var __VLS_159;
    var __VLS_160;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
var __VLS_13 = __VLS_12;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
});
export default {};
