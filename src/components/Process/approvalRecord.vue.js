import { flowHisTaskList } from '@/api/workflow/instance';
import { propTypes } from '@/utils/propTypes';
import { listByIds } from '@/api/system/oss';
import FlowChart from '@/components/Process/flowChart.vue';
const { proxy } = getCurrentInstance();
const { wf_task_status } = toRefs(proxy?.useDict('wf_task_status'));
const props = defineProps({
    width: propTypes.string.def('80%'),
    height: propTypes.string.def('100%')
});
const loading = ref(false);
const visible = ref(false);
const historyList = ref([]);
const tabActiveName = ref('image');
const insId = ref(null);
//初始化查询审批记录
const init = async (businessId) => {
    visible.value = true;
    loading.value = true;
    tabActiveName.value = 'image';
    historyList.value = [];
    flowHisTaskList(businessId).then((resp) => {
        if (resp.data) {
            historyList.value = resp.data.list;
            insId.value = resp.data.instanceId;
            if (historyList.value.length > 0) {
                historyList.value.forEach((item) => {
                    if (item.ext) {
                        getIds(item.ext).then((res) => {
                            item.attachmentList = res.data;
                        });
                    }
                    else {
                        item.attachmentList = [];
                    }
                });
            }
            loading.value = false;
        }
    });
};
const getIds = async (ids) => {
    const res = await listByIds(ids);
    return res;
};
/** 下载按钮操作 */
const handleDownload = (ossId) => {
    proxy?.$download.oss(ossId);
};
/**
 * 对外暴露子组件方法
 */
const __VLS_exposed = {
    init
};
defineExpose(__VLS_exposed);
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
const __VLS_0 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.visible),
    draggable: true,
    title: "审批记录",
    width: (props.width),
    height: (props.height),
    closeOnClickModal: (false),
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    draggable: true,
    title: "审批记录",
    width: (props.width),
    height: (props.height),
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElTabs;
/** @type {[typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, typeof ___VLS_components.ElTabs, typeof ___VLS_components.elTabs, ]} */ ;
// @ts-ignore
ElTabs;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    modelValue: (__VLS_ctx.tabActiveName),
    ...{ class: "demo-tabs" },
}));
const __VLS_8 = __VLS_7({
    modelValue: (__VLS_ctx.tabActiveName),
    ...{ class: "demo-tabs" },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
/** @type {__VLS_StyleScopedClasses['demo-tabs']} */ ;
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    label: "流程图",
    name: "image",
    ...{ style: {} },
}));
const __VLS_14 = __VLS_13({
    label: "流程图",
    name: "image",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_17 } = __VLS_15.slots;
if (__VLS_ctx.insId) {
    /** @type {[typeof FlowChart, ]} */ ;
    // @ts-ignore
    FlowChart;
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent(FlowChart, new FlowChart({
        insId: (__VLS_ctx.insId),
    }));
    const __VLS_19 = __VLS_18({
        insId: (__VLS_ctx.insId),
    }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    // @ts-ignore
    [visible, tabActiveName, vLoading, loading, insId, insId,];
}
// @ts-ignore
[];
var __VLS_15;
const __VLS_23 = {}.ElTabPane;
/** @type {[typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, typeof ___VLS_components.ElTabPane, typeof ___VLS_components.elTabPane, ]} */ ;
// @ts-ignore
ElTabPane;
// @ts-ignore
const __VLS_24 = __VLS_asFunctionalComponent(__VLS_23, new __VLS_23({
    label: "审批信息",
    name: "info",
}));
const __VLS_25 = __VLS_24({
    label: "审批信息",
    name: "info",
}, ...__VLS_functionalComponentArgsRest(__VLS_24));
__VLS_asFunctionalDirective(___VLS_directives.vLoading)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.loading) }, null, null);
const { default: __VLS_28 } = __VLS_26.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
const __VLS_29 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_30 = __VLS_asFunctionalComponent(__VLS_29, new __VLS_29({
    data: (__VLS_ctx.historyList),
    ...{ style: {} },
    border: true,
    fit: true,
}));
const __VLS_31 = __VLS_30({
    data: (__VLS_ctx.historyList),
    ...{ style: {} },
    border: true,
    fit: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_30));
const { default: __VLS_34 } = __VLS_32.slots;
const __VLS_35 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_36 = __VLS_asFunctionalComponent(__VLS_35, new __VLS_35({
    type: "index",
    label: "序号",
    align: "center",
    width: "60",
}));
const __VLS_37 = __VLS_36({
    type: "index",
    label: "序号",
    align: "center",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_36));
// @ts-ignore
[vLoading, loading, historyList,];
const __VLS_41 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_42 = __VLS_asFunctionalComponent(__VLS_41, new __VLS_41({
    prop: "nodeName",
    label: "任务名称",
    sortable: true,
    align: "center",
}));
const __VLS_43 = __VLS_42({
    prop: "nodeName",
    label: "任务名称",
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
// @ts-ignore
[];
const __VLS_47 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_48 = __VLS_asFunctionalComponent(__VLS_47, new __VLS_47({
    prop: "approveName",
    showOverflowTooltip: (true),
    label: "办理人",
    sortable: true,
    align: "center",
}));
const __VLS_49 = __VLS_48({
    prop: "approveName",
    showOverflowTooltip: (true),
    label: "办理人",
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_48));
const { default: __VLS_52 } = __VLS_50.slots;
{
    const { default: __VLS_53 } = __VLS_50.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_53);
    if (scope.row.approveName) {
        for (const [item, index] of __VLS_getVForSourceType((scope.row.approveName.split(',')))) {
            const __VLS_54 = {}.ElTag;
            /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
            // @ts-ignore
            ElTag;
            // @ts-ignore
            const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
                key: (index),
                type: "success",
            }));
            const __VLS_56 = __VLS_55({
                key: (index),
                type: "success",
            }, ...__VLS_functionalComponentArgsRest(__VLS_55));
            const { default: __VLS_59 } = __VLS_57.slots;
            (item);
            // @ts-ignore
            [];
            var __VLS_57;
            // @ts-ignore
            [];
        }
    }
    else {
        const __VLS_60 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
            type: "success",
        }));
        const __VLS_62 = __VLS_61({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_61));
        const { default: __VLS_65 } = __VLS_63.slots;
        // @ts-ignore
        [];
        var __VLS_63;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_50;
const __VLS_66 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
    prop: "flowStatus",
    label: "状态",
    width: "80",
    sortable: true,
    align: "center",
}));
const __VLS_68 = __VLS_67({
    prop: "flowStatus",
    label: "状态",
    width: "80",
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
const { default: __VLS_71 } = __VLS_69.slots;
{
    const { default: __VLS_72 } = __VLS_69.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_72);
    const __VLS_73 = {}.DictTag;
    /** @type {[typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, typeof ___VLS_components.DictTag, typeof ___VLS_components.dictTag, ]} */ ;
    // @ts-ignore
    DictTag;
    // @ts-ignore
    const __VLS_74 = __VLS_asFunctionalComponent(__VLS_73, new __VLS_73({
        options: (__VLS_ctx.wf_task_status),
        value: (scope.row.flowStatus),
    }));
    const __VLS_75 = __VLS_74({
        options: (__VLS_ctx.wf_task_status),
        value: (scope.row.flowStatus),
    }, ...__VLS_functionalComponentArgsRest(__VLS_74));
    // @ts-ignore
    [wf_task_status,];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_69;
const __VLS_79 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_80 = __VLS_asFunctionalComponent(__VLS_79, new __VLS_79({
    prop: "message",
    label: "审批意见",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}));
const __VLS_81 = __VLS_80({
    prop: "message",
    label: "审批意见",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_80));
// @ts-ignore
[];
const __VLS_85 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_86 = __VLS_asFunctionalComponent(__VLS_85, new __VLS_85({
    prop: "createTime",
    label: "开始时间",
    width: "160",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}));
const __VLS_87 = __VLS_86({
    prop: "createTime",
    label: "开始时间",
    width: "160",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_86));
// @ts-ignore
[];
const __VLS_91 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
    prop: "updateTime",
    label: "结束时间",
    width: "160",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}));
const __VLS_93 = __VLS_92({
    prop: "updateTime",
    label: "结束时间",
    width: "160",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_92));
// @ts-ignore
[];
const __VLS_97 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_98 = __VLS_asFunctionalComponent(__VLS_97, new __VLS_97({
    prop: "runDuration",
    label: "运行时长",
    width: "140",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}));
const __VLS_99 = __VLS_98({
    prop: "runDuration",
    label: "运行时长",
    width: "140",
    showOverflowTooltip: (true),
    sortable: true,
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_98));
// @ts-ignore
[];
const __VLS_103 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_104 = __VLS_asFunctionalComponent(__VLS_103, new __VLS_103({
    prop: "attachmentList",
    width: "120",
    label: "附件",
    align: "center",
}));
const __VLS_105 = __VLS_104({
    prop: "attachmentList",
    width: "120",
    label: "附件",
    align: "center",
}, ...__VLS_functionalComponentArgsRest(__VLS_104));
const { default: __VLS_108 } = __VLS_106.slots;
{
    const { default: __VLS_109 } = __VLS_106.slots;
    const [scope] = __VLS_getSlotParameters(__VLS_109);
    if (scope.row.attachmentList && scope.row.attachmentList.length > 0) {
        const __VLS_110 = {}.ElPopover;
        /** @type {[typeof ___VLS_components.ElPopover, typeof ___VLS_components.elPopover, typeof ___VLS_components.ElPopover, typeof ___VLS_components.elPopover, ]} */ ;
        // @ts-ignore
        ElPopover;
        // @ts-ignore
        const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
            placement: "right",
            width: (310),
            trigger: "click",
        }));
        const __VLS_112 = __VLS_111({
            placement: "right",
            width: (310),
            trigger: "click",
        }, ...__VLS_functionalComponentArgsRest(__VLS_111));
        const { default: __VLS_115 } = __VLS_113.slots;
        {
            const { reference: __VLS_116 } = __VLS_113.slots;
            const __VLS_117 = {}.ElButton;
            /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
            // @ts-ignore
            ElButton;
            // @ts-ignore
            const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
                type: "primary",
                ...{ style: {} },
            }));
            const __VLS_119 = __VLS_118({
                type: "primary",
                ...{ style: {} },
            }, ...__VLS_functionalComponentArgsRest(__VLS_118));
            const { default: __VLS_122 } = __VLS_120.slots;
            // @ts-ignore
            [];
            var __VLS_120;
            // @ts-ignore
            [];
        }
        const __VLS_123 = {}.ElTable;
        /** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
        // @ts-ignore
        ElTable;
        // @ts-ignore
        const __VLS_124 = __VLS_asFunctionalComponent(__VLS_123, new __VLS_123({
            border: true,
            data: (scope.row.attachmentList),
        }));
        const __VLS_125 = __VLS_124({
            border: true,
            data: (scope.row.attachmentList),
        }, ...__VLS_functionalComponentArgsRest(__VLS_124));
        const { default: __VLS_128 } = __VLS_126.slots;
        const __VLS_129 = {}.ElTableColumn;
        /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        ElTableColumn;
        // @ts-ignore
        const __VLS_130 = __VLS_asFunctionalComponent(__VLS_129, new __VLS_129({
            prop: "originalName",
            width: "202",
            showOverflowTooltip: (true),
            label: "附件名称",
        }));
        const __VLS_131 = __VLS_130({
            prop: "originalName",
            width: "202",
            showOverflowTooltip: (true),
            label: "附件名称",
        }, ...__VLS_functionalComponentArgsRest(__VLS_130));
        // @ts-ignore
        [];
        const __VLS_135 = {}.ElTableColumn;
        /** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
        // @ts-ignore
        ElTableColumn;
        // @ts-ignore
        const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
            prop: "name",
            width: "80",
            align: "center",
            showOverflowTooltip: (true),
            label: "操作",
        }));
        const __VLS_137 = __VLS_136({
            prop: "name",
            width: "80",
            align: "center",
            showOverflowTooltip: (true),
            label: "操作",
        }, ...__VLS_functionalComponentArgsRest(__VLS_136));
        const { default: __VLS_140 } = __VLS_138.slots;
        {
            const { default: __VLS_141 } = __VLS_138.slots;
            const [tool] = __VLS_getSlotParameters(__VLS_141);
            const __VLS_142 = {}.ElButton;
            /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
            // @ts-ignore
            ElButton;
            // @ts-ignore
            const __VLS_143 = __VLS_asFunctionalComponent(__VLS_142, new __VLS_142({
                ...{ 'onClick': {} },
                type: "text",
            }));
            const __VLS_144 = __VLS_143({
                ...{ 'onClick': {} },
                type: "text",
            }, ...__VLS_functionalComponentArgsRest(__VLS_143));
            let __VLS_147;
            const __VLS_148 = ({ click: {} },
                { onClick: (...[$event]) => {
                        if (!(scope.row.attachmentList && scope.row.attachmentList.length > 0))
                            return;
                        __VLS_ctx.handleDownload(tool.row.ossId);
                        // @ts-ignore
                        [handleDownload,];
                    } });
            const { default: __VLS_149 } = __VLS_145.slots;
            // @ts-ignore
            [];
            var __VLS_145;
            var __VLS_146;
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
        var __VLS_138;
        // @ts-ignore
        [];
        var __VLS_126;
        // @ts-ignore
        [];
        var __VLS_113;
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_106;
// @ts-ignore
[];
var __VLS_32;
// @ts-ignore
[];
var __VLS_26;
// @ts-ignore
[];
var __VLS_9;
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    props: {
        width: propTypes.string.def('80%'),
        height: propTypes.string.def('100%')
    },
});
export default {};
