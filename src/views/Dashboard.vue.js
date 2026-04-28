import { ref, onMounted, nextTick } from "vue";
import * as echarts from "echarts";
defineOptions({
    name: "AdminDashboard"
});
// 系统信息
const systemInfo = ref({
    name: "h-boot 后台管理系统",
    version: "v1.0.0",
    backend: "Spring Boot 3 + Spring Security 6 + JWT",
    frontend: "Vue3 + Vite + Element Plus + TypeScript + Pinia",
    startTime: new Date().toLocaleString()
});
// 关键指标
const metrics = ref([
    {
        label: "文章总数",
        value: "1,234",
        icon: "el-icon-document",
        color: "#409EFF"
    },
    {
        label: "注册用户",
        value: "5,678",
        icon: "el-icon-user",
        color: "#67C26A"
    },
    {
        label: "浏览量",
        value: "98,234",
        icon: "el-icon-view",
        color: "#85CE61"
    },
    {
        label: "评论数",
        value: "2,345",
        icon: "el-icon-chat-dot-square",
        color: "#E6A23C"
    }
]);
// 技术栈
const techStack = ref([
    {
        category: "后端",
        name: "Spring Boot 3",
        version: "3.x",
        description: "现代Java应用开发框架"
    },
    {
        category: "后端",
        name: "Spring Security",
        version: "6.x",
        description: "企业级安全认证和授权框架"
    },
    {
        category: "后端",
        name: "JWT",
        version: "-",
        description: "Token认证机制"
    },
    {
        category: "后端",
        name: "MyBatis Plus",
        version: "3.x",
        description: "ORM框架，简化数据库操作"
    },
    {
        category: "前端",
        name: "Vue 3",
        version: "3.4+",
        description: "渐进式JavaScript框架"
    },
    {
        category: "前端",
        name: "Vite",
        version: "5.x",
        description: "新一代前端构建工具"
    },
    {
        category: "前端",
        name: "Element Plus",
        version: "2.x",
        description: "Vue 3企业级UI组件库"
    },
    {
        category: "前端",
        name: "TypeScript",
        version: "5.x",
        description: "类型化JavaScript超集"
    },
    {
        category: "前端",
        name: "ECharts",
        version: "5.x",
        description: "数据可视化图表库"
    },
    {
        category: "前端",
        name: "Pinia",
        version: "2.x",
        description: "Vue 3状态管理库"
    }
]);
const changelog = ref([
    {
        date: "2024-12-20",
        title: "V1.0.0 正式发布",
        desc: "系统正式上线，包含用户管理、角色权限等核心功能",
        type: "success"
    },
    {
        date: "2024-12-15",
        title: "功能增强",
        desc: "新增登录日志、操作日志功能，支持详细的操作审计",
        type: "primary"
    },
    {
        date: "2024-12-10",
        title: "Bug修复",
        desc: "修复文件上传模块中的路径问题，优化大文件上传性能",
        type: "warning"
    },
    {
        date: "2024-12-05",
        title: "UI优化",
        desc: "重构管理后台UI，提升用户体验和界面美观度",
        type: "primary"
    },
    {
        date: "2024-11-30",
        title: "权限系统完成",
        desc: "实现RBAC权限体系，支持细粒度权限控制",
        type: "success"
    }
]);
const roadmap = ref([
    {
        id: 1,
        feature: "文件上传/大文件分片上传本地 => MinIO存储",
        category: "功能",
        priority: 5,
        status: "规划中"
    },
    {
        id: 2,
        feature: "数据管理模块 - 基础数据配置和导入导出",
        category: "功能",
        priority: 4.5,
        status: "开发中"
    },
    {
        id: 3,
        feature: "LAS/WISS/FORM1文件解析",
        category: "功能",
        priority: 4,
        status: "规划中"
    },
    {
        id: 4,
        feature: "复杂Excel模板配置和数据导入",
        category: "功能",
        priority: 4,
        status: "规划中"
    },
    {
        id: 5,
        feature: "工作流引擎",
        category: "核心",
        priority: 5,
        status: "规划中"
    },
    {
        id: 6,
        feature: "高级报表和数据大屏",
        category: "功能",
        priority: 4,
        status: "规划中"
    },
    {
        id: 7,
        feature: "在线用户监控和管理",
        category: "功能",
        priority: 3.5,
        status: "规划中"
    },
    {
        id: 8,
        feature: "防重复提交 + 接口幂等性",
        category: "安全",
        priority: 5,
        status: "规划中"
    },
    {
        id: 9,
        feature: "菜单和按钮级别权限控制",
        category: "安全",
        priority: 4.5,
        status: "开发中"
    },
    {
        id: 10,
        feature: "多租户支持",
        category: "核心",
        priority: 4,
        status: "规划中"
    },
    {
        id: 11,
        feature: "前端主题切换（亮色/暗色模式）",
        category: "功能",
        priority: 3,
        status: "规划中"
    }, {
        id: 12,
        feature: "集成AI",
        category: "功能",
        priority: 4,
        status: "规划中"
    }, {
        id: 13,
        feature: "集成javaCPP",
        category: "功能",
        priority: 3,
        status: "开发中"
    }
]);
// Chart 引用
const categoryChartRef = ref();
const trendChartRef = ref();
// 获取分类类型样式
const getCategoryType = (category) => {
    const types = {
        核心: "danger",
        功能: "primary",
        安全: "warning"
    };
    return types[category] || "info";
};
// 获取状态类型样式
const getStatusType = (status) => {
    const types = {
        "规划中": "info",
        "开发中": "warning",
        "已完成": "success",
        "暂停": "danger"
    };
    return types[status] || "info";
};
// 初始化图表
const initCharts = () => {
    // 文章分类分布饼图
    const categoryChart = echarts.init(categoryChartRef.value);
    const categoryOption = {
        title: {
            text: "",
            left: "center"
        },
        tooltip: {
            trigger: "item",
            formatter: "{b}: {c} ({d}%)"
        },
        legend: {
            orient: "vertical",
            left: "left"
        },
        series: [
            {
                name: "文章分类",
                type: "pie",
                radius: "50%",
                data: [
                    { value: 335, name: "技术文章" },
                    { value: 310, name: "学习笔记" },
                    { value: 234, name: "项目分享" },
                    { value: 135, name: "生活随笔" },
                    { value: 220, name: "其他" }
                ],
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: "rgba(0, 0, 0, 0.5)"
                    }
                }
            }
        ]
    };
    categoryChart.setOption(categoryOption);
    // 发布趋势柱状图
    const trendChart = echarts.init(trendChartRef.value);
    const trendOption = {
        title: {
            text: "",
            left: "center"
        },
        tooltip: {
            trigger: "axis",
            axisPointer: {
                type: "shadow"
            }
        },
        xAxis: {
            type: "category",
            data: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]
        },
        yAxis: {
            type: "value"
        },
        series: [
            {
                data: [120, 200, 150, 80, 70, 110, 130, 145, 180, 170, 160, 190],
                type: "bar",
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: "#83bff6" },
                        { offset: 0.5, color: "#188df0" },
                        { offset: 1, color: "#188df0" }
                    ])
                }
            }
        ]
    };
    trendChart.setOption(trendOption);
    // 响应式调整
    const handleResize = () => {
        categoryChart.resize();
        trendChart.resize();
    };
    window.addEventListener("resize", handleResize);
};
onMounted(async () => {
    await nextTick();
    initCharts();
});
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
/** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
/** @type {__VLS_StyleScopedClasses['content-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['charts-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['dashboard-container']} */ ;
/** @type {__VLS_StyleScopedClasses['metrics-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['welcome-section']} */ ;
/** @type {__VLS_StyleScopedClasses['welcome-title']} */ ;
/** @type {__VLS_StyleScopedClasses['welcome-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
/** @type {__VLS_StyleScopedClasses['metric-value']} */ ;
/** @type {__VLS_StyleScopedClasses['metric-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['chart-container']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "dashboard-container" },
});
/** @type {__VLS_StyleScopedClasses['dashboard-container']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "welcome-section" },
});
/** @type {__VLS_StyleScopedClasses['welcome-section']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
    ...{ class: "welcome-title" },
});
/** @type {__VLS_StyleScopedClasses['welcome-title']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "welcome-subtitle" },
});
/** @type {__VLS_StyleScopedClasses['welcome-subtitle']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "metrics-grid" },
});
/** @type {__VLS_StyleScopedClasses['metrics-grid']} */ ;
for (const [metric, index] of __VLS_getVForSourceType((__VLS_ctx.metrics))) {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-card" },
        key: (index),
    });
    /** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-icon" },
        ...{ style: ({ backgroundColor: metric.color }) },
    });
    /** @type {__VLS_StyleScopedClasses['metric-icon']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: (metric.icon) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-content" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-content']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-value" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-value']} */ ;
    (metric.value);
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-label" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-label']} */ ;
    (metric.label);
    // @ts-ignore
    [metrics,];
}
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-grid" },
});
/** @type {__VLS_StyleScopedClasses['content-grid']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "left-column" },
});
/** @type {__VLS_StyleScopedClasses['left-column']} */ ;
const __VLS_0 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: "content-card" },
}));
const __VLS_2 = __VLS_1({
    ...{ class: "content-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {__VLS_StyleScopedClasses['content-card']} */ ;
const { default: __VLS_5 } = __VLS_3.slots;
{
    const { header: __VLS_6 } = __VLS_3.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card-header" },
    });
    /** @type {__VLS_StyleScopedClasses['card-header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "card-title" },
    });
    /** @type {__VLS_StyleScopedClasses['card-title']} */ ;
    // @ts-ignore
    [];
}
const __VLS_7 = {}.ElDescriptions;
/** @type {[typeof ___VLS_components.ElDescriptions, typeof ___VLS_components.elDescriptions, typeof ___VLS_components.ElDescriptions, typeof ___VLS_components.elDescriptions, ]} */ ;
// @ts-ignore
ElDescriptions;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    column: (1),
    border: true,
}));
const __VLS_9 = __VLS_8({
    column: (1),
    border: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
const { default: __VLS_12 } = __VLS_10.slots;
const __VLS_13 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
    label: "系统名称",
}));
const __VLS_15 = __VLS_14({
    label: "系统名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const { default: __VLS_18 } = __VLS_16.slots;
(__VLS_ctx.systemInfo.name);
// @ts-ignore
[systemInfo,];
var __VLS_16;
const __VLS_19 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    label: "版本号",
}));
const __VLS_21 = __VLS_20({
    label: "版本号",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
const { default: __VLS_24 } = __VLS_22.slots;
const __VLS_25 = {}.ElTag;
/** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
// @ts-ignore
ElTag;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({}));
const __VLS_27 = __VLS_26({}, ...__VLS_functionalComponentArgsRest(__VLS_26));
const { default: __VLS_30 } = __VLS_28.slots;
(__VLS_ctx.systemInfo.version);
// @ts-ignore
[systemInfo,];
var __VLS_28;
// @ts-ignore
[];
var __VLS_22;
const __VLS_31 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_32 = __VLS_asFunctionalComponent(__VLS_31, new __VLS_31({
    label: "建设原因",
}));
const __VLS_33 = __VLS_32({
    label: "建设原因",
}, ...__VLS_functionalComponentArgsRest(__VLS_32));
const { default: __VLS_36 } = __VLS_34.slots;
// @ts-ignore
[];
var __VLS_34;
const __VLS_37 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({
    label: "建设标准",
}));
const __VLS_39 = __VLS_38({
    label: "建设标准",
}, ...__VLS_functionalComponentArgsRest(__VLS_38));
const { default: __VLS_42 } = __VLS_40.slots;
// @ts-ignore
[];
var __VLS_40;
const __VLS_43 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_44 = __VLS_asFunctionalComponent(__VLS_43, new __VLS_43({
    label: "后端技术",
}));
const __VLS_45 = __VLS_44({
    label: "后端技术",
}, ...__VLS_functionalComponentArgsRest(__VLS_44));
const { default: __VLS_48 } = __VLS_46.slots;
(__VLS_ctx.systemInfo.backend);
// @ts-ignore
[systemInfo,];
var __VLS_46;
const __VLS_49 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_50 = __VLS_asFunctionalComponent(__VLS_49, new __VLS_49({
    label: "前端技术",
}));
const __VLS_51 = __VLS_50({
    label: "前端技术",
}, ...__VLS_functionalComponentArgsRest(__VLS_50));
const { default: __VLS_54 } = __VLS_52.slots;
(__VLS_ctx.systemInfo.frontend);
// @ts-ignore
[systemInfo,];
var __VLS_52;
const __VLS_55 = {}.ElDescriptionsItem;
/** @type {[typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, typeof ___VLS_components.ElDescriptionsItem, typeof ___VLS_components.elDescriptionsItem, ]} */ ;
// @ts-ignore
ElDescriptionsItem;
// @ts-ignore
const __VLS_56 = __VLS_asFunctionalComponent(__VLS_55, new __VLS_55({
    label: "最后启动时间",
}));
const __VLS_57 = __VLS_56({
    label: "最后启动时间",
}, ...__VLS_functionalComponentArgsRest(__VLS_56));
const { default: __VLS_60 } = __VLS_58.slots;
(__VLS_ctx.systemInfo.startTime);
// @ts-ignore
[systemInfo,];
var __VLS_58;
// @ts-ignore
[];
var __VLS_10;
// @ts-ignore
[];
var __VLS_3;
const __VLS_61 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({
    ...{ class: "content-card" },
}));
const __VLS_63 = __VLS_62({
    ...{ class: "content-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_62));
/** @type {__VLS_StyleScopedClasses['content-card']} */ ;
const { default: __VLS_66 } = __VLS_64.slots;
{
    const { header: __VLS_67 } = __VLS_64.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card-header" },
    });
    /** @type {__VLS_StyleScopedClasses['card-header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "card-title" },
    });
    /** @type {__VLS_StyleScopedClasses['card-title']} */ ;
    // @ts-ignore
    [];
}
const __VLS_68 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
    data: (__VLS_ctx.techStack),
    stripe: true,
    border: true,
    size: "small",
}));
const __VLS_70 = __VLS_69({
    data: (__VLS_ctx.techStack),
    stripe: true,
    border: true,
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_69));
const { default: __VLS_73 } = __VLS_71.slots;
const __VLS_74 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
    prop: "category",
    label: "分类",
    width: "100",
}));
const __VLS_76 = __VLS_75({
    prop: "category",
    label: "分类",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
// @ts-ignore
[techStack,];
const __VLS_80 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    prop: "name",
    label: "技术名称",
    width: "150",
}));
const __VLS_82 = __VLS_81({
    prop: "name",
    label: "技术名称",
    width: "150",
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
// @ts-ignore
[];
const __VLS_86 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
    prop: "version",
    label: "版本",
    width: "100",
}));
const __VLS_88 = __VLS_87({
    prop: "version",
    label: "版本",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_87));
// @ts-ignore
[];
const __VLS_92 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
    prop: "description",
    label: "说明",
    showOverflowTooltip: true,
}));
const __VLS_94 = __VLS_93({
    prop: "description",
    label: "说明",
    showOverflowTooltip: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_93));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_71;
// @ts-ignore
[];
var __VLS_64;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-column" },
});
/** @type {__VLS_StyleScopedClasses['right-column']} */ ;
const __VLS_98 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
    ...{ class: "content-card" },
}));
const __VLS_100 = __VLS_99({
    ...{ class: "content-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_99));
/** @type {__VLS_StyleScopedClasses['content-card']} */ ;
const { default: __VLS_103 } = __VLS_101.slots;
{
    const { header: __VLS_104 } = __VLS_101.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card-header" },
    });
    /** @type {__VLS_StyleScopedClasses['card-header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "card-title" },
    });
    /** @type {__VLS_StyleScopedClasses['card-title']} */ ;
    // @ts-ignore
    [];
}
const __VLS_105 = {}.ElTimeline;
/** @type {[typeof ___VLS_components.ElTimeline, typeof ___VLS_components.elTimeline, typeof ___VLS_components.ElTimeline, typeof ___VLS_components.elTimeline, ]} */ ;
// @ts-ignore
ElTimeline;
// @ts-ignore
const __VLS_106 = __VLS_asFunctionalComponent(__VLS_105, new __VLS_105({}));
const __VLS_107 = __VLS_106({}, ...__VLS_functionalComponentArgsRest(__VLS_106));
const { default: __VLS_110 } = __VLS_108.slots;
for (const [item, index] of __VLS_getVForSourceType((__VLS_ctx.changelog))) {
    const __VLS_111 = {}.ElTimelineItem;
    /** @type {[typeof ___VLS_components.ElTimelineItem, typeof ___VLS_components.elTimelineItem, typeof ___VLS_components.ElTimelineItem, typeof ___VLS_components.elTimelineItem, ]} */ ;
    // @ts-ignore
    ElTimelineItem;
    // @ts-ignore
    const __VLS_112 = __VLS_asFunctionalComponent(__VLS_111, new __VLS_111({
        key: (index),
        timestamp: (item.date),
        placement: "top",
        type: (item.type),
    }));
    const __VLS_113 = __VLS_112({
        key: (index),
        timestamp: (item.date),
        placement: "top",
        type: (item.type),
    }, ...__VLS_functionalComponentArgsRest(__VLS_112));
    const { default: __VLS_116 } = __VLS_114.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "timeline-content" },
    });
    /** @type {__VLS_StyleScopedClasses['timeline-content']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (item.title);
    __VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "timeline-description" },
    });
    /** @type {__VLS_StyleScopedClasses['timeline-description']} */ ;
    (item.desc);
    // @ts-ignore
    [changelog,];
    var __VLS_114;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_108;
// @ts-ignore
[];
var __VLS_101;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "charts-grid" },
});
/** @type {__VLS_StyleScopedClasses['charts-grid']} */ ;
const __VLS_117 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_118 = __VLS_asFunctionalComponent(__VLS_117, new __VLS_117({
    ...{ class: "content-card" },
}));
const __VLS_119 = __VLS_118({
    ...{ class: "content-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_118));
/** @type {__VLS_StyleScopedClasses['content-card']} */ ;
const { default: __VLS_122 } = __VLS_120.slots;
{
    const { header: __VLS_123 } = __VLS_120.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card-header" },
    });
    /** @type {__VLS_StyleScopedClasses['card-header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "card-title" },
    });
    /** @type {__VLS_StyleScopedClasses['card-title']} */ ;
    // @ts-ignore
    [];
}
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ref: "categoryChartRef",
    ...{ class: "chart-container" },
});
/** @type {__VLS_StyleScopedClasses['chart-container']} */ ;
// @ts-ignore
[];
var __VLS_120;
const __VLS_124 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
    ...{ class: "content-card" },
}));
const __VLS_126 = __VLS_125({
    ...{ class: "content-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_125));
/** @type {__VLS_StyleScopedClasses['content-card']} */ ;
const { default: __VLS_129 } = __VLS_127.slots;
{
    const { header: __VLS_130 } = __VLS_127.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card-header" },
    });
    /** @type {__VLS_StyleScopedClasses['card-header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "card-title" },
    });
    /** @type {__VLS_StyleScopedClasses['card-title']} */ ;
    // @ts-ignore
    [];
}
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ref: "trendChartRef",
    ...{ class: "chart-container" },
});
/** @type {__VLS_StyleScopedClasses['chart-container']} */ ;
// @ts-ignore
[];
var __VLS_127;
const __VLS_131 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
    ...{ class: "content-card" },
}));
const __VLS_133 = __VLS_132({
    ...{ class: "content-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
/** @type {__VLS_StyleScopedClasses['content-card']} */ ;
const { default: __VLS_136 } = __VLS_134.slots;
{
    const { header: __VLS_137 } = __VLS_134.slots;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card-header" },
    });
    /** @type {__VLS_StyleScopedClasses['card-header']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "card-title" },
    });
    /** @type {__VLS_StyleScopedClasses['card-title']} */ ;
    // @ts-ignore
    [];
}
const __VLS_138 = {}.ElTable;
/** @type {[typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, typeof ___VLS_components.ElTable, typeof ___VLS_components.elTable, ]} */ ;
// @ts-ignore
ElTable;
// @ts-ignore
const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({
    data: (__VLS_ctx.roadmap),
    stripe: true,
    border: true,
}));
const __VLS_140 = __VLS_139({
    data: (__VLS_ctx.roadmap),
    stripe: true,
    border: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_139));
const { default: __VLS_143 } = __VLS_141.slots;
const __VLS_144 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
    prop: "id",
    label: "ID",
    width: "60",
}));
const __VLS_146 = __VLS_145({
    prop: "id",
    label: "ID",
    width: "60",
}, ...__VLS_functionalComponentArgsRest(__VLS_145));
// @ts-ignore
[roadmap,];
const __VLS_150 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({
    prop: "feature",
    label: "功能特性",
    minWidth: "200",
}));
const __VLS_152 = __VLS_151({
    prop: "feature",
    label: "功能特性",
    minWidth: "200",
}, ...__VLS_functionalComponentArgsRest(__VLS_151));
// @ts-ignore
[];
const __VLS_156 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
    prop: "category",
    label: "分类",
    width: "100",
}));
const __VLS_158 = __VLS_157({
    prop: "category",
    label: "分类",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_157));
const { default: __VLS_161 } = __VLS_159.slots;
{
    const { default: __VLS_162 } = __VLS_159.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_162);
    const __VLS_163 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_164 = __VLS_asFunctionalComponent(__VLS_163, new __VLS_163({
        type: (__VLS_ctx.getCategoryType(row.category)),
    }));
    const __VLS_165 = __VLS_164({
        type: (__VLS_ctx.getCategoryType(row.category)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_164));
    const { default: __VLS_168 } = __VLS_166.slots;
    (row.category);
    // @ts-ignore
    [getCategoryType,];
    var __VLS_166;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_159;
const __VLS_169 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_170 = __VLS_asFunctionalComponent(__VLS_169, new __VLS_169({
    prop: "priority",
    label: "优先级",
    width: "150",
}));
const __VLS_171 = __VLS_170({
    prop: "priority",
    label: "优先级",
    width: "150",
}, ...__VLS_functionalComponentArgsRest(__VLS_170));
const { default: __VLS_174 } = __VLS_172.slots;
{
    const { default: __VLS_175 } = __VLS_172.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_175);
    const __VLS_176 = {}.ElRate;
    /** @type {[typeof ___VLS_components.ElRate, typeof ___VLS_components.elRate, typeof ___VLS_components.ElRate, typeof ___VLS_components.elRate, ]} */ ;
    // @ts-ignore
    ElRate;
    // @ts-ignore
    const __VLS_177 = __VLS_asFunctionalComponent(__VLS_176, new __VLS_176({
        modelValue: (row.priority),
        disabled: true,
        allowHalf: true,
        scoreTemplate: "{value} ★",
    }));
    const __VLS_178 = __VLS_177({
        modelValue: (row.priority),
        disabled: true,
        allowHalf: true,
        scoreTemplate: "{value} ★",
    }, ...__VLS_functionalComponentArgsRest(__VLS_177));
    // @ts-ignore
    [];
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_172;
const __VLS_182 = {}.ElTableColumn;
/** @type {[typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, typeof ___VLS_components.ElTableColumn, typeof ___VLS_components.elTableColumn, ]} */ ;
// @ts-ignore
ElTableColumn;
// @ts-ignore
const __VLS_183 = __VLS_asFunctionalComponent(__VLS_182, new __VLS_182({
    prop: "status",
    label: "状态",
    width: "100",
}));
const __VLS_184 = __VLS_183({
    prop: "status",
    label: "状态",
    width: "100",
}, ...__VLS_functionalComponentArgsRest(__VLS_183));
const { default: __VLS_187 } = __VLS_185.slots;
{
    const { default: __VLS_188 } = __VLS_185.slots;
    const [{ row }] = __VLS_getSlotParameters(__VLS_188);
    const __VLS_189 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_190 = __VLS_asFunctionalComponent(__VLS_189, new __VLS_189({
        type: (__VLS_ctx.getStatusType(row.status)),
    }));
    const __VLS_191 = __VLS_190({
        type: (__VLS_ctx.getStatusType(row.status)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_190));
    const { default: __VLS_194 } = __VLS_192.slots;
    (row.status);
    // @ts-ignore
    [getStatusType,];
    var __VLS_192;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_185;
// @ts-ignore
[];
var __VLS_141;
// @ts-ignore
[];
var __VLS_134;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
