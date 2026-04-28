import { reactive, ref } from 'vue';
import { deleteDictData, deleteDictType, listDictData, listDictType, saveDictData, saveDictType, } from '@/api/sys/dict';
// 数据
const dictTypeList = ref([]);
const dictDataList = ref([]);
const currentType = ref(null);
// Dialog 状态
const typeDialog = ref({
    visible: false,
    form: {},
});
const dataDialog = ref({
    visible: false,
    form: {},
});
/* 加载字典类型 */
const loadTypes = async () => {
    const res = await listDictType();
    dictTypeList.value = res;
};
/* 切换类型，加载字典数据 */
const onTypeSelect = async (row) => {
    if (row === null) {
        currentType.value = null;
        dictDataList.value = [];
    }
    else {
        currentType.value = row;
        dictDataList.value = await listDictData(row.dictType);
    }
};
/* 类型：新增/编辑 */
const openTypeDialog = (row) => {
    typeDialog.value.visible = true;
    typeDialog.value.form = row ? { ...row } : { name: '', code: '', remark: '' };
};
/* 保存类型 */
const saveType = async () => {
    await saveDictType(typeDialog.value.form);
    typeDialog.value.visible = false;
    loadTypes();
};
/* 删除类型 */
const deleteType = async (id) => {
    await deleteDictType(id);
    loadTypes();
    onTypeSelect(null);
};
/* 数据：新增/编辑 */
const openDataDialog = (row) => {
    dataDialog.value.visible = true;
    dataDialog.value.form = row
        ? { ...row }
        : { typeCode: currentType.value.code, label: '', value: '', sort: 0, status: 1 };
};
/* 保存数据 */
const saveData = async () => {
    dataDialog.value.form.dictType = currentType.value.dictType;
    await saveDictData(dataDialog.value.form);
    dataDialog.value.visible = false;
    onTypeSelect(currentType.value);
};
/* 删除 */
const deleteData = async (id) => {
    await deleteDictData(id);
    onTypeSelect(currentType.value);
};
//rules
const rules = reactive({
    dictName: [
        { required: true, message: '请输入名称', trigger: 'blur' }
    ],
    dictType: [
        { required: true, message: '请输入编码', trigger: 'blur' }
    ]
});
//itemRules
const itemRules = reactive({
    label: [
        { required: true, message: '请输入名称', trigger: 'blur' }
    ],
    value: [
        { required: true, message: '请输入值', trigger: 'blur' }
    ],
});
/* 初始化加载 */
loadTypes();
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "dictionary-page" },
});
/** @type {__VLS_StyleScopedClasses['dictionary-page']} */ ;
const __VLS_0 = {}.ElRow;
/** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
// @ts-ignore
ElRow;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    gutter: (20),
}));
const __VLS_2 = __VLS_1({
    gutter: (20),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    span: (6),
}));
const __VLS_8 = __VLS_7({
    span: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
const { default: __VLS_17 } = __VLS_15.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "header" },
});
/** @type {__VLS_StyleScopedClasses['header']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
const __VLS_18 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
    ...{ 'onClick': {} },
    type: "primary",
    size: "small",
}));
const __VLS_20 = __VLS_19({
    ...{ 'onClick': {} },
    type: "primary",
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
let __VLS_23;
const __VLS_24 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.openTypeDialog();
            // @ts-ignore
            [openTypeDialog,];
        } });
const { default: __VLS_25 } = __VLS_21.slots;
// @ts-ignore
[];
var __VLS_21;
var __VLS_22;
const __VLS_26 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    ...{ 'onCurrentChange': {} },
    data: (__VLS_ctx.dictTypeList),
    height: "calc(100vh - 155px)",
    highlightCurrentRow: true,
}));
const __VLS_28 = __VLS_27({
    ...{ 'onCurrentChange': {} },
    data: (__VLS_ctx.dictTypeList),
    height: "calc(100vh - 155px)",
    highlightCurrentRow: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
let __VLS_31;
const __VLS_32 = ({ currentChange: {} },
    { onCurrentChange: (__VLS_ctx.onTypeSelect) });
const { default: __VLS_33 } = __VLS_29.slots;
const __VLS_34 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    prop: "dictName",
    label: "名称",
}));
const __VLS_36 = __VLS_35({
    prop: "dictName",
    label: "名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
// @ts-ignore
[dictTypeList, onTypeSelect,];
const __VLS_40 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    prop: "dictType",
    label: "编码",
    width: "120",
}));
const __VLS_42 = __VLS_41({
    prop: "dictType",
    label: "编码",
    width: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
// @ts-ignore
[];
const __VLS_46 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    label: "操作",
    width: "120",
}));
const __VLS_48 = __VLS_47({
    label: "操作",
    width: "120",
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
const { default: __VLS_51 } = __VLS_49.slots;
{
    const { default: __VLS_52 } = __VLS_49.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_52);
    const __VLS_53 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_54 = __VLS_asFunctionalComponent(__VLS_53, new __VLS_53({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
    }));
    const __VLS_55 = __VLS_54({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_54));
    let __VLS_58;
    const __VLS_59 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.openTypeDialog(scope.row);
                // @ts-ignore
                [openTypeDialog,];
            } });
    const { default: __VLS_60 } = __VLS_56.slots;
    // @ts-ignore
    [];
    var __VLS_56;
    var __VLS_57;
    const __VLS_61 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({
        ...{ 'onClick': {} },
        link: true,
        type: "danger",
    }));
    const __VLS_63 = __VLS_62({
        ...{ 'onClick': {} },
        link: true,
        type: "danger",
    }, ...__VLS_functionalComponentArgsRest(__VLS_62));
    let __VLS_66;
    const __VLS_67 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.deleteType(scope.row.id);
                // @ts-ignore
                [deleteType,];
            } });
    const { default: __VLS_68 } = __VLS_64.slots;
    // @ts-ignore
    [];
    var __VLS_64;
    var __VLS_65;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_49;
// @ts-ignore
[];
var __VLS_29;
var __VLS_30;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
const __VLS_69 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    span: (18),
}));
const __VLS_71 = __VLS_70({
    span: (18),
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
const { default: __VLS_74 } = __VLS_72.slots;
const __VLS_75 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_76 = __VLS_asFunctionalComponent(__VLS_75, new __VLS_75({}));
const __VLS_77 = __VLS_76({}, ...__VLS_functionalComponentArgsRest(__VLS_76));
const { default: __VLS_80 } = __VLS_78.slots;
{
    const { header: __VLS_81 } = __VLS_78.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "header" },
    });
    /** @type {__VLS_StyleScopedClasses['header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (__VLS_ctx.currentType?.dictName || '未选择字典类型');
    const __VLS_82 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_83 = __VLS_asFunctionalComponent(__VLS_82, new __VLS_82({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        disabled: (!__VLS_ctx.currentType),
    }));
    const __VLS_84 = __VLS_83({
        ...{ 'onClick': {} },
        type: "primary",
        size: "small",
        disabled: (!__VLS_ctx.currentType),
    }, ...__VLS_functionalComponentArgsRest(__VLS_83));
    let __VLS_87;
    const __VLS_88 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.openDataDialog();
                // @ts-ignore
                [currentType, currentType, openDataDialog,];
            } });
    const { default: __VLS_89 } = __VLS_85.slots;
    // @ts-ignore
    [];
    var __VLS_85;
    var __VLS_86;
    // @ts-ignore
    [];
}
const __VLS_90 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
    data: (__VLS_ctx.dictDataList),
    height: "calc(100vh - 190px)",
}));
const __VLS_92 = __VLS_91({
    data: (__VLS_ctx.dictDataList),
    height: "calc(100vh - 190px)",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const { default: __VLS_95 } = __VLS_93.slots;
const __VLS_96 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    prop: "label",
    label: "名称",
    width: "200",
}));
const __VLS_98 = __VLS_97({
    prop: "label",
    label: "名称",
    width: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
// @ts-ignore
[dictDataList,];
const __VLS_102 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    prop: "value",
    label: "值",
    width: "160",
}));
const __VLS_104 = __VLS_103({
    prop: "value",
    label: "值",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
// @ts-ignore
[];
const __VLS_108 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    prop: "sort",
    label: "排序",
    width: "80",
}));
const __VLS_110 = __VLS_109({
    prop: "sort",
    label: "排序",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
// @ts-ignore
[];
const __VLS_114 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_115 = __VLS_asFunctionalComponent(__VLS_114, new __VLS_114({
    prop: "status",
    label: "状态",
    width: "100",
}));
const __VLS_116 = __VLS_115({
    prop: "status",
    label: "状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_115));
const { default: __VLS_119 } = __VLS_117.slots;
{
    const { default: __VLS_120 } = __VLS_117.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_120);
    if (scope.row.status === 1) {
        const __VLS_121 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_122 = __VLS_asFunctionalComponent(__VLS_121, new __VLS_121({
            type: "success",
        }));
        const __VLS_123 = __VLS_122({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_122));
        const { default: __VLS_126 } = __VLS_124.slots;
        // @ts-ignore
        [];
        var __VLS_124;
    }
    else {
        const __VLS_127 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_128 = __VLS_asFunctionalComponent(__VLS_127, new __VLS_127({
            type: "danger",
        }));
        const __VLS_129 = __VLS_128({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_128));
        const { default: __VLS_132 } = __VLS_130.slots;
        // @ts-ignore
        [];
        var __VLS_130;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_117;
const __VLS_133 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_134 = __VLS_asFunctionalComponent(__VLS_133, new __VLS_133({
    label: "操作",
    width: "160",
}));
const __VLS_135 = __VLS_134({
    label: "操作",
    width: "160",
}, ...__VLS_functionalComponentArgsRest(__VLS_134));
const { default: __VLS_138 } = __VLS_136.slots;
{
    const { default: __VLS_139 } = __VLS_136.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_139);
    const __VLS_140 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_141 = __VLS_asFunctionalComponent(__VLS_140, new __VLS_140({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
    }));
    const __VLS_142 = __VLS_141({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_141));
    let __VLS_145;
    const __VLS_146 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.openDataDialog(scope.row);
                // @ts-ignore
                [openDataDialog,];
            } });
    const { default: __VLS_147 } = __VLS_143.slots;
    // @ts-ignore
    [];
    var __VLS_143;
    var __VLS_144;
    const __VLS_148 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_149 = __VLS_asFunctionalComponent(__VLS_148, new __VLS_148({
        ...{ 'onClick': {} },
        link: true,
        type: "danger",
    }));
    const __VLS_150 = __VLS_149({
        ...{ 'onClick': {} },
        link: true,
        type: "danger",
    }, ...__VLS_functionalComponentArgsRest(__VLS_149));
    let __VLS_153;
    const __VLS_154 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.deleteData(scope.row.id);
                // @ts-ignore
                [deleteData,];
            } });
    const { default: __VLS_155 } = __VLS_151.slots;
    // @ts-ignore
    [];
    var __VLS_151;
    var __VLS_152;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_136;
// @ts-ignore
[];
var __VLS_93;
// @ts-ignore
[];
var __VLS_78;
// @ts-ignore
[];
var __VLS_72;
// @ts-ignore
[];
var __VLS_3;
const __VLS_156 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
    modelValue: (__VLS_ctx.typeDialog.visible),
    title: "字典类型",
    width: "480px",
}));
const __VLS_158 = __VLS_157({
    modelValue: (__VLS_ctx.typeDialog.visible),
    title: "字典类型",
    width: "480px",
}, ...__VLS_functionalComponentArgsRest(__VLS_157));
const { default: __VLS_161 } = __VLS_159.slots;
const __VLS_162 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
    model: (__VLS_ctx.typeDialog.form),
    labelWidth: "80px",
    rules: (__VLS_ctx.rules),
}));
const __VLS_164 = __VLS_163({
    model: (__VLS_ctx.typeDialog.form),
    labelWidth: "80px",
    rules: (__VLS_ctx.rules),
}, ...__VLS_functionalComponentArgsRest(__VLS_163));
const { default: __VLS_167 } = __VLS_165.slots;
const __VLS_168 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_169 = __VLS_asFunctionalComponent(__VLS_168, new __VLS_168({
    label: "名称",
    prop: "dictName",
}));
const __VLS_170 = __VLS_169({
    label: "名称",
    prop: "dictName",
}, ...__VLS_functionalComponentArgsRest(__VLS_169));
const { default: __VLS_173 } = __VLS_171.slots;
const __VLS_174 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_175 = __VLS_asFunctionalComponent(__VLS_174, new __VLS_174({
    modelValue: (__VLS_ctx.typeDialog.form.dictName),
}));
const __VLS_176 = __VLS_175({
    modelValue: (__VLS_ctx.typeDialog.form.dictName),
}, ...__VLS_functionalComponentArgsRest(__VLS_175));
// @ts-ignore
[typeDialog, typeDialog, typeDialog, rules,];
// @ts-ignore
[];
var __VLS_171;
const __VLS_180 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_181 = __VLS_asFunctionalComponent(__VLS_180, new __VLS_180({
    label: "编码",
    prop: "dictType",
}));
const __VLS_182 = __VLS_181({
    label: "编码",
    prop: "dictType",
}, ...__VLS_functionalComponentArgsRest(__VLS_181));
const { default: __VLS_185 } = __VLS_183.slots;
const __VLS_186 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_187 = __VLS_asFunctionalComponent(__VLS_186, new __VLS_186({
    modelValue: (__VLS_ctx.typeDialog.form.dictType),
}));
const __VLS_188 = __VLS_187({
    modelValue: (__VLS_ctx.typeDialog.form.dictType),
}, ...__VLS_functionalComponentArgsRest(__VLS_187));
// @ts-ignore
[typeDialog,];
// @ts-ignore
[];
var __VLS_183;
const __VLS_192 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_193 = __VLS_asFunctionalComponent(__VLS_192, new __VLS_192({
    label: "备注",
    prop: "remark",
}));
const __VLS_194 = __VLS_193({
    label: "备注",
    prop: "remark",
}, ...__VLS_functionalComponentArgsRest(__VLS_193));
const { default: __VLS_197 } = __VLS_195.slots;
const __VLS_198 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_199 = __VLS_asFunctionalComponent(__VLS_198, new __VLS_198({
    modelValue: (__VLS_ctx.typeDialog.form.remark),
    type: "textarea",
}));
const __VLS_200 = __VLS_199({
    modelValue: (__VLS_ctx.typeDialog.form.remark),
    type: "textarea",
}, ...__VLS_functionalComponentArgsRest(__VLS_199));
// @ts-ignore
[typeDialog,];
// @ts-ignore
[];
var __VLS_195;
// @ts-ignore
[];
var __VLS_165;
{
    const { footer: __VLS_204 } = __VLS_159.slots;
    const __VLS_205 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_206 = __VLS_asFunctionalComponent(__VLS_205, new __VLS_205({
        ...{ 'onClick': {} },
    }));
    const __VLS_207 = __VLS_206({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_206));
    let __VLS_210;
    const __VLS_211 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.typeDialog.visible = false;
                // @ts-ignore
                [typeDialog,];
            } });
    const { default: __VLS_212 } = __VLS_208.slots;
    // @ts-ignore
    [];
    var __VLS_208;
    var __VLS_209;
    const __VLS_213 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_214 = __VLS_asFunctionalComponent(__VLS_213, new __VLS_213({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_215 = __VLS_214({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_214));
    let __VLS_218;
    const __VLS_219 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.saveType();
                // @ts-ignore
                [saveType,];
            } });
    const { default: __VLS_220 } = __VLS_216.slots;
    // @ts-ignore
    [];
    var __VLS_216;
    var __VLS_217;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_159;
const __VLS_221 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_222 = __VLS_asFunctionalComponent(__VLS_221, new __VLS_221({
    modelValue: (__VLS_ctx.dataDialog.visible),
    title: "字典数据",
    width: "480px",
}));
const __VLS_223 = __VLS_222({
    modelValue: (__VLS_ctx.dataDialog.visible),
    title: "字典数据",
    width: "480px",
}, ...__VLS_functionalComponentArgsRest(__VLS_222));
const { default: __VLS_226 } = __VLS_224.slots;
const __VLS_227 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_228 = __VLS_asFunctionalComponent(__VLS_227, new __VLS_227({
    model: (__VLS_ctx.dataDialog.form),
    labelWidth: "80px",
    rules: (__VLS_ctx.itemRules),
}));
const __VLS_229 = __VLS_228({
    model: (__VLS_ctx.dataDialog.form),
    labelWidth: "80px",
    rules: (__VLS_ctx.itemRules),
}, ...__VLS_functionalComponentArgsRest(__VLS_228));
const { default: __VLS_232 } = __VLS_230.slots;
const __VLS_233 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_234 = __VLS_asFunctionalComponent(__VLS_233, new __VLS_233({
    label: "名称",
    prop: "label",
}));
const __VLS_235 = __VLS_234({
    label: "名称",
    prop: "label",
}, ...__VLS_functionalComponentArgsRest(__VLS_234));
const { default: __VLS_238 } = __VLS_236.slots;
const __VLS_239 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_240 = __VLS_asFunctionalComponent(__VLS_239, new __VLS_239({
    modelValue: (__VLS_ctx.dataDialog.form.label),
}));
const __VLS_241 = __VLS_240({
    modelValue: (__VLS_ctx.dataDialog.form.label),
}, ...__VLS_functionalComponentArgsRest(__VLS_240));
// @ts-ignore
[dataDialog, dataDialog, dataDialog, itemRules,];
// @ts-ignore
[];
var __VLS_236;
const __VLS_245 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_246 = __VLS_asFunctionalComponent(__VLS_245, new __VLS_245({
    label: "值",
    prop: "value",
}));
const __VLS_247 = __VLS_246({
    label: "值",
    prop: "value",
}, ...__VLS_functionalComponentArgsRest(__VLS_246));
const { default: __VLS_250 } = __VLS_248.slots;
const __VLS_251 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_252 = __VLS_asFunctionalComponent(__VLS_251, new __VLS_251({
    modelValue: (__VLS_ctx.dataDialog.form.value),
}));
const __VLS_253 = __VLS_252({
    modelValue: (__VLS_ctx.dataDialog.form.value),
}, ...__VLS_functionalComponentArgsRest(__VLS_252));
// @ts-ignore
[dataDialog,];
// @ts-ignore
[];
var __VLS_248;
const __VLS_257 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_258 = __VLS_asFunctionalComponent(__VLS_257, new __VLS_257({
    label: "排序",
    prop: "sort",
}));
const __VLS_259 = __VLS_258({
    label: "排序",
    prop: "sort",
}, ...__VLS_functionalComponentArgsRest(__VLS_258));
const { default: __VLS_262 } = __VLS_260.slots;
const __VLS_263 = {}.ElInputNumber;
/** @type {[typeof ___VLS_components.ElInputNumber, typeof ___VLS_components.elInputNumber, ]} */ ;
// @ts-ignore
ElInputNumber;
// @ts-ignore
const __VLS_264 = __VLS_asFunctionalComponent(__VLS_263, new __VLS_263({
    modelValue: (__VLS_ctx.dataDialog.form.sort),
    min: (0),
}));
const __VLS_265 = __VLS_264({
    modelValue: (__VLS_ctx.dataDialog.form.sort),
    min: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_264));
// @ts-ignore
[dataDialog,];
// @ts-ignore
[];
var __VLS_260;
const __VLS_269 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_270 = __VLS_asFunctionalComponent(__VLS_269, new __VLS_269({
    label: "状态",
    prop: "status",
}));
const __VLS_271 = __VLS_270({
    label: "状态",
    prop: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_270));
const { default: __VLS_274 } = __VLS_272.slots;
const __VLS_275 = {}.ElSwitch;
/** @type {[typeof ___VLS_components.ElSwitch, typeof ___VLS_components.elSwitch, ]} */ ;
// @ts-ignore
ElSwitch;
// @ts-ignore
const __VLS_276 = __VLS_asFunctionalComponent(__VLS_275, new __VLS_275({
    modelValue: (__VLS_ctx.dataDialog.form.status),
    activeValue: (1),
    inactiveValue: (0),
}));
const __VLS_277 = __VLS_276({
    modelValue: (__VLS_ctx.dataDialog.form.status),
    activeValue: (1),
    inactiveValue: (0),
}, ...__VLS_functionalComponentArgsRest(__VLS_276));
// @ts-ignore
[dataDialog,];
// @ts-ignore
[];
var __VLS_272;
// @ts-ignore
[];
var __VLS_230;
{
    const { footer: __VLS_281 } = __VLS_224.slots;
    const __VLS_282 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_283 = __VLS_asFunctionalComponent(__VLS_282, new __VLS_282({
        ...{ 'onClick': {} },
    }));
    const __VLS_284 = __VLS_283({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_283));
    let __VLS_287;
    const __VLS_288 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.dataDialog.visible = false;
                // @ts-ignore
                [dataDialog,];
            } });
    const { default: __VLS_289 } = __VLS_285.slots;
    // @ts-ignore
    [];
    var __VLS_285;
    var __VLS_286;
    const __VLS_290 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_291 = __VLS_asFunctionalComponent(__VLS_290, new __VLS_290({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_292 = __VLS_291({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_291));
    let __VLS_295;
    const __VLS_296 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.saveData();
                // @ts-ignore
                [saveData,];
            } });
    const { default: __VLS_297 } = __VLS_293.slots;
    // @ts-ignore
    [];
    var __VLS_293;
    var __VLS_294;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_224;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
