import { ref, reactive } from "vue";
import { addDept, updateDept, getDeptTree } from "@/api/sys/dept";
import { ElTreeSelect } from 'element-plus';
// 添加这一行来声明自定义事件
const emit = defineEmits(['success']); // 👈 添加这行
const visible = ref(false);
const isEdit = ref(false);
const deptTree = ref([]);
const formRef = ref();
const form = reactive({
    id: undefined,
    parentId: 0,
    name: "",
    sort: 0,
    status: 1
});
const rules = {
    name: [{ required: true, message: "请输入名称", trigger: "blur" }],
    parentId: [{ required: true, message: "请选择上级机构", trigger: "change" }]
};
async function open(row) {
    visible.value = true;
    // deptTree.value = tree;
    const treeData = await getDeptTree();
    deptTree.value = [{ id: 0, name: "顶级机构", children: treeData }];
    if (row) {
        isEdit.value = true;
        Object.assign(form, row);
    }
    else {
        isEdit.value = false;
        Object.assign(form, {
            id: undefined,
            parentId: 0,
            name: "",
            sort: 0,
            status: 1
        });
    }
}
async function submitForm() {
    await formRef.value.validate();
    if (isEdit.value) {
        await updateDept(form);
    }
    else {
        await addDept(form);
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
    title: (__VLS_ctx.isEdit ? '编辑机构' : '新增机构'),
    modelValue: (__VLS_ctx.visible),
    width: "500px",
}));
const __VLS_2 = __VLS_1({
    title: (__VLS_ctx.isEdit ? '编辑机构' : '新增机构'),
    modelValue: (__VLS_ctx.visible),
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
    labelWidth: "100px",
}));
const __VLS_9 = __VLS_8({
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    ref: "formRef",
    labelWidth: "100px",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
var __VLS_12 = {};
const { default: __VLS_14 } = __VLS_10.slots;
const __VLS_15 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    label: "上级机构",
    prop: "parentId",
}));
const __VLS_17 = __VLS_16({
    label: "上级机构",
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
    data: (__VLS_ctx.deptTree),
    checkStrictly: true,
    placeholder: "请选择上级机构",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}));
const __VLS_23 = __VLS_22({
    modelValue: (__VLS_ctx.form.parentId),
    data: (__VLS_ctx.deptTree),
    checkStrictly: true,
    placeholder: "请选择上级机构",
    props: ({ label: 'name', children: 'children', value: 'id' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
// @ts-ignore
[isEdit, visible, form, form, rules, deptTree,];
// @ts-ignore
[];
var __VLS_18;
const __VLS_27 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_28 = __VLS_asFunctionalComponent(__VLS_27, new __VLS_27({
    label: "机构名称",
    prop: "name",
}));
const __VLS_29 = __VLS_28({
    label: "机构名称",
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
    label: "排序",
    prop: "sort",
}));
const __VLS_41 = __VLS_40({
    label: "排序",
    prop: "sort",
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
const { default: __VLS_44 } = __VLS_42.slots;
const __VLS_45 = {}.ElInputNumber;
/** @type {[typeof ___VLS_components.ElInputNumber, typeof ___VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
ElInputNumber;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
    modelValue: (__VLS_ctx.form.sort),
    min: (0),
}));
const __VLS_47 = __VLS_46({
    modelValue: (__VLS_ctx.form.sort),
    min: (0),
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
    label: "状态",
}));
const __VLS_53 = __VLS_52({
    label: "状态",
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
const { default: __VLS_56 } = __VLS_54.slots;
const __VLS_57 = {}.ElRadioGroup;
/** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
// @ts-ignore
ElRadioGroup;
// @ts-ignore
const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
    modelValue: (__VLS_ctx.form.status),
}));
const __VLS_59 = __VLS_58({
    modelValue: (__VLS_ctx.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
const { default: __VLS_62 } = __VLS_60.slots;
const __VLS_63 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_64 = __VLS_asFunctionalComponent(__VLS_63, new __VLS_63({
    value: (1),
}));
const __VLS_65 = __VLS_64({
    value: (1),
}, ...__VLS_functionalComponentArgsRest(__VLS_64));
const { default: __VLS_68 } = __VLS_66.slots;
// @ts-ignore
[form,];
var __VLS_66;
const __VLS_69 = {}.ElRadio;
/** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
// @ts-ignore
ElRadio;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    value: (0),
}));
const __VLS_71 = __VLS_70({
    value: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
const { default: __VLS_74 } = __VLS_72.slots;
// @ts-ignore
[];
var __VLS_72;
// @ts-ignore
[];
var __VLS_60;
// @ts-ignore
[];
var __VLS_54;
// @ts-ignore
[];
var __VLS_10;
{
    const { footer: __VLS_75 } = __VLS_3.slots;
    const __VLS_76 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
        ...{ 'onClick': {} },
    }));
    const __VLS_78 = __VLS_77({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_77));
    let __VLS_81;
    const __VLS_82 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.visible = false;
                // @ts-ignore
                [visible,];
            } });
    const { default: __VLS_83 } = __VLS_79.slots;
    // @ts-ignore
    [];
    var __VLS_79;
    var __VLS_80;
    const __VLS_84 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_86 = __VLS_85({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_85));
    let __VLS_89;
    const __VLS_90 = ({ click: {} },
        { onClick: (__VLS_ctx.submitForm) });
    const { default: __VLS_91 } = __VLS_87.slots;
    // @ts-ignore
    [submitForm,];
    var __VLS_87;
    var __VLS_88;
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
