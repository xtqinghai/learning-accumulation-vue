import { reactive, ref } from "vue";
import { getMenuTree, addMenu, updateMenu, getMenu } from "@/api/sys/menu";
// 添加这一行来声明自定义事件
const emit = defineEmits(['success']); // 👈 添加这行
const visible = ref(false);
const isEdit = ref(false);
const formRef = ref();
const menuTree = ref([]);
const form = reactive({
    id: undefined,
    parentId: 0,
    name: "",
    type: 1,
    path: "",
    component: "",
    icon: "",
    sort: 0,
    status: 1
});
const rules = {
    name: [{ required: true, message: "请输入菜单名称", trigger: "blur" }],
    type: [{ required: true }],
    parentId: [{ required: true }]
};
async function open(id) {
    visible.value = true;
    const treeData = await getMenuTree();
    menuTree.value = [{ id: 0, name: "顶级菜单", children: treeData }];
    if (id) {
        isEdit.value = true;
        Object.assign(form, await getMenu(id));
    }
    else {
        isEdit.value = false;
        Object.assign(form, {
            id: undefined,
            parentId: 0,
            name: "",
            type: 1,
            path: "",
            component: "",
            icon: "",
            sort: 0,
            status: 1
        });
    }
}
async function submit() {
    await formRef.value.validate();
    if (isEdit.value) {
        await updateMenu(form);
    }
    else {
        await addMenu(form);
    }
    visible.value = false;
    emit("success");
}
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
    title: (__VLS_ctx.isEdit ? '编辑菜单' : '新增菜单'),
    width: "600px",
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    title: (__VLS_ctx.isEdit ? '编辑菜单' : '新增菜单'),
    width: "600px",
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
    labelWidth: "120px",
}));
const __VLS_9 = __VLS_8({
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    ref: "formRef",
    labelWidth: "120px",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
var __VLS_12 = {};
const { default: __VLS_14 } = __VLS_10.slots;
const __VLS_15 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    label: "上级菜单",
    prop: "parentId",
}));
const __VLS_17 = __VLS_16({
    label: "上级菜单",
    prop: "parentId",
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
const { default: __VLS_20 } = __VLS_18.slots;
const __VLS_21 = {}.ElTreeSelect;
/** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
// @ts-ignore
ElTreeSelect;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
    modelValue: (__VLS_ctx.form.parentId),
    data: (__VLS_ctx.menuTree),
    checkStrictly: true,
    placeholder: "请选择上级菜单",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}));
const __VLS_23 = __VLS_22({
    modelValue: (__VLS_ctx.form.parentId),
    data: (__VLS_ctx.menuTree),
    checkStrictly: true,
    placeholder: "请选择上级菜单",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
// @ts-ignore
[visible, isEdit, form, form, rules, menuTree,];
// @ts-ignore
[];
var __VLS_18;
const __VLS_27 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_28 = __VLS_asFunctionalComponent(__VLS_27, new __VLS_27({
    label: "菜单名称",
    prop: "name",
}));
const __VLS_29 = __VLS_28({
    label: "菜单名称",
    prop: "name",
}, ...__VLS_functionalComponentArgsRest(__VLS_28));
const { default: __VLS_32 } = __VLS_30.slots;
const __VLS_33 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({
    modelValue: (__VLS_ctx.form.name),
}));
const __VLS_35 = __VLS_34({
    modelValue: (__VLS_ctx.form.name),
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_30;
const __VLS_39 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
    label: "类型",
    prop: "type",
}));
const __VLS_41 = __VLS_40({
    label: "类型",
    prop: "type",
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
const { default: __VLS_44 } = __VLS_42.slots;
const __VLS_45 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
    modelValue: (__VLS_ctx.form.type),
}));
const __VLS_47 = __VLS_46({
    modelValue: (__VLS_ctx.form.type),
}, ...__VLS_functionalComponentArgsRest(__VLS_46));
const { default: __VLS_50 } = __VLS_48.slots;
const __VLS_51 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({
    label: (0),
}));
const __VLS_53 = __VLS_52({
    label: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
const { default: __VLS_56 } = __VLS_54.slots;
// @ts-ignore
[form,];
var __VLS_54;
const __VLS_57 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
    label: (1),
}));
const __VLS_59 = __VLS_58({
    label: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
const { default: __VLS_62 } = __VLS_60.slots;
// @ts-ignore
[];
var __VLS_60;
const __VLS_63 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_64 = __VLS_asFunctionalComponent(__VLS_63, new __VLS_63({
    label: (2),
}));
const __VLS_65 = __VLS_64({
    label: (2),
}, ...__VLS_functionalComponentArgsRest(__VLS_64));
const { default: __VLS_68 } = __VLS_66.slots;
// @ts-ignore
[];
var __VLS_66;
const __VLS_69 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    label: (3),
}));
const __VLS_71 = __VLS_70({
    label: (3),
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
const { default: __VLS_74 } = __VLS_72.slots;
// @ts-ignore
[];
var __VLS_72;
// @ts-ignore
[];
var __VLS_48;
// @ts-ignore
[];
var __VLS_42;
if (__VLS_ctx.form.type !== 2) {
    const __VLS_75 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_76 = __VLS_asFunctionalComponent(__VLS_75, new __VLS_75({
        label: "路由路径",
        prop: "path",
    }));
    const __VLS_77 = __VLS_76({
        label: "路由路径",
        prop: "path",
    }, ...__VLS_functionalComponentArgsRest(__VLS_76));
    const { default: __VLS_80 } = __VLS_78.slots;
    const __VLS_81 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_82 = __VLS_asFunctionalComponent(__VLS_81, new __VLS_81({
        modelValue: (__VLS_ctx.form.path),
    }));
    const __VLS_83 = __VLS_82({
        modelValue: (__VLS_ctx.form.path),
    }, ...__VLS_functionalComponentArgsRest(__VLS_82));
    // @ts-ignore
    [form, form,];
    // @ts-ignore
    [];
    var __VLS_78;
    if (__VLS_ctx.form.type !== 0) {
        const __VLS_87 = {}.ElFormItem;
        /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
        // @ts-ignore
        ElFormItem;
        // @ts-ignore
        const __VLS_88 = __VLS_asFunctionalComponent(__VLS_87, new __VLS_87({
            label: "组件路径",
            prop: "component",
        }));
        const __VLS_89 = __VLS_88({
            label: "组件路径",
            prop: "component",
        }, ...__VLS_functionalComponentArgsRest(__VLS_88));
        const { default: __VLS_92 } = __VLS_90.slots;
        const __VLS_93 = {}.ElInput;
        /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
        // @ts-ignore
        ElInput;
        // @ts-ignore
        const __VLS_94 = __VLS_asFunctionalComponent(__VLS_93, new __VLS_93({
            modelValue: (__VLS_ctx.form.component),
        }));
        const __VLS_95 = __VLS_94({
            modelValue: (__VLS_ctx.form.component),
        }, ...__VLS_functionalComponentArgsRest(__VLS_94));
        // @ts-ignore
        [form, form,];
        // @ts-ignore
        [];
        var __VLS_90;
    }
    const __VLS_99 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
        label: "图标",
    }));
    const __VLS_101 = __VLS_100({
        label: "图标",
    }, ...__VLS_functionalComponentArgsRest(__VLS_100));
    const { default: __VLS_104 } = __VLS_102.slots;
    const __VLS_105 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_106 = __VLS_asFunctionalComponent(__VLS_105, new __VLS_105({
        modelValue: (__VLS_ctx.form.icon),
        placeholder: "示例: setting",
    }));
    const __VLS_107 = __VLS_106({
        modelValue: (__VLS_ctx.form.icon),
        placeholder: "示例: setting",
    }, ...__VLS_functionalComponentArgsRest(__VLS_106));
    // @ts-ignore
    [form,];
    // @ts-ignore
    [];
    var __VLS_102;
}
const __VLS_111 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
    label: "排序",
    prop: "sort",
}));
const __VLS_113 = __VLS_112({
    label: "排序",
    prop: "sort",
}, ...__VLS_functionalComponentArgsRest(__VLS_112));
const { default: __VLS_116 } = __VLS_114.slots;
const __VLS_117 = {}.ElInputNumber;
/** @type {[typeof ___VLS_components.ElInputNumber, typeof ___VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
ElInputNumber;
// @ts-ignore
const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
    modelValue: (__VLS_ctx.form.sort),
    min: (0),
}));
const __VLS_119 = __VLS_118({
    modelValue: (__VLS_ctx.form.sort),
    min: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_118));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_114;
const __VLS_123 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_124 = __VLS_asFunctionalComponent(__VLS_123, new __VLS_123({
    label: "状态",
}));
const __VLS_125 = __VLS_124({
    label: "状态",
}, ...__VLS_functionalComponentArgsRest(__VLS_124));
const { default: __VLS_128 } = __VLS_126.slots;
const __VLS_129 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_130 = __VLS_asFunctionalComponent(__VLS_129, new __VLS_129({
    modelValue: (__VLS_ctx.form.status),
}));
const __VLS_131 = __VLS_130({
    modelValue: (__VLS_ctx.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_130));
const { default: __VLS_134 } = __VLS_132.slots;
const __VLS_135 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
    value: (1),
}));
const __VLS_137 = __VLS_136({
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_136));
const { default: __VLS_140 } = __VLS_138.slots;
// @ts-ignore
[form,];
var __VLS_138;
const __VLS_141 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_142 = __VLS_asFunctionalComponent(__VLS_141, new __VLS_141({
    value: (0),
}));
const __VLS_143 = __VLS_142({
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_142));
const { default: __VLS_146 } = __VLS_144.slots;
// @ts-ignore
[];
var __VLS_144;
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
