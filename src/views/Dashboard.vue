<template>
  <div class="page-container dashboard-page">
    <section class="hero-section">
      <div class="hero-copy">
        <span class="hero-kicker">H-BOOT FRAMEWORK</span>
        <h1>一个适合练手、沉淀知识，也能继续接项目的个人框架</h1>
        <p>
          这里不只放后台页面，也会逐步整理组件练习、项目文档、知识笔记，以及日记、新闻、图片相册、音视频等内容模块，
          把学习记录和工程实践慢慢沉淀成自己的长期资产。
        </p>
      </div>

      <div class="hero-summary">
        <div class="summary-card">
          <span>当前目标</span>
          <strong>先做简洁稳定，再做持续扩展</strong>
        </div>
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
import { Collection, Cpu, Document, PictureRounded, Reading } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

defineOptions({
  name: 'AdminDashboard'
});

type TagType = 'danger' | 'primary' | 'success' | 'warning' | 'info';

const router = useRouter();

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

function openAiChat() {
  void router.push('/ai/chat');
}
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

.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 360px);
  gap: 18px;
  padding: 30px;
  border: 1px solid rgba(37, 99, 235, 0.1);
  border-radius: var(--app-radius-lg);
  background:
    radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 24%),
    linear-gradient(135deg, #ffffff 0%, #f6f9ff 100%);
  box-shadow: var(--app-shadow-md);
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

.hero-copy h1 {
  max-width: 760px;
  margin: 16px 0 12px;
  color: var(--app-text);
  font-size: clamp(28px, 3.8vw, 40px);
  line-height: 1.2;
}

.hero-copy p {
  max-width: 760px;
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 15px;
  line-height: 1.9;
}

.hero-summary {
  display: grid;
  align-content: center;
  gap: 14px;
}

.summary-card {
  padding: 20px;
  border-radius: 20px;
  background: #172033;
  box-shadow: var(--app-shadow-md);
}

.summary-card span {
  display: block;
  color: rgba(255, 255, 255, 0.68);
  font-size: 12px;
}

.summary-card strong {
  display: block;
  margin-top: 8px;
  color: #ffffff;
  font-size: 20px;
  line-height: 1.5;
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

  .direction-grid,
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .module-item {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai-robot-button {
    transition: none;
  }
}
</style>
