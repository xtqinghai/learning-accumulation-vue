<template>
  <div class="page-container dashboard-page">
    <section class="hero-section">
      <div class="hero-copy">
        <div class="hero-topline">
          <span class="hero-kicker">PERSONAL WORKSPACE</span>
          <span class="hero-status"><i />系统运行正常</span>
        </div>
        <h1>今天，继续把想法<br /><em>变成可以复用的成果。</em></h1>
        <p>
          欢迎回到 H-Boot 工作台。把代码、文档、知识和内容放在一起，<br />
          让每一次记录都能在下一次工作中派上用场。
        </p>

        <div class="hero-actions">
          <el-button type="primary" size="large" @click="openProductivity">
            <el-icon><Lightning /></el-icon>
            开始工作
          </el-button>
          <el-button size="large" plain @click="openKnowledge">
            <el-icon><Reading /></el-icon>
            查看知识库
          </el-button>
        </div>
      </div>

      <div class="hero-summary">
        <div class="summary-card summary-card-main">
          <div class="summary-card-icon"><el-icon :size="20"><TrendCharts /></el-icon></div>
          <div>
            <span>工作台状态</span>
            <strong>持续建设中</strong>
          </div>
          <small>保持记录，持续迭代</small>
        </div>
        <div class="summary-grid">
          <div>
            <strong>04</strong>
            <span>核心方向</span>
          </div>
          <div>
            <strong>03</strong>
            <span>推进阶段</span>
          </div>
        </div>
      </div>
    </section>

    <section class="quick-section">
      <div class="section-heading quick-heading">
        <div>
          <h2>快捷入口</h2>
          <p>从最常用的地方开始，快速进入工作状态。</p>
        </div>
        <span class="quick-heading-note">EXPLORE YOUR SPACE</span>
      </div>

      <div class="quick-grid">
        <button
          v-for="item in quickActions"
          :key="item.title"
          type="button"
          class="quick-card"
          @click="openRoute(item.route)"
        >
          <span class="quick-card-icon" :class="`tone-${item.tone}`">
            <el-icon :size="21"><component :is="item.icon" /></el-icon>
          </span>
          <span class="quick-card-copy">
            <strong>{{ item.title }}</strong>
            <small>{{ item.description }}</small>
          </span>
          <el-icon class="quick-card-arrow"><ArrowRight /></el-icon>
        </button>
      </div>
    </section>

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
          <el-tag size="small" effect="plain">{{ item.tag }}</el-tag>
        </article>
      </div>
    </section>

    <section class="dual-grid">
      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-header">
            <div>
              <h3>框架适合放什么</h3>
              <p>优先建设常用且可积累的内容。</p>
            </div>
          </div>
        </template>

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
              <p>{{ item.description }}</p>
            </div>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </section>

    <el-card class="content-card" shadow="never">
      <template #header>
        <div class="card-header">
          <div>
            <h3>近期整改路线</h3>
            <p>优先做成能复用、能记录、能继续发展的内容。</p>
          </div>
        </div>
      </template>

      <el-table :data="roadmap" stripe>
        <el-table-column prop="feature" label="建设内容" min-width="220" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="110">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="priority" label="优先级" width="90" align="center" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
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
import {
  ArrowRight,
  ChatDotRound,
  Collection,
  Cpu,
  Document,
  FolderOpened,
  Lightning,
  Monitor,
  PictureRounded,
  Reading,
  TrendCharts
} from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

defineOptions({
  name: 'AdminDashboard'
});

type TagType = 'danger' | 'primary' | 'success' | 'warning' | 'info';

const router = useRouter();

const quickActions = [
  {
    title: '开发工作台',
    description: '片段、文档与任务集中管理',
    route: '/productivity',
    icon: Monitor,
    tone: 'blue'
  },
  {
    title: '个人知识库',
    description: '记录想法，整理长期知识',
    route: '/knowledge',
    icon: Reading,
    tone: 'violet'
  },
  {
    title: '家庭资产',
    description: '文件、相册与家庭资料归档',
    route: '/family-assets',
    icon: FolderOpened,
    tone: 'orange'
  },
  {
    title: 'AI 助手',
    description: '随时获得思路与内容支持',
    route: '/ai/chat',
    icon: ChatDotRound,
    tone: 'green'
  }
];

const directions = [
  {
    title: '常用组件练习',
    description: '围绕表单、表格、上传、图表、富文本、拖拽等常用能力反复练习，形成自己的页面与组件模板。',
    tag: '组件库',
    icon: Collection
  },
  {
    title: '项目文档沉淀',
    description: '整理接口说明、开发记录、部署步骤、问题排查和项目模板，让练习结果能直接服务真实项目。',
    tag: '文档库',
    icon: Document
  },
  {
    title: '知识学习存储',
    description: '保存技术笔记、代码片段、经验总结、踩坑记录和学习资料，逐步形成可检索的个人知识库。',
    tag: '知识库',
    icon: Reading
  },
  {
    title: '内容与媒体管理',
    description: '规划日记、新闻、图片相册、音视频和文件归档模块，把框架扩展成可持续记录内容的平台。',
    tag: '内容平台',
    icon: PictureRounded
  }
];

const modules = [
  { name: '组件示例区', description: '适合沉淀后台常用交互和页面模板。', stage: '优先' },
  { name: '项目文档区', description: '适合保存接口规范、部署说明和开发过程记录。', stage: '优先' },
  { name: '知识笔记区', description: '适合做分类、标签、搜索、归档等知识管理能力。', stage: '规划' },
  { name: '日记与新闻区', description: '适合练习 CMS 类内容录入、发布和列表展示。', stage: '规划' },
  { name: '相册与音视频区', description: '适合练习文件上传、预览、分类和媒体资源管理。', stage: '规划' },
  { name: '流程与扩展能力', description: '后续再接入工作流、报表、算法或 AI 能力。', stage: '后续' }
];

const milestones = [
  {
    date: '第一步',
    title: '统一入口风格',
    description: '先把首页和登录页做得干净、稳定，建立一致的框架气质。',
    type: 'primary' as const
  },
  {
    date: '第二步',
    title: '补齐组件与文档',
    description: '优先积累能立即复用的页面组件和项目文档能力。',
    type: 'warning' as const
  },
  {
    date: '第三步',
    title: '扩展知识与内容模块',
    description: '逐步增加知识笔记、日记、新闻、相册、音视频等长期内容。',
    type: 'success' as const
  }
];

const roadmap = [
  {
    feature: '首页、登录页和整体入口风格统一',
    category: '界面',
    priority: 'P0',
    status: '进行中',
    description: '先把框架入口做简洁，减少杂乱感，方便后续持续扩展。'
  },
  {
    feature: '常用组件练习中心',
    category: '练习',
    priority: 'P0',
    status: '待建设',
    description: '整理表单、表格、上传、图表、编辑器等常用示例。'
  },
  {
    feature: '项目文档与记录模块',
    category: '文档',
    priority: 'P1',
    status: '待建设',
    description: '沉淀开发文档、部署说明、接口记录和项目模板。'
  },
  {
    feature: '知识笔记、日记、新闻内容模块',
    category: '内容',
    priority: 'P1',
    status: '规划中',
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

function getStatusType(status: string): TagType {
  const typeMap: Record<string, TagType> = {
    进行中: 'warning',
    待建设: 'primary',
    规划中: 'info'
  };
  return typeMap[status] || 'info';
}

function openRoute(route: string) {
  void router.push(route);
}

function openProductivity() {
  openRoute('/productivity');
}

function openKnowledge() {
  openRoute('/knowledge');
}

function openAiChat() {
  openRoute('/ai/chat');
}
</script>

<style scoped>
.dashboard-page {
  gap: 24px;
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

.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 360px);
  gap: 28px;
  min-height: 330px;
  padding: clamp(26px, 4vw, 42px);
  border: 1px solid rgba(37, 99, 235, 0.14);
  border-radius: 26px;
  background:
    radial-gradient(circle at 87% 16%, rgba(37, 99, 235, 0.14), transparent 26%),
    radial-gradient(circle at 12% 100%, rgba(14, 165, 233, 0.08), transparent 25%),
    linear-gradient(135deg, #ffffff 0%, #f5f8ff 100%);
  box-shadow: 0 22px 50px rgba(37, 99, 235, 0.09);
}

.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero-topline {
  display: flex;
  align-items: center;
  gap: 14px;
}

.hero-kicker {
  display: inline-flex;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.08);
  color: var(--app-primary);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.hero-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--app-success);
  font-size: 12px;
  font-weight: 600;
}

.hero-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.12);
}

.hero-copy h1 {
  max-width: 760px;
  margin: 20px 0 14px;
  color: var(--app-text);
  font-size: clamp(30px, 4vw, 46px);
  font-weight: 750;
  letter-spacing: -0.05em;
  line-height: 1.15;
}

.hero-copy h1 em {
  color: var(--app-primary);
  font-style: normal;
}

.hero-copy p {
  max-width: 760px;
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 15px;
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  gap: 10px;
  margin-top: 26px;
}

.hero-actions :deep(.el-button) {
  height: 42px;
  padding: 0 18px;
  border-radius: 12px;
}

.hero-summary {
  display: grid;
  align-content: center;
  gap: 14px;
}

.summary-card {
  padding: 20px;
  border-radius: 20px;
  background: linear-gradient(145deg, #172033 0%, #273b66 100%);
  box-shadow: var(--app-shadow-md);
}

.summary-card-main {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px;
  align-items: center;
}

.summary-card-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  color: #bfdbfe;
  background: rgba(255, 255, 255, 0.12);
}

.summary-card span {
  display: block;
  color: rgba(255, 255, 255, 0.68);
  font-size: 12px;
}

.summary-card strong {
  display: block;
  margin-top: 4px;
  color: #ffffff;
  font-size: 19px;
  line-height: 1.5;
}

.summary-card small {
  grid-column: 1 / -1;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.58);
  font-size: 12px;
}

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
  margin-bottom: 2px;
  color: var(--app-text);
  font-size: 22px;
  line-height: 1.2;
}

.quick-section {
  display: grid;
  gap: 14px;
}

.quick-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.quick-heading-note {
  color: var(--app-text-placeholder);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.quick-card {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--app-border);
  border-radius: 16px;
  color: inherit;
  text-align: left;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: var(--app-shadow-sm);
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.quick-card:hover {
  border-color: rgba(37, 99, 235, 0.3);
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.1);
  transform: translateY(-2px);
}

.quick-card:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.2);
  outline-offset: 2px;
}

.quick-card-icon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: 13px;
}

.tone-blue {
  color: #2563eb;
  background: #dbeafe;
}

.tone-violet {
  color: #7c3aed;
  background: #ede9fe;
}

.tone-orange {
  color: #ea580c;
  background: #ffedd5;
}

.tone-green {
  color: #059669;
  background: #d1fae5;
}

.quick-card-copy {
  display: grid;
  min-width: 0;
  gap: 4px;
}

.quick-card-copy strong {
  overflow: hidden;
  color: var(--app-text);
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.quick-card-copy small {
  overflow: hidden;
  color: var(--app-text-secondary);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.quick-card-arrow {
  flex: 0 0 auto;
  margin-left: auto;
  color: var(--app-text-placeholder);
  transition: transform 0.2s ease, color 0.2s ease;
}

.quick-card:hover .quick-card-arrow {
  color: var(--app-primary);
  transform: translateX(3px);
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

.direction-card {
  display: grid;
  gap: 12px;
  padding: 22px;
  border: 1px solid var(--app-border);
  border-radius: var(--app-radius-md);
  background: rgba(255, 255, 255, 0.94);
  box-shadow: var(--app-shadow-sm);
}

.direction-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: var(--app-primary);
  background: rgba(37, 99, 235, 0.08);
}

.direction-card h3 {
  margin: 0;
  color: var(--app-text);
  font-size: 18px;
}

.direction-card p {
  margin: 0;
  color: var(--app-text-secondary);
  line-height: 1.75;
}

.dual-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.card-header h3 {
  margin: 0;
  color: var(--app-text);
  font-size: 18px;
}

.card-header p {
  margin: 6px 0 0;
  color: var(--app-text-secondary);
  font-size: 13px;
}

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
  .direction-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 992px) {
  .hero-section,
  .dual-grid {
    grid-template-columns: 1fr;
  }

  .quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .ai-robot-button {
    right: 16px;
    bottom: 18px;
    width: 52px;
    height: 52px;
  }

  .hero-section {
    padding: 22px;
  }

  .hero-topline,
  .quick-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .hero-copy p br {
    display: none;
  }

  .hero-actions {
    flex-wrap: wrap;
  }

  .direction-grid,
  .summary-grid,
  .quick-grid {
    grid-template-columns: 1fr;
  }

  .module-item {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai-robot-button,
  .quick-card,
  .quick-card-arrow {
    transition: none;
  }
}
</style>
