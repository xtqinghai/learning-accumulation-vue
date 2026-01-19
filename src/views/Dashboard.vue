<template>
  <div class="dashboard-container">
    <!-- 顶部欢迎语 -->
    <div class="welcome-section">
      <h1 class="welcome-title">欢迎使用本管理系统</h1>
      <p class="welcome-subtitle">该系统用于学习 Vue3 + SpringBoot3 + RBAC 权限体系</p>
    </div>

    <!-- 关键指标卡片 -->
    <div class="metrics-grid">
      <div class="metric-card" v-for="(metric, index) in metrics" :key="index">
        <div class="metric-icon" :style="{ backgroundColor: metric.color }">
          <i :class="metric.icon"></i>
        </div>
        <div class="metric-content">
          <div class="metric-value">{{ metric.value }}</div>
          <div class="metric-label">{{ metric.label }}</div>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="content-grid">
      <!-- 左侧列 -->
      <div class="left-column">
        <!-- 系统概况 -->
        <el-card class="content-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">📊 系统概况</span>
            </div>
          </template>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="系统名称">{{ systemInfo.name }}</el-descriptions-item>
            <el-descriptions-item label="版本号">
              <el-tag>{{ systemInfo.version }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="建设原因">
              为学习和实践现代化Web技术栈，搭建一套完整的企业级后台管理系统
            </el-descriptions-item>
            <el-descriptions-item label="建设标准">
              遵循RESTful API设计规范、前后端分离架构、RBAC权限管理体系
            </el-descriptions-item>
            <el-descriptions-item label="后端技术">{{ systemInfo.backend }}</el-descriptions-item>
            <el-descriptions-item label="前端技术">{{ systemInfo.frontend }}</el-descriptions-item>
            <el-descriptions-item label="最后启动时间">{{ systemInfo.startTime }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <!-- 技术栈表格 -->
        <el-card class="content-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">🛠️ 技术栈</span>
            </div>
          </template>
          <el-table :data="techStack" stripe border size="small">
            <el-table-column prop="category" label="分类" width="100"></el-table-column>
            <el-table-column prop="name" label="技术名称" width="150"></el-table-column>
            <el-table-column prop="version" label="版本" width="100"></el-table-column>
            <el-table-column prop="description" label="说明" show-overflow-tooltip></el-table-column>
          </el-table>
        </el-card>
      </div>

      <!-- 右侧列 -->
      <div class="right-column">
        <!-- 系统更新记录 -->
        <el-card class="content-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">📝 更新记录</span>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in changelog"
              :key="index"
              :timestamp="item.date"
              placement="top"
              :type="item.type"
            >
              <p class="timeline-content">
                <strong>{{ item.title }}</strong>
              </p>
              <p class="timeline-description">{{ item.desc }}</p>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="charts-grid">
      <!-- 文章分类分布 -->
      <el-card class="content-card">
        <template #header>
          <div class="card-header">
            <span class="card-title">📈 文章分类分布</span>
          </div>
        </template>
        <div ref="categoryChartRef" class="chart-container"></div>
      </el-card>

      <!-- 发布趋势 -->
      <el-card class="content-card">
        <template #header>
          <div class="card-header">
            <span class="card-title">📊 发布趋势</span>
          </div>
        </template>
        <div ref="trendChartRef" class="chart-container"></div>
      </el-card>
    </div>

    <!-- 未来计划 -->
    <el-card class="content-card">
      <template #header>
        <div class="card-header">
          <span class="card-title">🚀 未来计划和目标</span>
        </div>
      </template>
      <el-table :data="roadmap" stripe border>
        <el-table-column prop="id" label="ID" width="60"></el-table-column>
        <el-table-column prop="feature" label="功能特性" min-width="200"></el-table-column>
        <el-table-column prop="category" label="分类" width="100">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="priority" label="优先级" width="150">
          <template #default="{ row }">
            <el-rate
              v-model="row.priority"
              disabled
              allow-half
              score-template="{value} ★"
            ></el-rate>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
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

// 更新记录
interface ChangelogItem {
  date: string;
  title: string;
  desc: string;
  type: "primary" | "success" | "warning" | "danger";
}

const changelog = ref<ChangelogItem[]>([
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

// 未来计划
interface RoadmapItem {
  id: number;
  feature: string;
  category: string;
  priority: number;
  status: string;
}

const roadmap = ref<RoadmapItem[]>([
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
  },{
    id: 12,
    feature: "集成AI",
    category: "功能",
    priority: 4,
    status: "规划中"
  },{
    id: 13,
    feature: "集成javaCPP",
    category: "功能",
    priority: 3,
    status: "开发中"
  }
]);

// Chart 引用
const categoryChartRef = ref<HTMLElement>();
const trendChartRef = ref<HTMLElement>();

// 获取分类类型样式
const getCategoryType = (category: string) => {
  const types: Record<string, string> = {
    核心: "danger",
    功能: "primary",
    安全: "warning"
  };
  return types[category] || "info";
};

// 获取状态类型样式
const getStatusType = (status: string) => {
  const types: Record<string, string> = {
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
</script>

<style scoped>
.dashboard-container {
  width: 100%;
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;
  overflow-y: auto;
}

/* 欢迎区域 */
.welcome-section {
  margin-bottom: 30px;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
}

.welcome-title {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 10px 0;
  letter-spacing: 0.5px;
}

.welcome-subtitle {
  font-size: 16px;
  margin: 0;
  opacity: 0.9;
  font-weight: 300;
}

/* 指标卡片网格 */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.metric-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.metric-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.metric-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 28px;
}

.metric-content {
  flex: 1;
}

.metric-value {
  font-size: 24px;
  font-weight: 700;
  color: #303133;
  line-height: 1.2;
}

.metric-label {
  font-size: 13px;
  color: #909399;
  margin-top: 4px;
}

/* 内容网格 */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

.left-column,
.right-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

/* 内容卡片 */
.content-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 图表容器 */
.chart-container {
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 时间轴样式优化 */
.timeline-content {
  margin: 0;
  font-size: 15px;
  color: #303133;
}

.timeline-description {
  margin: 5px 0 0 0;
  font-size: 13px;
  color: #909399;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .content-grid,
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .dashboard-container {
    padding: 12px;
  }

  .metrics-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 20px;
  }

  .welcome-section {
    padding: 20px;
    margin-bottom: 20px;
  }

  .welcome-title {
    font-size: 24px;
  }

  .welcome-subtitle {
    font-size: 14px;
  }

  .metric-card {
    padding: 15px;
  }

  .metric-value {
    font-size: 20px;
  }

  .metric-icon {
    width: 50px;
    height: 50px;
    font-size: 24px;
  }

  .chart-container {
    height: 300px;
  }
}

/* Element Plus 组件定制 */
:deep(.el-card__header) {
  border-bottom: 1px solid #ebeef5;
  padding: 18px;
}

:deep(.el-descriptions__body) {
  padding: 0;
}

:deep(.el-timeline-item__wrapper) {
  padding-left: 40px;
}

:deep(.el-table) {
  font-size: 14px;
}

:deep(.el-table__header th) {
  background-color: #f5f7fa;
  font-weight: 600;
}

:deep(.el-tag) {
  border-radius: 4px;
}
</style>
