import { listDefinition, deleteDefinition, active, importDef, unPublishList, publish, add, edit, getInfo, copy } from '@/api/workflow/definition';
import { categoryTree } from '@/api/workflow/category';
const { proxy } = getCurrentInstance();
const queryFormRef = ref();
const categoryTreeRef = ref();
const loading = ref(true);
const ids = ref([]);
const flowCodeList = ref([]);
const single = ref(true);
const multiple = ref(true);
const showSearch = ref(true);
const total = ref(0);
const uploadDialogLoading = ref(false);
const processDefinitionList = ref([]);
const categoryOptions = ref([]);
const categoryName = ref('');
const autoPass = ref(false);
/** 部署文件分类选择 */
const selectCategory = ref();
const defFormRef = ref();
const activeName = ref('0');
const uploadDialog = reactive({
    visible: false,
    title: '部署流程文件'
});
const processDefinitionDialog = reactive({
    visible: false,
    title: '历史版本'
});
const modelDialog = reactive({
    visible: false,
    title: ''
});
// 查询参数
const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    flowName: undefined,
    flowCode: undefined,
    category: undefined
});
const rules = {
    category: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }],
    flowName: [{ required: true, message: '流程定义名称不能为空', trigger: 'blur' }],
    formCustom: [{ required: true, message: '请选择是否动态表单', trigger: 'change' }],
    modelValue: [{ required: true, message: '设计器模式不能为空', trigger: 'change' }],
    flowCode: [{ required: true, message: '流程定义编码不能为空', trigger: 'blur' }]
};
const initFormData = {
    id: '',
    flowName: '',
    flowCode: '',
    category: '',
    ext: '',
    formPath: '',
    formCustom: '',
    modelValue: ''
};
//流程定义参数
const form = ref({
    id: '',
    flowName: '',
    flowCode: '',
    category: '',
    ext: '',
    formPath: '',
    formCustom: '',
    modelValue: ''
});
onMounted(() => {
    getPageList();
    getTreeselect();
});
/** 节点单击事件 */
const handleNodeClick = (data) => {
    queryParams.value.category = data.id;
    if (data.id === '0') {
        queryParams.value.category = '';
    }
    handleQuery();
};
/** 通过条件过滤节点  */
const filterNode = (value, data) => {
    if (!value)
        return true;
    return data.categoryName.indexOf(value) !== -1;
};
/** 根据名称筛选部门树 */
watchEffect(() => {
    categoryTreeRef.value.filter(categoryName.value);
}, {
    flush: 'post' // watchEffect会在DOM挂载或者更新之前就会触发，此属性控制在DOM元素更新后运行
});
/** 查询流程分类下拉树结构 */
const getTreeselect = async () => {
    const res = await categoryTree();
    categoryOptions.value = res.data;
};
const handleClick = (tab, event) => {
    // v-model处理有延迟 需要手动处理
    activeName.value = tab.index;
    handleQuery();
};
/** 搜索按钮操作 */
const handleQuery = () => {
    queryParams.value.pageNum = 1;
    if (activeName.value === '0') {
        getList();
    }
    else {
        getUnPublishList();
    }
};
/** 重置按钮操作 */
const resetQuery = () => {
    queryFormRef.value?.resetFields();
    queryParams.value.category = '';
    queryParams.value.pageNum = 1;
    queryParams.value.pageSize = 10;
    handleQuery();
};
// 多选框选中数据
const handleSelectionChange = (selection) => {
    ids.value = selection.map((item) => item.id);
    flowCodeList.value = selection.map((item) => item.flowCode);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
};
//分页
const getPageList = async () => {
    const query = proxy.$route.query;
    if (query.activeName) {
        activeName.value = query.activeName;
        proxy.$route.query.activeName = '';
    }
    if (activeName.value === '0') {
        getList();
    }
    else {
        getUnPublishList();
    }
};
//分页
const getList = async () => {
    loading.value = true;
    const resp = await listDefinition(queryParams.value);
    processDefinitionList.value = resp.rows;
    total.value = resp.total;
    loading.value = false;
};
//查询未发布的流程定义列表
const getUnPublishList = async () => {
    loading.value = true;
    const resp = await unPublishList(queryParams.value);
    processDefinitionList.value = resp.rows;
    total.value = resp.total;
    loading.value = false;
};
/** 删除按钮操作 */
const handleDelete = async (row) => {
    const id = row?.id || ids.value;
    const defList = processDefinitionList.value.filter((x) => id.indexOf(x.id) != -1).map((x) => x.flowCode);
    await proxy?.$modal.confirm('是否确认删除流程定义编码为【' + defList + '】的数据项？');
    loading.value = true;
    await deleteDefinition(id).finally(() => (loading.value = false));
    await handleQuery();
    proxy?.$modal.msgSuccess('删除成功');
};
/** 发布流程定义 */
const handlePublish = async (row) => {
    await proxy?.$modal.confirm('是否确认发布流程定义编码为【' + row.flowCode + '】版本为【' + row.version + '】的数据项？，发布后会将已发布流程定义改为失效！');
    loading.value = true;
    await publish(row.id).finally(() => (loading.value = false));
    processDefinitionDialog.visible = false;
    activeName.value = '0';
    await handleQuery();
    proxy?.$modal.msgSuccess('发布成功');
};
/** 挂起/激活 */
const handleProcessDefState = async (row, status) => {
    let msg;
    if (status === 0) {
        msg = `暂停后，此流程下的所有任务都不允许往后流转，您确定挂起【${row.flowName || row.flowCode}】吗？`;
    }
    else {
        msg = `启动后，此流程下的所有任务都允许往后流转，您确定激活【${row.flowName || row.flowCode}】吗？`;
    }
    try {
        loading.value = true;
        await proxy?.$modal.confirm(msg);
        await active(row.id, !!status);
        await handleQuery();
        proxy?.$modal.msgSuccess('操作成功');
    }
    catch (error) {
        row.activityStatus = status === 0 ? 1 : 0;
        console.error(error);
    }
    finally {
        loading.value = false;
    }
};
//上传文件前的钩子
const handlerBeforeUpload = () => {
    if (selectCategory.value === 'ALL') {
        proxy?.$modal.msgError('顶级节点不可作为分类！');
        return false;
    }
    if (!selectCategory.value) {
        proxy?.$modal.msgError('请选择左侧要上传的分类！');
        return false;
    }
};
//部署文件
const handlerImportDefinition = (data) => {
    const formData = new FormData();
    uploadDialogLoading.value = true;
    formData.append('file', data.file);
    formData.append('category', selectCategory.value);
    importDef(formData)
        .then(() => {
        uploadDialog.visible = false;
        proxy?.$modal.msgSuccess('部署成功');
        activeName.value = '1';
        handleQuery();
    })
        .finally(() => {
        uploadDialogLoading.value = false;
    });
    return;
};
/**
 * 设计流程
 * @param row
 */
const design = async (row) => {
    proxy.$router.push({
        path: `/workflow/design/index`,
        query: {
            definitionId: row.id,
            disabled: false,
            activeName: activeName.value
        }
    });
};
/**
 * 查看流程
 * @param row
 */
const designView = async (row) => {
    proxy.$router.push({
        path: `/workflow/design/index`,
        query: {
            definitionId: row.id,
            disabled: true,
            activeName: activeName.value
        }
    });
};
/** 表单重置 */
const reset = () => {
    form.value = { ...initFormData };
    defFormRef.value?.resetFields();
};
/**
 * 新增
 */
const handleAdd = async () => {
    reset();
    if (queryParams.value.category != '') {
        form.value.category = queryParams.value.category;
    }
    form.value.modelValue = 'CLASSICS';
    form.value.formCustom = 'N';
    modelDialog.visible = true;
    modelDialog.title = '新增流程';
};
/** 修改按钮操作 */
const handleUpdate = async (row) => {
    reset();
    const id = row?.id || ids.value[0];
    const res = await getInfo(id);
    Object.assign(form.value, res.data);
    autoPass.value = false;
    if (form.value.ext != null && form.value.ext != '') {
        const extJson = JSON.parse(form.value.ext);
        if (extJson.autoPass != null && extJson.autoPass != '') {
            autoPass.value = extJson.autoPass;
        }
    }
    modelDialog.visible = true;
    modelDialog.title = '修改流程';
};
const handleSubmit = async () => {
    defFormRef.value.validate(async (valid) => {
        if (valid) {
            loading.value = true;
            const ext = {};
            ext.autoPass = autoPass.value;
            form.value.ext = JSON.stringify(ext);
            if (form.value.id) {
                await edit(form.value).finally(() => (loading.value = false));
            }
            else {
                await add(form.value).finally(() => (loading.value = false));
                activeName.value = '1';
            }
            proxy?.$modal.msgSuccess('操作成功');
            modelDialog.visible = false;
            handleQuery();
        }
    });
};
//复制
const handleCopyDef = async (row) => {
    ElMessageBox.confirm(`是否确认复制【${row.flowCode}】版本为【${row.version}】的流程定义！`, '提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        loading.value = true;
        copy(row.id)
            .then((resp) => {
            if (resp.code === 200) {
                proxy?.$modal.msgSuccess('操作成功');
                activeName.value = '1';
                handleQuery();
            }
        })
            .finally(() => (loading.value = false));
    });
};
/** 导出按钮操作 */
const handleExportDef = () => {
    proxy?.download(`/workflow/definition/exportDef/${ids.value[0]}`, {}, `${flowCodeList.value[0]}.json`);
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "p-2" },
});
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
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
    lg: (4),
    xs: (24),
    ...{ style: {} },
}));
const __VLS_8 = __VLS_7({
    lg: (4),
    xs: (24),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    shadow: "hover",
}));
const __VLS_14 = __VLS_13({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
const { default: __VLS_17 } = __VLS_15.slots;
const __VLS_18 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
    modelValue: (__VLS_ctx.categoryName),
    placeholder: "请输入流程分类名",
    prefixIcon: "Search",
    clearable: true,
}));
const __VLS_20 = __VLS_19({
    modelValue: (__VLS_ctx.categoryName),
    placeholder: "请输入流程分类名",
    prefixIcon: "Search",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
// @ts-ignore
[categoryName,];
const __VLS_24 = {}.ElTree;
/** @type {[typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, ]} */ ;
// @ts-ignore
ElTree;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    ...{ 'onNodeClick': {} },
    ref: "categoryTreeRef",
    ...{ class: "mt-2" },
    nodeKey: "id",
    data: (__VLS_ctx.categoryOptions),
    props: { label: 'label', children: 'children' },
    expandOnClickNode: (false),
    filterNodeMethod: (__VLS_ctx.filterNode),
    highlightCurrent: true,
    defaultExpandAll: true,
}));
const __VLS_26 = __VLS_25({
    ...{ 'onNodeClick': {} },
    ref: "categoryTreeRef",
    ...{ class: "mt-2" },
    nodeKey: "id",
    data: (__VLS_ctx.categoryOptions),
    props: { label: 'label', children: 'children' },
    expandOnClickNode: (false),
    filterNodeMethod: (__VLS_ctx.filterNode),
    highlightCurrent: true,
    defaultExpandAll: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
let __VLS_29;
const __VLS_30 = ({ nodeClick: {} },
    { onNodeClick: (__VLS_ctx.handleNodeClick) });
var __VLS_31 = {};
/** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
// @ts-ignore
[categoryOptions, filterNode, handleNodeClick,];
var __VLS_27;
var __VLS_28;
// @ts-ignore
[];
var __VLS_15;
// @ts-ignore
[];
var __VLS_9;
const __VLS_34 = {}.ElCol;
/** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
// @ts-ignore
ElCol;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    lg: (20),
    xs: (24),
}));
const __VLS_36 = __VLS_35({
    lg: (20),
    xs: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
const { default: __VLS_39 } = __VLS_37.slots;
const __VLS_40 = {}.transition;
/** @type {[typeof ___VLS_components.Transition, typeof ___VLS_components.transition, typeof ___VLS_components.Transition, typeof ___VLS_components.transition, ]} */ ;
// @ts-ignore
Transition;
// @ts-ignore
const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
    enterActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.enter),
    leaveActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.leave),
}));
const __VLS_42 = __VLS_41({
    enterActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.enter),
    leaveActiveClass: (__VLS_ctx.proxy?.animate.searchAnimate.leave),
}, ...__VLS_functionalComponentArgsRest(__VLS_41));
const { default: __VLS_45 } = __VLS_43.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mb-[10px]" },
});
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
/** @type {__VLS_StyleScopedClasses['mb-[10px]']} */ ;
const __VLS_46 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    shadow: "hover",
}));
const __VLS_48 = __VLS_47({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
const { default: __VLS_51 } = __VLS_49.slots;
const __VLS_52 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
    labelWidth: "120px",
}));
const __VLS_54 = __VLS_53({
    ref: "queryFormRef",
    model: (__VLS_ctx.queryParams),
    inline: (true),
    labelWidth: "120px",
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showSearch) }, null, null);
var __VLS_57 = {};
const { default: __VLS_59 } = __VLS_55.slots;
const __VLS_60 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    label: "流程定义名称",
    prop: "flowName",
}));
const __VLS_62 = __VLS_61({
    label: "流程定义名称",
    prop: "flowName",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
const __VLS_66 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
    clearable: true,
}));
const __VLS_68 = __VLS_67({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowName),
    placeholder: "请输入流程定义名称",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
let __VLS_71;
const __VLS_72 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[proxy, proxy, showSearch, showSearch, queryParams, queryParams, handleQuery,];
var __VLS_69;
var __VLS_70;
// @ts-ignore
[];
var __VLS_63;
const __VLS_74 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    label: "流程定义编码",
    prop: "flowCode",
}));
const __VLS_76 = __VLS_75({
    label: "流程定义编码",
    prop: "flowCode",
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
const { default: __VLS_79 } = __VLS_77.slots;
const __VLS_80 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
    clearable: true,
}));
const __VLS_82 = __VLS_81({
    ...{ 'onKeyup': {} },
    modelValue: (__VLS_ctx.queryParams.flowCode),
    placeholder: "请输入流程定义编码",
    clearable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
let __VLS_85;
const __VLS_86 = ({ keyup: {} },
    { onKeyup: (__VLS_ctx.handleQuery) });
// @ts-ignore
[queryParams, handleQuery,];
var __VLS_83;
var __VLS_84;
// @ts-ignore
[];
var __VLS_77;
const __VLS_88 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({}));
const __VLS_90 = __VLS_89({}, ...__VLS_functionalComponentArgsRest(__VLS_89));
const { default: __VLS_93 } = __VLS_91.slots;
const __VLS_94 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}));
const __VLS_96 = __VLS_95({
    ...{ 'onClick': {} },
    type: "primary",
    icon: "Search",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
let __VLS_99;
const __VLS_100 = ({ click: {} },
    { onClick: (__VLS_ctx.handleQuery) });
const { default: __VLS_101 } = __VLS_97.slots;
// @ts-ignore
[handleQuery,];
var __VLS_97;
var __VLS_98;
const __VLS_102 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({
    ...{ 'onClick': {} },
    icon: "Refresh",
}));
const __VLS_104 = __VLS_103({
    ...{ 'onClick': {} },
    icon: "Refresh",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
let __VLS_107;
const __VLS_108 = ({ click: {} },
    { onClick: (__VLS_ctx.resetQuery) });
const { default: __VLS_109 } = __VLS_105.slots;
// @ts-ignore
[resetQuery,];
var __VLS_105;
var __VLS_106;
// @ts-ignore
[];
var __VLS_91;
// @ts-ignore
[];
var __VLS_55;
// @ts-ignore
[];
var __VLS_49;
// @ts-ignore
[];
var __VLS_43;
const __VLS_110 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
    shadow: "hover",
}));
const __VLS_112 = __VLS_111({
    shadow: "hover",
}, ...__VLS_functionalComponentArgsRest(__VLS_111));
const { default: __VLS_115 } = __VLS_113.slots;
{
    const { header: __VLS_116 } = __VLS_113.slots;
    const __VLS_117 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_119 = __VLS_118({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_118));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_122 } = __VLS_120.slots;
    const __VLS_123 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_124 = __VLS_asFunctionalComponent(__VLS_123, new __VLS_123({
        span: (1.5),
    }));
    const __VLS_125 = __VLS_124({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_124));
    const { default: __VLS_128 } = __VLS_126.slots;
    const __VLS_129 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_130 = __VLS_asFunctionalComponent(__VLS_129, new __VLS_129({
        ...{ 'onClick': {} },
        type: "primary",
        icon: "Plus",
    }));
    const __VLS_131 = __VLS_130({
        ...{ 'onClick': {} },
        type: "primary",
        icon: "Plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_130));
    let __VLS_134;
    const __VLS_135 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleAdd();
                // @ts-ignore
                [handleAdd,];
            } });
    const { default: __VLS_136 } = __VLS_132.slots;
    // @ts-ignore
    [];
    var __VLS_132;
    var __VLS_133;
    // @ts-ignore
    [];
    var __VLS_126;
    const __VLS_137 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_138 = __VLS_asFunctionalComponent(__VLS_137, new __VLS_137({
        span: (1.5),
    }));
    const __VLS_139 = __VLS_138({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_138));
    const { default: __VLS_142 } = __VLS_140.slots;
    const __VLS_143 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_144 = __VLS_asFunctionalComponent(__VLS_143, new __VLS_143({
        ...{ 'onClick': {} },
        type: "success",
        icon: "Edit",
        disabled: (__VLS_ctx.single),
    }));
    const __VLS_145 = __VLS_144({
        ...{ 'onClick': {} },
        type: "success",
        icon: "Edit",
        disabled: (__VLS_ctx.single),
    }, ...__VLS_functionalComponentArgsRest(__VLS_144));
    let __VLS_148;
    const __VLS_149 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleUpdate();
                // @ts-ignore
                [single, handleUpdate,];
            } });
    const { default: __VLS_150 } = __VLS_146.slots;
    // @ts-ignore
    [];
    var __VLS_146;
    var __VLS_147;
    // @ts-ignore
    [];
    var __VLS_140;
    const __VLS_151 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_152 = __VLS_asFunctionalComponent(__VLS_151, new __VLS_151({
        span: (1.5),
    }));
    const __VLS_153 = __VLS_152({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_152));
    const { default: __VLS_156 } = __VLS_154.slots;
    const __VLS_157 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_158 = __VLS_asFunctionalComponent(__VLS_157, new __VLS_157({
        ...{ 'onClick': {} },
        type: "danger",
        icon: "Delete",
        disabled: (__VLS_ctx.multiple),
    }));
    const __VLS_159 = __VLS_158({
        ...{ 'onClick': {} },
        type: "danger",
        icon: "Delete",
        disabled: (__VLS_ctx.multiple),
    }, ...__VLS_functionalComponentArgsRest(__VLS_158));
    let __VLS_162;
    const __VLS_163 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete();
                // @ts-ignore
                [multiple, handleDelete,];
            } });
    const { default: __VLS_164 } = __VLS_160.slots;
    // @ts-ignore
    [];
    var __VLS_160;
    var __VLS_161;
    // @ts-ignore
    [];
    var __VLS_154;
    const __VLS_165 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_166 = __VLS_asFunctionalComponent(__VLS_165, new __VLS_165({
        span: (1.5),
    }));
    const __VLS_167 = __VLS_166({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_166));
    const { default: __VLS_170 } = __VLS_168.slots;
    const __VLS_171 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_172 = __VLS_asFunctionalComponent(__VLS_171, new __VLS_171({
        ...{ 'onClick': {} },
        type: "primary",
        icon: "UploadFilled",
    }));
    const __VLS_173 = __VLS_172({
        ...{ 'onClick': {} },
        type: "primary",
        icon: "UploadFilled",
    }, ...__VLS_functionalComponentArgsRest(__VLS_172));
    let __VLS_176;
    const __VLS_177 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.uploadDialog.visible = true;
                // @ts-ignore
                [uploadDialog,];
            } });
    const { default: __VLS_178 } = __VLS_174.slots;
    // @ts-ignore
    [];
    var __VLS_174;
    var __VLS_175;
    // @ts-ignore
    [];
    var __VLS_168;
    const __VLS_179 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_180 = __VLS_asFunctionalComponent(__VLS_179, new __VLS_179({
        span: (1.5),
    }));
    const __VLS_181 = __VLS_180({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_180));
    const { default: __VLS_184 } = __VLS_182.slots;
    const __VLS_185 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_186 = __VLS_asFunctionalComponent(__VLS_185, new __VLS_185({
        ...{ 'onClick': {} },
        type: "warning",
        icon: "Download",
        disabled: (__VLS_ctx.single),
    }));
    const __VLS_187 = __VLS_186({
        ...{ 'onClick': {} },
        type: "warning",
        icon: "Download",
        disabled: (__VLS_ctx.single),
    }, ...__VLS_functionalComponentArgsRest(__VLS_186));
    let __VLS_190;
    const __VLS_191 = ({ click: {} },
        { onClick: (__VLS_ctx.handleExportDef) });
    const { default: __VLS_192 } = __VLS_188.slots;
    // @ts-ignore
    [single, handleExportDef,];
    var __VLS_188;
    var __VLS_189;
    // @ts-ignore
    [];
    var __VLS_182;
    const __VLS_193 = {}.RightToolbar;
    /** @type {[typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, typeof ___VLS_components.RightToolbar, typeof ___VLS_components.rightToolbar, ]} */ ;
    // @ts-ignore
    RightToolbar;
    // @ts-ignore
    const __VLS_194 = __VLS_asFunctionalComponent(__VLS_193, new __VLS_193({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }));
    const __VLS_195 = __VLS_194({
        ...{ 'onQueryTable': {} },
        showSearch: (__VLS_ctx.showSearch),
    }, ...__VLS_functionalComponentArgsRest(__VLS_194));
    let __VLS_198;
    const __VLS_199 = ({ queryTable: {} },
        { onQueryTable: (__VLS_ctx.handleQuery) });
    // @ts-ignore
    [showSearch, handleQuery,];
    var __VLS_196;
    var __VLS_197;
    // @ts-ignore
    [];
    var __VLS_120;
    // @ts-ignore
    [];
}
const __VLS_201 = {}.ElTabs;
/** @type {[typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, ]} */ ;
// @ts-ignore
ElTabs;
// @ts-ignore
const __VLS_202 = __VLS_asFunctionalComponent(__VLS_201, new __VLS_201({
    ...{ 'onTabClick': {} },
    modelValue: (__VLS_ctx.activeName),
    ...{ class: "demo-tabs" },
}));
const __VLS_203 = __VLS_202({
    ...{ 'onTabClick': {} },
    modelValue: (__VLS_ctx.activeName),
    ...{ class: "demo-tabs" },
}, ...__VLS_functionalComponentArgsRest(__VLS_202));
let __VLS_206;
const __VLS_207 = ({ tabClick: {} },
    { onTabClick: (__VLS_ctx.handleClick) });
/** @type {__VLS_StyleScopedClasses['demo-tabs']} */ ;
const { default: __VLS_208 } = __VLS_204.slots;
const __VLS_209 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_210 = __VLS_asFunctionalComponent(__VLS_209, new __VLS_209({
    label: "已发布",
    name: "0",
}));
const __VLS_211 = __VLS_210({
    label: "已发布",
    name: "0",
}, ...__VLS_functionalComponentArgsRest(__VLS_210));
// @ts-ignore
[activeName, handleClick,];
const __VLS_215 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_216 = __VLS_asFunctionalComponent(__VLS_215, new __VLS_215({
    label: "未发布",
    name: "1",
}));
const __VLS_217 = __VLS_216({
    label: "未发布",
    name: "1",
}, ...__VLS_functionalComponentArgsRest(__VLS_216));
// @ts-ignore
[];
const __VLS_221 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_222 = __VLS_asFunctionalComponent(__VLS_221, new __VLS_221({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.processDefinitionList),
}));
const __VLS_223 = __VLS_222({
    ...{ 'onSelectionChange': {} },
    border: true,
    data: (__VLS_ctx.processDefinitionList),
}, ...__VLS_functionalComponentArgsRest(__VLS_222));
let __VLS_226;
const __VLS_227 = ({ selectionChange: {} },
    { onSelectionChange: (__VLS_ctx.handleSelectionChange) });
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_228 } = __VLS_224.slots;
const __VLS_229 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_230 = __VLS_asFunctionalComponent(__VLS_229, new __VLS_229({
    type: "selection",
    width: "55",
    align: "center",
}));
const __VLS_231 = __VLS_230({
    type: "selection",
    width: "55",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_230));
// @ts-ignore
[processDefinitionList, handleSelectionChange, vLoading, loading,];
if (false) {
    const __VLS_235 = {}.ElTableColumn;
    /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
    // @ts-ignore
    ElTableColumn;
    // @ts-ignore
    const __VLS_236 = __VLS_asFunctionalComponent(__VLS_235, new __VLS_235({
        align: "center",
        prop: "id",
        label: "主键",
    }));
    const __VLS_237 = __VLS_236({
        align: "center",
        prop: "id",
        label: "主键",
    }, ...__VLS_functionalComponentArgsRest(__VLS_236));
    // @ts-ignore
    [];
}
const __VLS_241 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_242 = __VLS_asFunctionalComponent(__VLS_241, new __VLS_241({
    align: "center",
    prop: "flowName",
    label: "流程定义名称",
    showOverflowTooltip: (true),
}));
const __VLS_243 = __VLS_242({
    align: "center",
    prop: "flowName",
    label: "流程定义名称",
    showOverflowTooltip: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_242));
// @ts-ignore
[];
const __VLS_247 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_248 = __VLS_asFunctionalComponent(__VLS_247, new __VLS_247({
    align: "center",
    prop: "flowCode",
    label: "标识KEY",
    showOverflowTooltip: (true),
}));
const __VLS_249 = __VLS_248({
    align: "center",
    prop: "flowCode",
    label: "标识KEY",
    showOverflowTooltip: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_248));
// @ts-ignore
[];
const __VLS_253 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_254 = __VLS_asFunctionalComponent(__VLS_253, new __VLS_253({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
    showOverflowTooltip: (true),
}));
const __VLS_255 = __VLS_254({
    align: "center",
    prop: "categoryName",
    label: "流程分类",
    showOverflowTooltip: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_254));
// @ts-ignore
[];
const __VLS_259 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_260 = __VLS_asFunctionalComponent(__VLS_259, new __VLS_259({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "80",
}));
const __VLS_261 = __VLS_260({
    align: "center",
    prop: "version",
    label: "版本号",
    width: "80",
}, ...__VLS_functionalComponentArgsRest(__VLS_260));
const { default: __VLS_264 } = __VLS_262.slots;
{
    const { default: __VLS_265 } = __VLS_262.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_265);
    (scope.row.version);
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_262;
const __VLS_266 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_267 = __VLS_asFunctionalComponent(__VLS_266, new __VLS_266({
    align: "center",
    prop: "activityStatus",
    label: "激活状态",
    width: "130",
}));
const __VLS_268 = __VLS_267({
    align: "center",
    prop: "activityStatus",
    label: "激活状态",
    width: "130",
}, ...__VLS_functionalComponentArgsRest(__VLS_267));
const { default: __VLS_271 } = __VLS_269.slots;
{
    const { default: __VLS_272 } = __VLS_269.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_272);
    const __VLS_273 = {}.ElSwitch;
    /** @type {[typeof ___VLS_components.ElSwitch, typeof ___VLS_components.elSwitch, ]} */ ;
    // @ts-ignore
    ElSwitch;
    // @ts-ignore
    const __VLS_274 = __VLS_asFunctionalComponent(__VLS_273, new __VLS_273({
        ...{ 'onChange': {} },
        modelValue: (scope.row.activityStatus),
        activeValue: (1),
        inactiveValue: (0),
    }));
    const __VLS_275 = __VLS_274({
        ...{ 'onChange': {} },
        modelValue: (scope.row.activityStatus),
        activeValue: (1),
        inactiveValue: (0),
    }, ...__VLS_functionalComponentArgsRest(__VLS_274));
    let __VLS_278;
    const __VLS_279 = ({ change: {} },
        { onChange: ((status) => __VLS_ctx.handleProcessDefState(scope.row, status)) });
    // @ts-ignore
    [handleProcessDefState,];
    var __VLS_276;
    var __VLS_277;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_269;
const __VLS_281 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_282 = __VLS_asFunctionalComponent(__VLS_281, new __VLS_281({
    align: "center",
    prop: "isPublish",
    label: "发布状态",
    width: "100",
}));
const __VLS_283 = __VLS_282({
    align: "center",
    prop: "isPublish",
    label: "发布状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_282));
const { default: __VLS_286 } = __VLS_284.slots;
{
    const { default: __VLS_287 } = __VLS_284.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_287);
    if (scope.row.isPublish == 0) {
        const __VLS_288 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_289 = __VLS_asFunctionalComponent(__VLS_288, new __VLS_288({
            type: "danger",
        }));
        const __VLS_290 = __VLS_289({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_289));
        const { default: __VLS_293 } = __VLS_291.slots;
        // @ts-ignore
        [];
        var __VLS_291;
    }
    else if (scope.row.isPublish == 1) {
        const __VLS_294 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_295 = __VLS_asFunctionalComponent(__VLS_294, new __VLS_294({
            type: "success",
        }));
        const __VLS_296 = __VLS_295({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_295));
        const { default: __VLS_299 } = __VLS_297.slots;
        // @ts-ignore
        [];
        var __VLS_297;
    }
    else {
        const __VLS_300 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_301 = __VLS_asFunctionalComponent(__VLS_300, new __VLS_300({
            type: "danger",
        }));
        const __VLS_302 = __VLS_301({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_301));
        const { default: __VLS_305 } = __VLS_303.slots;
        // @ts-ignore
        [];
        var __VLS_303;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_284;
const __VLS_306 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_307 = __VLS_asFunctionalComponent(__VLS_306, new __VLS_306({
    fixed: "right",
    label: "操作",
    align: "center",
    width: "170",
    className: "small-padding fixed-width",
}));
const __VLS_308 = __VLS_307({
    fixed: "right",
    label: "操作",
    align: "center",
    width: "170",
    className: "small-padding fixed-width",
}, ...__VLS_functionalComponentArgsRest(__VLS_307));
const { default: __VLS_311 } = __VLS_309.slots;
{
    const { default: __VLS_312 } = __VLS_309.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_312);
    const __VLS_313 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_314 = __VLS_asFunctionalComponent(__VLS_313, new __VLS_313({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_315 = __VLS_314({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_314));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_318 } = __VLS_316.slots;
    const __VLS_319 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_320 = __VLS_asFunctionalComponent(__VLS_319, new __VLS_319({
        span: (1.5),
    }));
    const __VLS_321 = __VLS_320({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_320));
    const { default: __VLS_324 } = __VLS_322.slots;
    const __VLS_325 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_326 = __VLS_asFunctionalComponent(__VLS_325, new __VLS_325({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        size: "small",
        icon: "Delete",
    }));
    const __VLS_327 = __VLS_326({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        size: "small",
        icon: "Delete",
    }, ...__VLS_functionalComponentArgsRest(__VLS_326));
    let __VLS_330;
    const __VLS_331 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleDelete(scope.row);
                // @ts-ignore
                [handleDelete,];
            } });
    const { default: __VLS_332 } = __VLS_328.slots;
    // @ts-ignore
    [];
    var __VLS_328;
    var __VLS_329;
    // @ts-ignore
    [];
    var __VLS_322;
    const __VLS_333 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_334 = __VLS_asFunctionalComponent(__VLS_333, new __VLS_333({
        span: (1.5),
    }));
    const __VLS_335 = __VLS_334({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_334));
    const { default: __VLS_338 } = __VLS_336.slots;
    const __VLS_339 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_340 = __VLS_asFunctionalComponent(__VLS_339, new __VLS_339({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        size: "small",
        icon: "CopyDocument",
    }));
    const __VLS_341 = __VLS_340({
        ...{ 'onClick': {} },
        link: true,
        type: "primary",
        size: "small",
        icon: "CopyDocument",
    }, ...__VLS_functionalComponentArgsRest(__VLS_340));
    let __VLS_344;
    const __VLS_345 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.handleCopyDef(scope.row);
                // @ts-ignore
                [handleCopyDef,];
            } });
    const { default: __VLS_346 } = __VLS_342.slots;
    // @ts-ignore
    [];
    var __VLS_342;
    var __VLS_343;
    // @ts-ignore
    [];
    var __VLS_336;
    // @ts-ignore
    [];
    var __VLS_316;
    const __VLS_347 = {}.ElRow;
    /** @type {[typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, typeof ___VLS_components.ElRow, typeof ___VLS_components.elRow, ]} */ ;
    // @ts-ignore
    ElRow;
    // @ts-ignore
    const __VLS_348 = __VLS_asFunctionalComponent(__VLS_347, new __VLS_347({
        gutter: (10),
        ...{ class: "mb8" },
    }));
    const __VLS_349 = __VLS_348({
        gutter: (10),
        ...{ class: "mb8" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_348));
    /** @type {__VLS_StyleScopedClasses['mb8']} */ ;
    const { default: __VLS_352 } = __VLS_350.slots;
    const __VLS_353 = {}.ElCol;
    /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
    // @ts-ignore
    ElCol;
    // @ts-ignore
    const __VLS_354 = __VLS_asFunctionalComponent(__VLS_353, new __VLS_353({
        span: (1.5),
    }));
    const __VLS_355 = __VLS_354({
        span: (1.5),
    }, ...__VLS_functionalComponentArgsRest(__VLS_354));
    const { default: __VLS_358 } = __VLS_356.slots;
    if (scope.row.isPublish === 0) {
        const __VLS_359 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_360 = __VLS_asFunctionalComponent(__VLS_359, new __VLS_359({
            ...{ 'onClick': {} },
            link: true,
            type: "primary",
            icon: "Pointer",
            size: "small",
        }));
        const __VLS_361 = __VLS_360({
            ...{ 'onClick': {} },
            link: true,
            type: "primary",
            icon: "Pointer",
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_360));
        let __VLS_364;
        const __VLS_365 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.isPublish === 0))
                        return;
                    __VLS_ctx.design(scope.row);
                    // @ts-ignore
                    [design,];
                } });
        const { default: __VLS_366 } = __VLS_362.slots;
        // @ts-ignore
        [];
        var __VLS_362;
        var __VLS_363;
    }
    else {
        const __VLS_367 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_368 = __VLS_asFunctionalComponent(__VLS_367, new __VLS_367({
            ...{ 'onClick': {} },
            link: true,
            type: "primary",
            icon: "View",
            size: "small",
        }));
        const __VLS_369 = __VLS_368({
            ...{ 'onClick': {} },
            link: true,
            type: "primary",
            icon: "View",
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_368));
        let __VLS_372;
        const __VLS_373 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!!(scope.row.isPublish === 0))
                        return;
                    __VLS_ctx.designView(scope.row);
                    // @ts-ignore
                    [designView,];
                } });
        const { default: __VLS_374 } = __VLS_370.slots;
        // @ts-ignore
        [];
        var __VLS_370;
        var __VLS_371;
    }
    // @ts-ignore
    [];
    var __VLS_356;
    if (scope.row.isPublish !== 1) {
        const __VLS_375 = {}.ElCol;
        /** @type {[typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, typeof ___VLS_components.ElCol, typeof ___VLS_components.elCol, ]} */ ;
        // @ts-ignore
        ElCol;
        // @ts-ignore
        const __VLS_376 = __VLS_asFunctionalComponent(__VLS_375, new __VLS_375({
            span: (1.5),
        }));
        const __VLS_377 = __VLS_376({
            span: (1.5),
        }, ...__VLS_functionalComponentArgsRest(__VLS_376));
        const { default: __VLS_380 } = __VLS_378.slots;
        const __VLS_381 = {}.ElButton;
        /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
        // @ts-ignore
        ElButton;
        // @ts-ignore
        const __VLS_382 = __VLS_asFunctionalComponent(__VLS_381, new __VLS_381({
            ...{ 'onClick': {} },
            link: true,
            type: "primary",
            size: "small",
            icon: "CircleCheck",
        }));
        const __VLS_383 = __VLS_382({
            ...{ 'onClick': {} },
            link: true,
            type: "primary",
            size: "small",
            icon: "CircleCheck",
        }, ...__VLS_functionalComponentArgsRest(__VLS_382));
        let __VLS_386;
        const __VLS_387 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(scope.row.isPublish !== 1))
                        return;
                    __VLS_ctx.handlePublish(scope.row);
                    // @ts-ignore
                    [handlePublish,];
                } });
        const { default: __VLS_388 } = __VLS_384.slots;
        // @ts-ignore
        [];
        var __VLS_384;
        var __VLS_385;
        // @ts-ignore
        [];
        var __VLS_378;
    }
    // @ts-ignore
    [];
    var __VLS_350;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_309;
// @ts-ignore
[];
var __VLS_224;
var __VLS_225;
const __VLS_389 = {}.pagination;
/** @type {[typeof ___VLS_components.Pagination, typeof ___VLS_components.pagination, ]} */ ;
// @ts-ignore
Pagination;
// @ts-ignore
const __VLS_390 = __VLS_asFunctionalComponent(__VLS_389, new __VLS_389({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}));
const __VLS_391 = __VLS_390({
    ...{ 'onPagination': {} },
    page: (__VLS_ctx.queryParams.pageNum),
    limit: (__VLS_ctx.queryParams.pageSize),
    total: (__VLS_ctx.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_390));
let __VLS_394;
const __VLS_395 = ({ pagination: {} },
    { onPagination: (__VLS_ctx.getPageList) });
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.total > 0) }, null, null);
// @ts-ignore
[queryParams, queryParams, total, total, getPageList,];
var __VLS_392;
var __VLS_393;
// @ts-ignore
[];
var __VLS_204;
var __VLS_205;
// @ts-ignore
[];
var __VLS_113;
// @ts-ignore
[];
var __VLS_37;
// @ts-ignore
[];
var __VLS_3;
if (__VLS_ctx.uploadDialog.visible) {
    const __VLS_397 = {}.ElDialog;
    /** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
    // @ts-ignore
    ElDialog;
    // @ts-ignore
    const __VLS_398 = __VLS_asFunctionalComponent(__VLS_397, new __VLS_397({
        modelValue: (__VLS_ctx.uploadDialog.visible),
        title: (__VLS_ctx.uploadDialog.title),
        width: "30%",
    }));
    const __VLS_399 = __VLS_398({
        modelValue: (__VLS_ctx.uploadDialog.visible),
        title: (__VLS_ctx.uploadDialog.title),
        width: "30%",
    }, ...__VLS_functionalComponentArgsRest(__VLS_398));
    const { default: __VLS_402 } = __VLS_400.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.uploadDialogLoading) }, null, null);
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "mb5" },
    });
    /** @type {__VLS_StyleScopedClasses['mb5']} */ ;
    const __VLS_403 = {}.ElText;
    /** @type {[typeof ___VLS_components.ElText, typeof ___VLS_components.elText, typeof ___VLS_components.ElText, typeof ___VLS_components.elText, ]} */ ;
    // @ts-ignore
    ElText;
    // @ts-ignore
    const __VLS_404 = __VLS_asFunctionalComponent(__VLS_403, new __VLS_403({
        ...{ class: "mx-1" },
        size: "large",
    }));
    const __VLS_405 = __VLS_404({
        ...{ class: "mx-1" },
        size: "large",
    }, ...__VLS_functionalComponentArgsRest(__VLS_404));
    /** @type {__VLS_StyleScopedClasses['mx-1']} */ ;
    const { default: __VLS_408 } = __VLS_406.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text-danger" },
    });
    /** @type {__VLS_StyleScopedClasses['text-danger']} */ ;
    // @ts-ignore
    [uploadDialog, uploadDialog, uploadDialog, vLoading, uploadDialogLoading,];
    var __VLS_406;
    const __VLS_409 = {}.ElTreeSelect;
    /** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
    // @ts-ignore
    ElTreeSelect;
    // @ts-ignore
    const __VLS_410 = __VLS_asFunctionalComponent(__VLS_409, new __VLS_409({
        modelValue: (__VLS_ctx.selectCategory),
        data: (__VLS_ctx.categoryOptions),
        props: { value: 'id', label: 'label', children: 'children' },
        filterable: true,
        valueKey: "id",
        renderAfterExpand: (false),
        checkStrictly: true,
        ...{ style: {} },
    }));
    const __VLS_411 = __VLS_410({
        modelValue: (__VLS_ctx.selectCategory),
        data: (__VLS_ctx.categoryOptions),
        props: { value: 'id', label: 'label', children: 'children' },
        filterable: true,
        valueKey: "id",
        renderAfterExpand: (false),
        checkStrictly: true,
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_410));
    // @ts-ignore
    [categoryOptions, selectCategory,];
    const __VLS_415 = {}.ElUpload;
    /** @type {[typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, ]} */ ;
    // @ts-ignore
    ElUpload;
    // @ts-ignore
    const __VLS_416 = __VLS_asFunctionalComponent(__VLS_415, new __VLS_415({
        ...{ class: "upload-demo" },
        drag: true,
        multiple: true,
        accept: "application/json,application/text",
        beforeUpload: (__VLS_ctx.handlerBeforeUpload),
        httpRequest: (__VLS_ctx.handlerImportDefinition),
    }));
    const __VLS_417 = __VLS_416({
        ...{ class: "upload-demo" },
        drag: true,
        multiple: true,
        accept: "application/json,application/text",
        beforeUpload: (__VLS_ctx.handlerBeforeUpload),
        httpRequest: (__VLS_ctx.handlerImportDefinition),
    }, ...__VLS_functionalComponentArgsRest(__VLS_416));
    /** @type {__VLS_StyleScopedClasses['upload-demo']} */ ;
    const { default: __VLS_420 } = __VLS_418.slots;
    const __VLS_421 = {}.ElIcon;
    /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
    // @ts-ignore
    ElIcon;
    // @ts-ignore
    const __VLS_422 = __VLS_asFunctionalComponent(__VLS_421, new __VLS_421({
        ...{ class: "UploadFilled" },
    }));
    const __VLS_423 = __VLS_422({
        ...{ class: "UploadFilled" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_422));
    /** @type {__VLS_StyleScopedClasses['UploadFilled']} */ ;
    const { default: __VLS_426 } = __VLS_424.slots;
    const __VLS_427 = {}.UploadFilled;
    /** @type {[typeof ___VLS_components.UploadFilled, typeof ___VLS_components.uploadFilled, ]} */ ;
    // @ts-ignore
    UploadFilled;
    // @ts-ignore
    const __VLS_428 = __VLS_asFunctionalComponent(__VLS_427, new __VLS_427({}));
    const __VLS_429 = __VLS_428({}, ...__VLS_functionalComponentArgsRest(__VLS_428));
    // @ts-ignore
    [handlerBeforeUpload, handlerImportDefinition,];
    // @ts-ignore
    [];
    var __VLS_424;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "el-upload__text" },
    });
    /** @type {__VLS_StyleScopedClasses['el-upload__text']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.em, __VLS_intrinsics.em)({});
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "el-upload__text" },
    });
    /** @type {__VLS_StyleScopedClasses['el-upload__text']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "el-upload__text" },
    });
    /** @type {__VLS_StyleScopedClasses['el-upload__text']} */ ;
    // @ts-ignore
    [];
    var __VLS_418;
    // @ts-ignore
    [];
    var __VLS_400;
}
const __VLS_433 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_434 = __VLS_asFunctionalComponent(__VLS_433, new __VLS_433({
    modelValue: (__VLS_ctx.modelDialog.visible),
    title: (__VLS_ctx.modelDialog.title),
    width: "650px",
    appendToBody: true,
    closeOnClickModal: (false),
}));
const __VLS_435 = __VLS_434({
    modelValue: (__VLS_ctx.modelDialog.visible),
    title: (__VLS_ctx.modelDialog.title),
    width: "650px",
    appendToBody: true,
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_434));
const { default: __VLS_438 } = __VLS_436.slots;
{
    const { footer: __VLS_439 } = __VLS_436.slots;
    const __VLS_440 = {}.ElForm;
    /** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
    // @ts-ignore
    ElForm;
    // @ts-ignore
    const __VLS_441 = __VLS_asFunctionalComponent(__VLS_440, new __VLS_440({
        ref: "defFormRef",
        model: (__VLS_ctx.form),
        rules: (__VLS_ctx.rules),
        labelWidth: "120px",
    }));
    const __VLS_442 = __VLS_441({
        ref: "defFormRef",
        model: (__VLS_ctx.form),
        rules: (__VLS_ctx.rules),
        labelWidth: "120px",
    }, ...__VLS_functionalComponentArgsRest(__VLS_441));
    var __VLS_445 = {};
    const { default: __VLS_447 } = __VLS_443.slots;
    const __VLS_448 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_449 = __VLS_asFunctionalComponent(__VLS_448, new __VLS_448({
        label: "流程类别",
        prop: "category",
    }));
    const __VLS_450 = __VLS_449({
        label: "流程类别",
        prop: "category",
    }, ...__VLS_functionalComponentArgsRest(__VLS_449));
    const { default: __VLS_453 } = __VLS_451.slots;
    const __VLS_454 = {}.ElTreeSelect;
    /** @type {[typeof ___VLS_components.ElTreeSelect, typeof ___VLS_components.elTreeSelect, ]} */ ;
    // @ts-ignore
    ElTreeSelect;
    // @ts-ignore
    const __VLS_455 = __VLS_asFunctionalComponent(__VLS_454, new __VLS_454({
        modelValue: (__VLS_ctx.form.category),
        data: (__VLS_ctx.categoryOptions),
        props: { value: 'id', label: 'label', children: 'children' },
        filterable: true,
        valueKey: "id",
        renderAfterExpand: (false),
        checkStrictly: true,
        ...{ style: {} },
    }));
    const __VLS_456 = __VLS_455({
        modelValue: (__VLS_ctx.form.category),
        data: (__VLS_ctx.categoryOptions),
        props: { value: 'id', label: 'label', children: 'children' },
        filterable: true,
        valueKey: "id",
        renderAfterExpand: (false),
        checkStrictly: true,
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_455));
    // @ts-ignore
    [categoryOptions, modelDialog, modelDialog, form, form, rules,];
    // @ts-ignore
    [];
    var __VLS_451;
    const __VLS_460 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_461 = __VLS_asFunctionalComponent(__VLS_460, new __VLS_460({
        label: "流程编码",
        prop: "flowCode",
    }));
    const __VLS_462 = __VLS_461({
        label: "流程编码",
        prop: "flowCode",
    }, ...__VLS_functionalComponentArgsRest(__VLS_461));
    const { default: __VLS_465 } = __VLS_463.slots;
    const __VLS_466 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_467 = __VLS_asFunctionalComponent(__VLS_466, new __VLS_466({
        modelValue: (__VLS_ctx.form.flowCode),
        placeholder: "请输入流程编码",
        maxlength: "40",
        showWordLimit: true,
    }));
    const __VLS_468 = __VLS_467({
        modelValue: (__VLS_ctx.form.flowCode),
        placeholder: "请输入流程编码",
        maxlength: "40",
        showWordLimit: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_467));
    // @ts-ignore
    [form,];
    // @ts-ignore
    [];
    var __VLS_463;
    const __VLS_472 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_473 = __VLS_asFunctionalComponent(__VLS_472, new __VLS_472({
        label: "流程名称",
        prop: "flowName",
    }));
    const __VLS_474 = __VLS_473({
        label: "流程名称",
        prop: "flowName",
    }, ...__VLS_functionalComponentArgsRest(__VLS_473));
    const { default: __VLS_477 } = __VLS_475.slots;
    const __VLS_478 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_479 = __VLS_asFunctionalComponent(__VLS_478, new __VLS_478({
        modelValue: (__VLS_ctx.form.flowName),
        placeholder: "请输入流程名称",
        maxlength: "100",
        showWordLimit: true,
    }));
    const __VLS_480 = __VLS_479({
        modelValue: (__VLS_ctx.form.flowName),
        placeholder: "请输入流程名称",
        maxlength: "100",
        showWordLimit: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_479));
    // @ts-ignore
    [form,];
    // @ts-ignore
    [];
    var __VLS_475;
    const __VLS_484 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_485 = __VLS_asFunctionalComponent(__VLS_484, new __VLS_484({
        label: "设计器模式",
        prop: "modelValue",
    }));
    const __VLS_486 = __VLS_485({
        label: "设计器模式",
        prop: "modelValue",
    }, ...__VLS_functionalComponentArgsRest(__VLS_485));
    const { default: __VLS_489 } = __VLS_487.slots;
    const __VLS_490 = {}.ElRadioGroup;
    /** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
    // @ts-ignore
    ElRadioGroup;
    // @ts-ignore
    const __VLS_491 = __VLS_asFunctionalComponent(__VLS_490, new __VLS_490({
        modelValue: (__VLS_ctx.form.modelValue),
        disabled: (!!__VLS_ctx.form.id),
    }));
    const __VLS_492 = __VLS_491({
        modelValue: (__VLS_ctx.form.modelValue),
        disabled: (!!__VLS_ctx.form.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_491));
    const { default: __VLS_495 } = __VLS_493.slots;
    const __VLS_496 = {}.ElRadio;
    /** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
    // @ts-ignore
    ElRadio;
    // @ts-ignore
    const __VLS_497 = __VLS_asFunctionalComponent(__VLS_496, new __VLS_496({
        value: "CLASSICS",
        size: "large",
        border: true,
    }));
    const __VLS_498 = __VLS_497({
        value: "CLASSICS",
        size: "large",
        border: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_497));
    const { default: __VLS_501 } = __VLS_499.slots;
    // @ts-ignore
    [form, form,];
    var __VLS_499;
    const __VLS_502 = {}.ElRadio;
    /** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
    // @ts-ignore
    ElRadio;
    // @ts-ignore
    const __VLS_503 = __VLS_asFunctionalComponent(__VLS_502, new __VLS_502({
        value: "MIMIC",
        size: "large",
        border: true,
    }));
    const __VLS_504 = __VLS_503({
        value: "MIMIC",
        size: "large",
        border: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_503));
    const { default: __VLS_507 } = __VLS_505.slots;
    // @ts-ignore
    [];
    var __VLS_505;
    // @ts-ignore
    [];
    var __VLS_493;
    // @ts-ignore
    [];
    var __VLS_487;
    const __VLS_508 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_509 = __VLS_asFunctionalComponent(__VLS_508, new __VLS_508({
        label: "流程配置",
    }));
    const __VLS_510 = __VLS_509({
        label: "流程配置",
    }, ...__VLS_functionalComponentArgsRest(__VLS_509));
    const { default: __VLS_513 } = __VLS_511.slots;
    const __VLS_514 = {}.ElCheckbox;
    /** @type {[typeof ___VLS_components.ElCheckbox, typeof ___VLS_components.elCheckbox, ]} */ ;
    // @ts-ignore
    ElCheckbox;
    // @ts-ignore
    const __VLS_515 = __VLS_asFunctionalComponent(__VLS_514, new __VLS_514({
        modelValue: (__VLS_ctx.autoPass),
        label: "下一节点执行人是当前任务处理人自动审批",
    }));
    const __VLS_516 = __VLS_515({
        modelValue: (__VLS_ctx.autoPass),
        label: "下一节点执行人是当前任务处理人自动审批",
    }, ...__VLS_functionalComponentArgsRest(__VLS_515));
    // @ts-ignore
    [autoPass,];
    // @ts-ignore
    [];
    var __VLS_511;
    const __VLS_520 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_521 = __VLS_asFunctionalComponent(__VLS_520, new __VLS_520({
        label: "是否动态表单",
        prop: "formCustom",
    }));
    const __VLS_522 = __VLS_521({
        label: "是否动态表单",
        prop: "formCustom",
    }, ...__VLS_functionalComponentArgsRest(__VLS_521));
    const { default: __VLS_525 } = __VLS_523.slots;
    const __VLS_526 = {}.ElRadioGroup;
    /** @type {[typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, typeof ___VLS_components.ElRadioGroup, typeof ___VLS_components.elRadioGroup, ]} */ ;
    // @ts-ignore
    ElRadioGroup;
    // @ts-ignore
    const __VLS_527 = __VLS_asFunctionalComponent(__VLS_526, new __VLS_526({
        modelValue: (__VLS_ctx.form.formCustom),
    }));
    const __VLS_528 = __VLS_527({
        modelValue: (__VLS_ctx.form.formCustom),
    }, ...__VLS_functionalComponentArgsRest(__VLS_527));
    const { default: __VLS_531 } = __VLS_529.slots;
    const __VLS_532 = {}.ElRadio;
    /** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
    // @ts-ignore
    ElRadio;
    // @ts-ignore
    const __VLS_533 = __VLS_asFunctionalComponent(__VLS_532, new __VLS_532({
        value: "Y",
        size: "large",
        border: true,
        disabled: true,
    }));
    const __VLS_534 = __VLS_533({
        value: "Y",
        size: "large",
        border: true,
        disabled: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_533));
    const { default: __VLS_537 } = __VLS_535.slots;
    // @ts-ignore
    [form,];
    var __VLS_535;
    const __VLS_538 = {}.ElRadio;
    /** @type {[typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, typeof ___VLS_components.ElRadio, typeof ___VLS_components.elRadio, ]} */ ;
    // @ts-ignore
    ElRadio;
    // @ts-ignore
    const __VLS_539 = __VLS_asFunctionalComponent(__VLS_538, new __VLS_538({
        value: "N",
        size: "large",
        border: true,
    }));
    const __VLS_540 = __VLS_539({
        value: "N",
        size: "large",
        border: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_539));
    const { default: __VLS_543 } = __VLS_541.slots;
    // @ts-ignore
    [];
    var __VLS_541;
    // @ts-ignore
    [];
    var __VLS_529;
    // @ts-ignore
    [];
    var __VLS_523;
    const __VLS_544 = {}.ElFormItem;
    /** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
    // @ts-ignore
    ElFormItem;
    // @ts-ignore
    const __VLS_545 = __VLS_asFunctionalComponent(__VLS_544, new __VLS_544({
        label: "表单路径",
        prop: "formPath",
    }));
    const __VLS_546 = __VLS_545({
        label: "表单路径",
        prop: "formPath",
    }, ...__VLS_functionalComponentArgsRest(__VLS_545));
    const { default: __VLS_549 } = __VLS_547.slots;
    const __VLS_550 = {}.ElInput;
    /** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
    // @ts-ignore
    ElInput;
    // @ts-ignore
    const __VLS_551 = __VLS_asFunctionalComponent(__VLS_550, new __VLS_550({
        modelValue: (__VLS_ctx.form.formPath),
        placeholder: "请输入表单路径",
        maxlength: "100",
        showWordLimit: true,
    }));
    const __VLS_552 = __VLS_551({
        modelValue: (__VLS_ctx.form.formPath),
        placeholder: "请输入表单路径",
        maxlength: "100",
        showWordLimit: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_551));
    // @ts-ignore
    [form,];
    // @ts-ignore
    [];
    var __VLS_547;
    // @ts-ignore
    [];
    var __VLS_443;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "dialog-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['dialog-footer']} */ ;
    const __VLS_556 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_557 = __VLS_asFunctionalComponent(__VLS_556, new __VLS_556({
        ...{ 'onClick': {} },
    }));
    const __VLS_558 = __VLS_557({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_557));
    let __VLS_561;
    const __VLS_562 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.modelDialog.visible = false;
                // @ts-ignore
                [modelDialog,];
            } });
    const { default: __VLS_563 } = __VLS_559.slots;
    // @ts-ignore
    [];
    var __VLS_559;
    var __VLS_560;
    const __VLS_564 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_565 = __VLS_asFunctionalComponent(__VLS_564, new __VLS_564({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_566 = __VLS_565({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_565));
    let __VLS_569;
    const __VLS_570 = ({ click: {} },
        { onClick: (__VLS_ctx.handleSubmit) });
    const { default: __VLS_571 } = __VLS_567.slots;
    // @ts-ignore
    [handleSubmit,];
    var __VLS_567;
    var __VLS_568;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_436;
// @ts-ignore
var __VLS_32 = __VLS_31, __VLS_58 = __VLS_57, __VLS_446 = __VLS_445;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
