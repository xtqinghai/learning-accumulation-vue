<template>
  <div class="page-container dashboard-page">
    <section class="hero-panel">
      <div class="hero-main">
        <span class="hero-kicker">Integrated Engineering Workspace</span>
        <h1>h-boot 集成练习与工程平台</h1>
        <p>
          以组件沉淀、工作流联动、算法接入和 AI 能力扩展为方向，构建一个既可练习、
          又可继续工程化演进的统一平台。
        </p>
        <div class="hero-tags">
          <span>工作流集成</span>
          <span>组件化开发</span>
          <span>数据与算法</span>
          <span>AI Ready</span>
        </div>
      </div>

      <div class="hero-side">
        <div class="hero-side-card">
          <span>当前阶段</span>
          <strong>主框架统一优化</strong>
        </div>
        <div class="hero-side-card">
          <span>下一方向</span>
          <strong>工作流业务补全</strong>
        </div>
      </div>
    </section>

    <section class="metrics-grid">
      <article
        v-for="item in metrics"
        :key="item.label"
        class="metric-card"
      >
        <div class="metric-icon">
          <el-icon :size="22">
            <component :is="item.icon" />
          </el-icon>
        </div>
        <div class="metric-content">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
          <p>{{ item.description }}</p>
        </div>
      </article>
    </section>

    <section class="dashboard-grid">
      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>平台能力结构</h3>
              <p>按工程建设视角梳理当前技术栈和能力方向。</p>
            </div>
          </div>
        </template>

        <el-table :data="techStack" stripe>
          <el-table-column prop="category" label="分类" width="110" />
          <el-table-column prop="name" label="技术" min-width="160" />
          <el-table-column prop="version" label="版本" width="110" />
          <el-table-column prop="description" label="说明" min-width="240" show-overflow-tooltip />
        </el-table>
      </el-card>

      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>近期建设重点</h3>
              <p>优先解决平台可用性、业务连通性和后续扩展能力。</p>
            </div>
          </div>
        </template>

        <el-timeline class="timeline-list">
          <el-timeline-item
            v-for="item in milestones"
            :key="item.title"
            :timestamp="item.date"
            :type="item.type"
            placement="top"
          >
            <div class="timeline-item">
              <strong>{{ item.title }}</strong>
              <p>{{ item.desc }}</p>
            </div>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </section>

    <section class="dashboard-grid">
      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>模块覆盖概览</h3>
              <p>展示当前平台重点模块的建设关注度分布。</p>
            </div>
          </div>
        </template>
        <div ref="moduleChartRef" class="chart-container"></div>
      </el-card>

      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>迭代优先级趋势</h3>
              <p>体现近期更偏向基础能力、工作流与智能化接入。</p>
            </div>
          </div>
        </template>
        <div ref="trendChartRef" class="chart-container"></div>
      </el-card>
    </section>

    <el-card class="content-card" shadow="never">
      <template #header>
        <div class="card-header">
          <div>
            <h3>路线与目标</h3>
            <p>聚焦后续可直接落地的模块和平台能力建设项。</p>
          </div>
        </div>
      </template>

      <el-table :data="roadmap" stripe>
        <el-table-column prop="feature" label="建设项" min-width="280" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="110">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)">
              {{ row.category }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="priority" label="优先级" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="说明" min-width="260" show-overflow-tooltip />
      </el-table>
    </el-card>

    <el-tooltip content="打开 AI 助手" placement="left">
      <button
        type="button"
        class="ai-robot-button"
        aria-label="打开 AI 助手"
        @click="openAiChat"
      >
        <el-icon :size="27"><Cpu /></el-icon>
        <span class="robot-status" />
      </button>
    </el-tooltip>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import * as echarts from 'echarts';
import {
  Connection,
  Cpu,
  DataAnalysis,
  Promotion
} from '@element-plus/icons-vue';

defineOptions({
  name: 'AdminDashboard'
});

const router = useRouter();

const metrics = [
  {
    label: '工程模块',
    value: '12+',
    description: '系统管理、工作流、代码生成等能力持续整合。',
    icon: Connection
  },
  {
    label: '流程能力',
    value: 'Warm-Flow',
    description: '以业务流程驱动表单、任务、审批和实例联动。',
    icon: Promotion
  },
  {
    label: '算法与 AI',
    value: '预留扩展',
    description: '面向服务接入、模型调用和规则决策演进。',
    icon: Cpu
  },
  {
    label: '数据与可视化',
    value: '可持续增强',
    description: '适合沉淀数据分析、报表和工程监控能力。',
    icon: DataAnalysis
  }
];

const techStack = [
  { category: '后端', name: 'Spring Boot 3', version: '3.x', description: '承担核心业务、认证鉴权和接口服务能力。' },
  { category: '后端', name: 'Spring Security', version: '6.x', description: '提供登录认证、权限控制和安全边界。' },
  { category: '后端', name: 'Warm-Flow', version: '参考集成', description: '作为工作流能力参考，后续按本项目风格适配。' },
  { category: '前端', name: 'Vue 3', version: '3.x', description: '负责主框架、组件组织和页面交互。' },
  { category: '前端', name: 'Element Plus', version: '2.x', description: '提供企业后台基础组件能力。' },
  { category: '前端', name: 'Pinia + Vite', version: '现代栈', description: '保证状态管理和工程构建的简洁性。' }
];

const milestones = [
  {
    date: '当前',
    title: '主框架统一优化',
    desc: '统一左侧菜单、头部、内容区、页面容器和响应式体验。',
    type: 'primary' as const
  },
  {
    date: '下一步',
    title: '工作流业务功能补全',
    desc: '补齐流程定义、实例、任务、审批等页面和交互能力。',
    type: 'warning' as const
  },
  {
    date: '后续',
    title: '算法与 AI 接入',
    desc: '为模型服务、规则分析、智能问答等能力预留统一入口。',
    type: 'success' as const
  }
];

const roadmap = [
  {
    feature: '工作流菜单与任务功能补全',
    category: '核心',
    priority: 'P0',
    status: '进行中',
    description: '优先保证流程可发起、可审批、可追踪。'
  },
  {
    feature: '统一页面容器和查询/表格风格',
    category: '体验',
    priority: 'P0',
    status: '进行中',
    description: '降低页面间风格差异，提升维护性。'
  },
  {
    feature: '文件、组件、流程的公共能力沉淀',
    category: '平台',
    priority: 'P1',
    status: '规划中',
    description: '将高频能力抽象为可复用的业务组件。'
  },
  {
    feature: '算法服务与 AI 接口统一接入层',
    category: '智能',
    priority: 'P1',
    status: '规划中',
    description: '为后续模型调用、推理和辅助决策预留接口。'
  }
];

const moduleChartRef = ref<HTMLElement>();
const trendChartRef = ref<HTMLElement>();

let moduleChart: echarts.ECharts | null = null;
let trendChart: echarts.ECharts | null = null;

function getCategoryType(category: string) {
  const typeMap: Record<string, 'danger' | 'primary' | 'success' | 'warning' | 'info'> = {
    核心: 'danger',
    平台: 'primary',
    体验: 'warning',
    智能: 'success'
  };
  return typeMap[category] || 'info';
}

function getStatusType(status: string) {
  const typeMap: Record<string, 'success' | 'warning' | 'info'> = {
    进行中: 'warning',
    规划中: 'info',
    已完成: 'success'
  };
  return typeMap[status] || 'info';
}

function initCharts() {
  if (!moduleChartRef.value || !trendChartRef.value) {
    return;
  }

  moduleChart = echarts.init(moduleChartRef.value);
  trendChart = echarts.init(trendChartRef.value);

  moduleChart.setOption({
    tooltip: { trigger: 'item' },
    legend: {
      bottom: 0,
      icon: 'circle'
    },
    series: [
      {
        name: '模块分布',
        type: 'pie',
        radius: ['46%', '72%'],
        center: ['50%', '44%'],
        label: {
          formatter: '{b}\n{d}%'
        },
        data: [
          { value: 28, name: '系统管理' },
          { value: 30, name: '工作流' },
          { value: 16, name: '代码生成' },
          { value: 14, name: '文件与数据' },
          { value: 12, name: 'AI/算法预留' }
        ]
      }
    ]
  });

  trendChart.setOption({
    tooltip: { trigger: 'axis' },
    grid: {
      left: 24,
      right: 16,
      top: 24,
      bottom: 24,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['框架', '菜单', '流程', '任务', '表单', '算法', 'AI']
    },
    yAxis: {
      type: 'value',
      splitLine: {
        lineStyle: { color: '#e5edf6' }
      }
    },
    series: [
      {
        data: [80, 86, 92, 88, 74, 60, 68],
        type: 'line',
        smooth: true,
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: '#2563eb'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(37, 99, 235, 0.26)' },
            { offset: 1, color: 'rgba(37, 99, 235, 0.02)' }
          ])
        },
        itemStyle: {
          color: '#2563eb'
        }
      }
    ]
  });
}

function handleResize() {
  moduleChart?.resize();
  trendChart?.resize();
}

function openAiChat() {
  void router.push('/ai/chat');
}

onMounted(async () => {
  await nextTick();
  initCharts();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  moduleChart?.dispose();
  trendChart?.dispose();
  moduleChart = null;
  trendChart = null;
});
</script>

<style scoped>
.dashboard-page {
  gap: 18px;
}

.ai-robot-button {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 10;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  padding: 0;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 50%;
  background: #2563eb;
  box-shadow: 0 10px 24px rgba(37, 99, 235, 0.32);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.ai-robot-button:hover {
  background: #1d4ed8;
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.4);
  transform: translateY(-2px);
}

.ai-robot-button:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.28);
  outline-offset: 3px;
}

.robot-status {
  position: absolute;
  right: 4px;
  bottom: 5px;
  width: 11px;
  height: 11px;
  border: 2px solid #ffffff;
  border-radius: 50%;
  background: #22c55e;
}

.hero-panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 360px);
  gap: 18px;
  padding: 28px;
  border: 1px solid rgba(191, 219, 254, 0.54);
  border-radius: var(--app-radius-lg);
  background:
    radial-gradient(circle at top right, rgba(147, 197, 253, 0.26), transparent 24%),
    linear-gradient(135deg, #ffffff 0%, #eff6ff 100%);
  box-shadow: var(--app-shadow-md);
}

.hero-kicker {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.08);
  color: var(--app-primary);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.hero-main h1 {
  margin: 14px 0 10px;
  font-size: 34px;
  line-height: 1.15;
  color: var(--app-text);
}

.hero-main p {
  max-width: 780px;
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 15px;
  line-height: 1.9;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.hero-tags span {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(37, 99, 235, 0.12);
  background: rgba(255, 255, 255, 0.8);
  color: var(--app-text-secondary);
  font-size: 13px;
}

.hero-side {
  display: grid;
  gap: 14px;
  align-content: center;
}

.hero-side-card {
  padding: 18px;
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.94);
  box-shadow: var(--app-shadow-md);
}

.hero-side-card span {
  display: block;
  color: rgba(226, 232, 240, 0.72);
  font-size: 12px;
}

.hero-side-card strong {
  display: block;
  margin-top: 8px;
  color: #ffffff;
  font-size: 19px;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.metric-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
  border: 1px solid var(--app-border);
  border-radius: var(--app-radius-md);
  background: rgba(255, 255, 255, 0.94);
  box-shadow: var(--app-shadow-sm);
}

.metric-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: var(--app-primary);
  background: rgba(37, 99, 235, 0.08);
}

.metric-content {
  min-width: 0;
}

.metric-content strong {
  display: block;
  color: var(--app-text);
  font-size: 20px;
  font-weight: 700;
}

.metric-content span {
  display: block;
  margin-top: 4px;
  color: var(--app-text-secondary);
  font-size: 14px;
  font-weight: 600;
}

.metric-content p {
  margin: 8px 0 0;
  color: var(--app-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-header h3 {
  margin: 0;
  color: var(--app-text);
  font-size: 18px;
  font-weight: 700;
}

.card-header p {
  margin: 6px 0 0;
  color: var(--app-text-secondary);
  font-size: 13px;
}

.timeline-list {
  padding-right: 8px;
}

.timeline-item strong {
  color: var(--app-text);
  font-size: 15px;
}

.timeline-item p {
  margin: 6px 0 0;
  color: var(--app-text-secondary);
  line-height: 1.75;
}

.chart-container {
  width: 100%;
  height: 340px;
}

@media (max-width: 1280px) {
  .metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 992px) {
  .hero-panel,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .hero-main h1 {
    font-size: 28px;
  }
}

@media (max-width: 768px) {
  .ai-robot-button {
    right: 16px;
    bottom: 18px;
    width: 52px;
    height: 52px;
  }

  .hero-panel {
    padding: 20px;
  }

  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .chart-container {
    height: 280px;
  }

  .hero-main h1 {
    font-size: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai-robot-button {
    transition: none;
  }
}
</style>
