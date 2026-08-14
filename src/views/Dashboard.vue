<template>
  <div class="page-container dashboard-page">
    <section class="hero-panel">
      <div class="hero-main">
        <span class="hero-kicker">Integrated Engineering Workspace</span>
        <h1>h-boot 集成练习与工程平台</h1>
    <section class="hero-section">
      <div class="hero-copy">
        <span class="hero-kicker">H-BOOT FRAMEWORK</span>
        <h1>一个适合练手、沉淀知识，也能继续接项目的个人框架</h1>
        <p>
          以组件沉淀、工作流联动、算法接入和 AI 能力扩展为方向，构建一个既可练习、
          又可继续工程化演进的统一平台。
          这里不只放后台页面，也会逐步整理组件练习、项目文档、知识笔记，以及日记、新闻、图片相册、音视频等内容模块，
          把学习记录和工程实践慢慢沉淀成自己的长期资产。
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
      <div class="hero-summary">
        <div class="summary-card">
          <span>当前目标</span>
          <strong>先做简洁稳定，再做持续扩展</strong>
        </div>
        <div class="hero-side-card">
          <span>下一方向</span>
          <strong>工作流业务补全</strong>
        <div class="summary-grid">
          <div>
            <span>定位</span>
            <strong>练手框架</strong>
          </div>
          <div>
            <span>方向</span>
            <strong>知识与内容平台</strong>
          </div>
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
    <section class="section-block">
      <div class="section-heading">
        <h2>主要建设方向</h2>
        <p>围绕练习、文档、知识和内容四条线长期推进。</p>
      </div>

      <div class="direction-grid">
        <article v-for="item in directions" :key="item.title" class="direction-card">
          <div class="direction-icon">
            <el-icon :size="20">
              <component :is="item.icon" />
            </el-icon>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
      </article>
          <el-tag size="small" effect="plain">{{ item.tag }}</el-tag>
        </article>
      </div>
    </section>

    <section class="dashboard-grid">
    <section class="dual-grid">
      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>平台能力结构</h3>
              <p>按工程建设视角梳理当前技术栈和能力方向。</p>
              <h3>框架适合放什么</h3>
              <p>优先建设常用且可积累的内容。</p>
            </div>
          </div>
        </template>

        <el-table :data="techStack" stripe>
          <el-table-column prop="category" label="分类" width="110" />
          <el-table-column prop="name" label="技术" min-width="160" />
          <el-table-column prop="version" label="版本" width="110" />
          <el-table-column prop="description" label="说明" min-width="240" show-overflow-tooltip />
        </el-table>
        <div class="module-list">
          <div v-for="item in modules" :key="item.name" class="module-item">
            <div>
              <strong>{{ item.name }}</strong>
              <p>{{ item.description }}</p>
            </div>
            <span>{{ item.stage }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>近期建设重点</h3>
              <p>优先解决平台可用性、业务连通性和后续扩展能力。</p>
              <h3>分阶段推进</h3>
              <p>先把底座做稳，再做内容和扩展。</p>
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
              <p>{{ item.description }}</p>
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
            <h3>近期整改路线</h3>
            <p>优先做成能复用、能记录、能继续发展的内容。</p>
          </div>
        </div>
      </template>

      <el-table :data="roadmap" stripe>
        <el-table-column prop="feature" label="建设项" min-width="280" show-overflow-tooltip />
        <el-table-column prop="feature" label="建设内容" min-width="220" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="110">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)">
              {{ row.category }}
            </el-tag>
            <el-tag :type="getCategoryType(row.category)">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="priority" label="优先级" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="120">
        <el-table-column prop="priority" label="优先级" width="90" align="center" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ row.status }}
            </el-tag>
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="说明" min-width="260" show-overflow-tooltip />
      </el-table>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import * as echarts from 'echarts';
import {
  Connection,
  Cpu,
  DataAnalysis,
  Promotion
} from '@element-plus/icons-vue';
import { Collection, Document, PictureRounded, Reading } from '@element-plus/icons-vue';









defineOptions({
  name: 'AdminDashboard'
});

const metrics = [
type TagType = 'danger' | 'primary' | 'success' | 'warning' | 'info';

const directions = [
  {
    label: '工程模块',
    value: '12+',
    description: '系统管理、工作流、代码生成等能力持续整合。',
    icon: Connection
    title: '常用组件练习',
    description: '围绕表单、表格、上传、图表、富文本、拖拽等常用能力反复练习，形成自己的页面与组件模板。',
    tag: '组件库',
    icon: Collection
  },
  {
    label: '流程能力',
    value: 'Warm-Flow',
    description: '以业务流程驱动表单、任务、审批和实例联动。',
    icon: Promotion
    title: '项目文档沉淀',
    description: '整理接口说明、开发记录、部署步骤、问题排查和项目模板，让练习结果能直接服务真实项目。',
    tag: '文档库',
    icon: Document
  },
  {
    label: '算法与 AI',
    value: '预留扩展',
    description: '面向服务接入、模型调用和规则决策演进。',
    icon: Cpu
    title: '知识学习存储',
    description: '保存技术笔记、代码片段、经验总结、踩坑记录和学习资料，逐步形成可检索的个人知识库。',
    tag: '知识库',
    icon: Reading
  },
  {
    label: '数据与可视化',
    value: '可持续增强',
    description: '适合沉淀数据分析、报表和工程监控能力。',
    icon: DataAnalysis
    title: '内容与媒体管理',
    description: '规划日记、新闻、图片相册、音视频和文件归档模块，把框架扩展成可持续记录内容的平台。',
    tag: '内容平台',
    icon: PictureRounded
  }
];

const techStack = [
  { category: '后端', name: 'Spring Boot 3', version: '3.x', description: '承担核心业务、认证鉴权和接口服务能力。' },
  { category: '后端', name: 'Spring Security', version: '6.x', description: '提供登录认证、权限控制和安全边界。' },
  { category: '后端', name: 'Warm-Flow', version: '参考集成', description: '作为工作流能力参考，后续按本项目风格适配。' },
  { category: '前端', name: 'Vue 3', version: '3.x', description: '负责主框架、组件组织和页面交互。' },
  { category: '前端', name: 'Element Plus', version: '2.x', description: '提供企业后台基础组件能力。' },
  { category: '前端', name: 'Pinia + Vite', version: '现代栈', description: '保证状态管理和工程构建的简洁性。' }
const modules = [
  {
    name: '组件示例区',
    description: '适合沉淀后台常用交互和页面模板。',
    stage: '优先'
  },
  {
    name: '项目文档区',
    description: '适合保存接口规范、部署说明和开发过程记录。',
    stage: '优先'
  },
  {
    name: '知识笔记区',
    description: '适合做分类、标签、搜索、归档等知识管理能力。',
    stage: '规划'
  },
  {
    name: '日记与新闻区',
    description: '适合练习 CMS 类内容录入、发布和列表展示。',
    stage: '规划'
  },
  {
    name: '相册与音视频区',
    description: '适合练习文件上传、预览、分类和媒体资源管理。',
    stage: '规划'
  },
  {
    name: '流程与扩展能力',
    description: '后续再接入工作流、报表、算法或 AI 能力。',
    stage: '后续'
  }
];

const milestones = [
  {
    date: '当前',
    title: '主框架统一优化',
    desc: '统一左侧菜单、头部、内容区、页面容器和响应式体验。',
    date: '第一步',
    title: '统一入口风格',
    description: '先把首页和登录页做得干净、稳定，建立一致的框架气质。',
    type: 'primary' as const
  },
  {
    date: '下一步',
    title: '工作流业务功能补全',
    desc: '补齐流程定义、实例、任务、审批等页面和交互能力。',
    date: '第二步',
    title: '补齐组件与文档',
    description: '优先积累能立即复用的页面组件和项目文档能力。',
    type: 'warning' as const
  },
  {
    date: '后续',
    title: '算法与 AI 接入',
    desc: '为模型服务、规则分析、智能问答等能力预留统一入口。',
    date: '第三步',
    title: '扩展知识与内容模块',
    description: '逐步增加知识笔记、日记、新闻、相册、音视频等长期内容。',
    type: 'success' as const
  }
];

const roadmap = [
  {
    feature: '工作流菜单与任务功能补全',
    category: '核心',
    feature: '首页、登录页和整体入口风格统一',
    category: '界面',
    priority: 'P0',
    status: '进行中',
    description: '优先保证流程可发起、可审批、可追踪。'
    description: '先把框架入口做简洁，减少杂乱感，方便后续持续扩展。'
  },
  {
    feature: '统一页面容器和查询/表格风格',
    category: '体验',
    feature: '常用组件练习中心',
    category: '练习',
    priority: 'P0',
    status: '进行中',
    description: '降低页面间风格差异，提升维护性。'
    status: '待建设',
    description: '整理表单、表格、上传、图表、编辑器等常用示例。'
  },
  {
    feature: '文件、组件、流程的公共能力沉淀',
    category: '平台',
    feature: '项目文档与记录模块',
    category: '文档',
    priority: 'P1',
    status: '规划中',
    description: '将高频能力抽象为可复用的业务组件。'
    status: '待建设',
    description: '沉淀开发文档、部署说明、接口记录和项目模板。'
  },
  {
    feature: '算法服务与 AI 接口统一接入层',
    category: '智能',
    feature: '知识笔记、日记、新闻内容模块',
    category: '内容',
    priority: 'P1',
    status: '规划中',
    description: '为后续模型调用、推理和辅助决策预留接口。'
    description: '逐步把框架扩展为知识和内容管理平台。'
  },
  {
    feature: '图片相册、音视频和文件归档',
    category: '媒体',
    priority: 'P2',
    status: '规划中',
    description: '后续补齐媒体上传、展示、分类和资源管理能力。'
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
function getCategoryType(category: string): TagType {
  const typeMap: Record<string, TagType> = {
    界面: 'primary',
    练习: 'success',
    文档: 'warning',
    内容: 'info',
    媒体: 'danger'
  };
  return typeMap[category] || 'info';
}

function getStatusType(status: string) {
  const typeMap: Record<string, 'success' | 'warning' | 'info'> = {
function getStatusType(status: string): TagType {
  const typeMap: Record<string, TagType> = {
    进行中: 'warning',
    规划中: 'info',
    已完成: 'success'
    待建设: 'primary',
    规划中: 'info'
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

.hero-panel {
  position: relative;
.hero-section {










































  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 360px);
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 360px);
  gap: 18px;
  padding: 28px;
  border: 1px solid rgba(191, 219, 254, 0.54);
  padding: 30px;
  border: 1px solid rgba(37, 99, 235, 0.1);
  border-radius: var(--app-radius-lg);
  background:
    radial-gradient(circle at top right, rgba(147, 197, 253, 0.26), transparent 24%),
    linear-gradient(135deg, #ffffff 0%, #eff6ff 100%);
    radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 24%),
    linear-gradient(135deg, #ffffff 0%, #f6f9ff 100%);
  box-shadow: var(--app-shadow-md);
}

.hero-kicker {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.08);
  color: var(--app-primary);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.hero-main h1 {
  margin: 14px 0 10px;
  font-size: 34px;
  line-height: 1.15;
.hero-copy h1 {
  max-width: 760px;
  margin: 16px 0 12px;
  color: var(--app-text);
  font-size: clamp(28px, 3.8vw, 40px);
  line-height: 1.2;
}

.hero-main p {
  max-width: 780px;
.hero-copy p {
  max-width: 760px;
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
.hero-summary {
  display: grid;
  align-content: center;
  gap: 14px;
  align-content: center;
}

.hero-side-card {
  padding: 18px;
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.94);
.summary-card {
  padding: 20px;
  border-radius: 20px;
  background: #172033;
  box-shadow: var(--app-shadow-md);
}

.hero-side-card span {
.summary-card span {
  display: block;
  color: rgba(226, 232, 240, 0.72);
  color: rgba(255, 255, 255, 0.68);
  font-size: 12px;
}

.hero-side-card strong {
.summary-card strong {
  display: block;
  margin-top: 8px;
  color: #ffffff;
  font-size: 19px;
  font-size: 20px;
  line-height: 1.5;
}

.metrics-grid {
.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.summary-grid div {
  padding: 16px;
  border: 1px solid var(--app-border);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.92);
}

.summary-grid span {
  display: block;
  color: var(--app-text-placeholder);
  font-size: 12px;
}

.summary-grid strong {
  display: block;
  margin-top: 6px;
  color: var(--app-text);
  font-size: 15px;
}

.section-block {
  display: grid;
  gap: 14px;
}

.section-heading h2 {
  margin: 0;
  color: var(--app-text);
  font-size: 22px;
}

.section-heading p {
  margin: 8px 0 0;
  color: var(--app-text-secondary);
}

.direction-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.metric-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
.direction-card {
  display: grid;
  gap: 12px;
  padding: 22px;
  border: 1px solid var(--app-border);
  border-radius: var(--app-radius-md);
  background: rgba(255, 255, 255, 0.94);
  box-shadow: var(--app-shadow-sm);
}

.metric-icon {
  width: 46px;
  height: 46px;
.direction-icon {
  width: 42px;
  height: 42px;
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
.direction-card h3 {
  margin: 0;
  color: var(--app-text);
  font-size: 20px;
  font-weight: 700;
  font-size: 18px;
}

.metric-content span {
  display: block;
  margin-top: 4px;
.direction-card p {
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.75;
}

.metric-content p {
  margin: 8px 0 0;
  color: var(--app-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.dashboard-grid {
.dual-grid {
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
.module-list {
  display: grid;
  gap: 12px;
}

.module-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(219, 228, 240, 0.88);
}

.module-item:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.module-item strong,
.timeline-item strong {
  color: var(--app-text);
  font-size: 15px;
}

.module-item p,
.timeline-item p {
  margin: 6px 0 0;
  color: var(--app-text-secondary);
  line-height: 1.75;
}

.chart-container {
  width: 100%;
  height: 340px;
.module-item span {
  flex: 0 0 auto;
  color: var(--app-primary);
  font-size: 12px;
  font-weight: 700;
}

.timeline-list {
  padding-right: 8px;
}

@media (max-width: 1280px) {
  .metrics-grid {
  .direction-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 992px) {
  .hero-panel,
  .dashboard-grid {
  .hero-section,
  .dual-grid {
    grid-template-columns: 1fr;
  }

  .hero-main h1 {
    font-size: 28px;
  }
}

@media (max-width: 768px) {
  .hero-panel {
    padding: 20px;
  .hero-section {
    padding: 22px;







  }

  .metrics-grid {
  .direction-grid,
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .chart-container {
    height: 280px;
  .module-item {
    flex-direction: column;
  }

  .hero-main h1 {
    font-size: 24px;
  }
}
</style>
