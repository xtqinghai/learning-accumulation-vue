<template>
  <div class="knowledge-page">
    <header class="knowledge-header">
      <div class="header-title">
        <div class="title-mark"><el-icon><Reading /></el-icon></div>
        <div>
          <h1>{{ space?.name || '我的知识库' }}</h1>
          <p>{{ total }} 篇文章 · Markdown、批注与知识问答</p>
        </div>
      </div>
      <div class="header-actions">
        <template v-if="currentArticle && !isEditing">
          <el-tooltip content="查看历史版本" placement="bottom">
            <el-button :icon="Clock" circle aria-label="查看历史版本" @click="activeSideTab = 'versions'" />
          </el-tooltip>
          <el-tooltip content="编辑文章" placement="bottom">
            <el-button :icon="Edit" circle aria-label="编辑文章" @click="startEdit" />
          </el-tooltip>
          <el-tooltip content="删除文章" placement="bottom">
            <el-button type="danger" :icon="Delete" circle aria-label="删除文章" @click="removeCurrentArticle" />
          </el-tooltip>
        </template>
        <template v-if="isEditing">
          <el-button @click="cancelEdit">取消</el-button>
          <el-button type="primary" :icon="DocumentChecked" :loading="saving" @click="saveCurrentArticle">
            保存
          </el-button>
        </template>
        <el-button v-if="!isEditing" :icon="UploadFilled" @click="importDialogVisible = true">
          导入文件
        </el-button>
        <el-button v-if="!isEditing" type="primary" :icon="Plus" @click="startCreate">新建文章</el-button>
      </div>
    </header>

    <div class="knowledge-workbench">
      <aside class="article-sidebar">
        <div class="search-box">
          <el-input
            v-model="searchKeyword"
            clearable
            placeholder="模糊搜索标题、关键词、摘要和正文"
            :prefix-icon="Search"
            @keyup.enter="loadArticles(true)"
            @clear="loadArticles(true)"
          />
          <el-select v-model="statusFilter" aria-label="文章状态" @change="loadArticles(true)">
            <el-option label="全部文章" value="" />
            <el-option label="已发布" value="PUBLISHED" />
            <el-option label="草稿" value="DRAFT" />
          </el-select>
        </div>

        <div v-loading="articleLoading" class="article-list">
          <button
            v-for="article in articles"
            :key="article.id"
            type="button"
            class="article-item"
            :class="{ 'is-active': currentArticle?.id === article.id }"
            @click="selectArticle(article.id)"
          >
            <div class="article-item-head">
              <strong>{{ article.title }}</strong>
              <el-tag :type="article.status === 'PUBLISHED' ? 'success' : 'info'" size="small">
                {{ article.status === 'PUBLISHED' ? '已发布' : '草稿' }}
              </el-tag>
            </div>
            <p>{{ article.summary || '暂无摘要' }}</p>
            <div class="article-item-meta">
              <span>{{ formatDate(article.updateTime) }}</span>
              <span v-if="article.annotationCount"><el-icon><ChatLineSquare /></el-icon>{{ article.annotationCount }}</span>
              <span v-if="article.relevance">相关度 {{ article.relevance.toFixed(2) }}</span>
            </div>
          </button>

          <el-empty v-if="!articleLoading && articles.length === 0" description="没有找到文章" :image-size="72" />
        </div>

        <el-pagination
          v-if="total > pageSize"
          v-model:current-page="page"
          small
          layout="prev, pager, next"
          :page-size="pageSize"
          :total="total"
          @current-change="loadArticles(false)"
        />
      </aside>

      <main class="article-main">
        <div v-if="isEditing" class="article-editor">
          <div class="editor-fields">
            <el-input v-model="articleForm.title" maxlength="200" placeholder="文章标题" class="title-input" />
            <div class="editor-meta-grid">
              <el-input v-model="articleForm.keywords" maxlength="1000" placeholder="关键词，使用逗号分隔" />
              <el-select v-model="articleForm.status" aria-label="发布状态">
                <el-option label="草稿" value="DRAFT" />
                <el-option label="发布" value="PUBLISHED" />
              </el-select>
            </div>
            <el-input
              v-model="articleForm.summary"
              type="textarea"
              :rows="2"
              maxlength="2000"
              show-word-limit
              placeholder="文章摘要"
            />
          </div>
          <div class="editor-split">
            <div class="markdown-source">
              <div class="pane-label">Markdown</div>
              <el-input
                v-model="articleForm.content"
                type="textarea"
                resize="none"
                placeholder="# 开始编写文章"
              />
            </div>
            <div class="markdown-preview-pane">
              <div class="pane-label">预览</div>
              <article class="markdown-body" v-html="editorPreviewHtml"></article>
            </div>
          </div>
        </div>

        <div v-else-if="currentArticle" class="article-reader">
          <div class="article-heading">
            <div class="article-kicker">
              <el-tag :type="currentArticle.status === 'PUBLISHED' ? 'success' : 'info'" effect="plain">
                {{ currentArticle.status === 'PUBLISHED' ? '已发布' : '草稿' }}
              </el-tag>
              <span>版本 {{ currentVersionNo }}</span>
              <span>更新于 {{ formatDate(currentArticle.updateTime) }}</span>
            </div>
            <h2>{{ currentArticle.title }}</h2>
            <p v-if="currentArticle.summary" class="article-summary">{{ currentArticle.summary }}</p>
            <div v-if="keywordTags.length" class="keyword-row">
              <el-tag v-for="keyword in keywordTags" :key="keyword" size="small" type="info" effect="plain">
                {{ keyword }}
              </el-tag>
            </div>
            <div v-if="sourceFile" class="source-file-row">
              <div>
                <el-icon><Paperclip /></el-icon>
                <span>{{ sourceFile.fileName }}</span>
                <small>{{ formatFileSize(sourceFile.fileSize) }}</small>
              </div>
              <el-button-group>
                <el-button size="small" :icon="View" @click="previewOriginalFile">预览原文件</el-button>
                <el-button size="small" :icon="Download" @click="downloadOriginalFile">下载</el-button>
              </el-button-group>
            </div>
          </div>
          <article
            ref="previewRef"
            class="markdown-body article-content"
            v-html="articleHtml"
            @mouseup="captureArticleSelection"
          ></article>
        </div>

        <div v-else class="article-empty">
          <el-icon :size="46"><Document /></el-icon>
          <h2>选择一篇文章开始阅读</h2>
          <el-button type="primary" :icon="Plus" @click="startCreate">新建 Markdown 文章</el-button>
        </div>
      </main>

      <aside class="context-sidebar">
        <el-tabs v-model="activeSideTab" stretch>
          <el-tab-pane name="annotations">
            <template #label><span><el-icon><ChatLineSquare /></el-icon> 批注</span></template>
            <div v-if="currentArticle" class="annotation-panel">
              <div v-if="selectedQuote" class="selected-quote">
                <span>引用</span>
                <blockquote>{{ selectedQuote }}</blockquote>
                <el-button link type="info" @click="selectedQuote = ''">清除</el-button>
              </div>
              <el-input
                v-model="annotationDraft"
                type="textarea"
                :rows="3"
                maxlength="10000"
                placeholder="记录你的批注"
              />
              <el-button
                type="primary"
                class="annotation-submit"
                :disabled="!annotationDraft.trim()"
                :loading="annotationSaving"
                @click="submitAnnotation"
              >
                添加批注
              </el-button>

              <div class="annotation-list">
                <div v-for="annotation in annotations" :key="annotation.id" class="annotation-item">
                  <div class="annotation-meta">
                    <div>
                      <el-tag size="small" :type="annotation.sourceType === 'AI_QA' ? 'warning' : 'info'">
                        {{ annotation.sourceType === 'AI_QA' ? 'AI 问答' : '手动批注' }}
                      </el-tag>
                      <el-icon v-if="annotation.pinned" class="pin-mark"><Flag /></el-icon>
                    </div>
                    <span>{{ formatDate(annotation.createTime) }}</span>
                  </div>
                  <blockquote v-if="annotation.quotedText">{{ annotation.quotedText }}</blockquote>
                  <p>{{ annotation.content }}</p>
                  <div class="annotation-actions">
                    <el-button link :icon="Edit" @click="editAnnotationItem(annotation)">编辑</el-button>
                    <el-button link :icon="Flag" @click="toggleAnnotationPin(annotation)">
                      {{ annotation.pinned ? '取消置顶' : '置顶' }}
                    </el-button>
                    <el-button link type="danger" :icon="Delete" @click="removeAnnotationItem(annotation)">删除</el-button>
                  </div>
                </div>
                <el-empty v-if="annotations.length === 0" description="暂无批注" :image-size="60" />
              </div>
            </div>
            <el-empty v-else description="选择文章后查看批注" :image-size="70" />
          </el-tab-pane>

          <el-tab-pane name="qa" class="qa-tab-pane">
            <template #label><span><el-icon><ChatDotRound /></el-icon> 问答</span></template>
            <div v-if="currentArticle" class="qa-panel">
              <div class="qa-mode-bar">
                <el-radio-group v-model="qaMode" size="small">
                  <el-radio-button value="global">全局知识库</el-radio-button>
                  <el-radio-button value="article">当前文章</el-radio-button>
                </el-radio-group>
                <el-button v-if="qaMode === 'global'" link :icon="Plus" @click="resetGlobalQa">新会话</el-button>
              </div>
              <div ref="qaMessagesRef" class="qa-messages">
                <div v-if="visibleQaMessages.length === 0" class="qa-empty">
                  <el-icon :size="28"><MagicStick /></el-icon>
                  <strong>{{ qaMode === 'global' ? '检索全库并回答，结果附原文引用' : `针对《${currentArticle.title}》提问` }}</strong>
                </div>
                <div
                  v-for="message in visibleQaMessages"
                  :key="message.id"
                  class="qa-message"
                  :class="`is-${message.role}`"
                >
                  <span>{{ message.role === 'assistant' ? 'AI' : '你' }}</span>
                  <div
                    class="qa-bubble"
                    @mouseup="message.role === 'assistant' && captureQaSelection(message)"
                  >
                    {{ message.content }}
                  </div>
                  <div v-if="message.role === 'assistant' && message.citations?.length" class="qa-citations">
                    <button
                      v-for="citation in message.citations"
                      :key="`${message.id}-${citation.chunkId}`"
                      type="button"
                      @click="selectArticle(citation.articleId)"
                    >
                      [{{ citation.title }}]
                    </button>
                  </div>
                  <el-button
                    v-if="message.role === 'assistant' && message.id > 0 && qaMode === 'article'"
                    link
                    size="small"
                    :icon="CollectionTag"
                    @click="addQaAnswerAsAnnotation(message)"
                  >
                    {{ qaSelections[message.id] ? '批注选中内容' : '添加为批注' }}
                  </el-button>
                </div>
                <div v-if="qaLoading" class="qa-thinking">
                  {{ qaMode === 'global' ? '正在检索知识库并回答...' : '正在阅读文章并回答...' }}
                </div>
              </div>
              <div class="qa-composer">
                <el-input
                  v-model="question"
                  type="textarea"
                  :autosize="{ minRows: 2, maxRows: 4 }"
                  resize="none"
                  maxlength="4000"
                  :placeholder="qaMode === 'global' ? '向整个知识库提问' : '针对当前文章提问'"
                  @keydown.enter.exact.prevent="submitQuestion"
                />
                <el-button
                  type="primary"
                  :icon="Promotion"
                  circle
                  :loading="qaLoading"
                  :disabled="!question.trim()"
                  aria-label="发送问题"
                  @click="submitQuestion"
                />
              </div>
            </div>
            <el-empty v-else-if="qaMode === 'article'" description="选择文章后开始问答" :image-size="70" />
            <div v-else class="qa-panel">
              <div class="qa-mode-bar">
                <el-radio-group v-model="qaMode" size="small">
                  <el-radio-button value="global">全局知识库</el-radio-button>
                  <el-radio-button value="article" disabled>当前文章</el-radio-button>
                </el-radio-group>
                <el-button link :icon="Plus" @click="resetGlobalQa">新会话</el-button>
              </div>
              <div class="qa-messages">
                <div v-if="globalQaMessages.length === 0" class="qa-empty">
                  <el-icon :size="28"><MagicStick /></el-icon>
                  <strong>检索全库并回答，结果附原文引用</strong>
                </div>
                <div v-for="message in globalQaMessages" :key="message.id" class="qa-message" :class="`is-${message.role}`">
                  <span>{{ message.role === 'assistant' ? 'AI' : '你' }}</span>
                  <div class="qa-bubble">{{ message.content }}</div>
                  <div v-if="message.role === 'assistant' && message.citations?.length" class="qa-citations">
                    <button v-for="citation in message.citations" :key="`${message.id}-${citation.chunkId}`" type="button" @click="selectArticle(citation.articleId)">
                      [{{ citation.title }}]
                    </button>
                  </div>
                </div>
                <div v-if="qaLoading" class="qa-thinking">正在检索知识库并回答...</div>
              </div>
              <div class="qa-composer">
                <el-input v-model="question" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" resize="none" maxlength="4000" placeholder="向整个知识库提问" @keydown.enter.exact.prevent="submitQuestion" />
                <el-button type="primary" :icon="Promotion" circle :loading="qaLoading" :disabled="!question.trim()" aria-label="发送问题" @click="submitQuestion" />
              </div>
            </div>
          </el-tab-pane>

          <el-tab-pane name="versions">
            <template #label><span><el-icon><Clock /></el-icon> 版本</span></template>
            <div v-if="currentArticle" class="version-list">
              <div v-for="version in versions" :key="version.id" class="version-item">
                <div>
                  <strong>版本 {{ version.versionNo }}</strong>
                  <span>{{ version.source === 'ROLLBACK' ? '回滚生成' : '保存生成' }}</span>
                  <time>{{ formatDate(version.createTime) }}</time>
                </div>
                <el-button
                  v-if="version.id !== currentArticle.currentVersionId"
                  link
                  type="primary"
                  @click="rollbackToVersion(version)"
                >
                  恢复
                </el-button>
                <el-tag v-else size="small" type="success">当前</el-tag>
              </div>
            </div>
            <el-empty v-else description="选择文章后查看版本" :image-size="70" />
          </el-tab-pane>

          <el-tab-pane name="organize">
            <template #label><span><el-icon><CollectionTag /></el-icon> 归档</span></template>
            <div v-if="currentArticle" class="organize-panel">
              <el-form label-position="top">
                <el-form-item label="分类">
                  <el-select v-model="articleMetaForm.categoryId" clearable placeholder="未分类">
                    <el-option v-for="category in knowledgeCategories" :key="category.id" :label="category.name" :value="category.id" />
                  </el-select>
                </el-form-item>
                <el-form-item label="标签">
                  <el-select v-model="articleMetaForm.tagIds" multiple filterable placeholder="选择标签">
                    <el-option v-for="tag in knowledgeTags" :key="tag.id" :label="tag.name" :value="tag.id">
                      <span :style="{ color: tag.color || undefined }">{{ tag.name }}</span>
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="关联文章">
                  <el-select v-model="articleMetaForm.relatedArticleIds" multiple filterable placeholder="选择关联文章">
                    <el-option v-for="article in selectableRelatedArticles" :key="article.id" :label="article.title" :value="article.id" />
                  </el-select>
                </el-form-item>
                <el-button type="primary" :loading="metaSaving" @click="saveArticleOrganization">保存归档</el-button>
              </el-form>
              <div v-if="relatedArticles.length" class="related-list">
                <span>已关联</span>
                <el-button v-for="article in relatedArticles" :key="article.id" link type="primary" @click="selectArticle(article.id)">
                  {{ article.title }}
                </el-button>
              </div>
            </div>
            <el-empty v-else description="选择文章后设置归档" :image-size="70" />
          </el-tab-pane>
        </el-tabs>
      </aside>
    </div>

    <el-dialog
      v-model="importDialogVisible"
      title="导入并生成 Markdown 总结"
      width="min(520px, 92vw)"
      :close-on-click-modal="false"
      :show-close="!isImportRunning"
    >
      <button
        v-if="!importTask"
        type="button"
        class="file-picker"
        @click="importFileInput?.click()"
      >
        <el-icon :size="32"><UploadFilled /></el-icon>
        <strong>{{ importFile?.name || '选择 md、txt、csv、PDF、Word、PPT 或 Excel 文件' }}</strong>
        <span>支持 .md .txt .csv .pdf .doc .docx .ppt .pptx .xls .xlsx</span>
      </button>
      <input
        ref="importFileInput"
        class="visually-hidden"
        type="file"
        accept=".md,.txt,.csv,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
        @change="chooseImportFile"
      />

      <div v-if="importTask" class="import-progress">
        <div class="import-stage">
          <strong>{{ importTask.currentStage || '处理中' }}</strong>
          <span>{{ importTask.progress }}%</span>
        </div>
        <el-progress
          :percentage="importTask.progress"
          :status="importTask.status === 'FAILED' ? 'exception' : importTask.status === 'READY' ? 'success' : undefined"
        />
        <el-alert
          v-if="importTask.errorMessage"
          type="error"
          :title="importTask.errorMessage"
          :closable="false"
          show-icon
        />
      </div>

      <template #footer>
        <el-button v-if="!isImportRunning" @click="closeImportDialog">关闭</el-button>
        <el-button
          v-if="!importTask"
          type="primary"
          :loading="importUploading"
          :disabled="!importFile"
          @click="startFileImport"
        >
          开始导入
        </el-button>
        <el-button
          v-else-if="importTask.status === 'FAILED'"
          type="primary"
          :icon="RefreshRight"
          @click="retryFileImport"
        >
          重试
        </el-button>
        <el-button
          v-else-if="importTask.status === 'READY' && importTask.articleId"
          type="primary"
          @click="openImportedArticle"
        >
          查看总结文章
        </el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="sourcePreviewVisible" :title="sourcePreview?.fileName || '原文件预览'" width="min(860px, 94vw)">
      <el-alert
        v-if="sourcePreview?.truncated"
        type="warning"
        title="内容较长，当前仅展示前 20 万字符，可下载原文件查看完整内容。"
        :closable="false"
      />
      <pre class="source-preview-text">{{ sourcePreview?.text || '尚未提取到可预览文本' }}</pre>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  ChatDotRound,
  ChatLineSquare,
  Clock,
  CollectionTag,
  Delete,
  Download,
  Document,
  DocumentChecked,
  Edit,
  Flag,
  MagicStick,
  Paperclip,
  Plus,
  Promotion,
  Reading,
  RefreshRight,
  Search,
  UploadFilled,
  View
} from '@element-plus/icons-vue';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import {
  askArticle,
  askKnowledgeBase,
  createAnnotation,
  createAnnotationFromQa,
  createArticle,
  deleteAnnotation,
  deleteArticle,
  getArticle,
  getArticleSourceFile,
  getImportTask,
  getKnowledgeSpace,
  getSourceFileBlob,
  getSourcePreview,
  listAnnotations,
  listArticleVersions,
  rollbackArticle,
  retryImportTask,
  searchArticles,
  uploadSourceFile,
  updateAnnotation,
  updateArticle,
  type ArticleSave,
  type ArticleStatus,
  type ArticleVersion,
  type KnowledgeAnnotation,
  type KnowledgeArticle,
  type KnowledgeImportTask,
  type KnowledgeSourceFile,
  type KnowledgeSpace,
  type QaMessage,
  type SourcePreview
} from '@/api/knowledge';
import { productivityApi, type Category, type Tag } from '@/api/productivity';

defineOptions({ name: 'KnowledgeWorkspace' });

const space = ref<KnowledgeSpace>();
const articles = ref<KnowledgeArticle[]>([]);
const currentArticle = ref<KnowledgeArticle>();
const annotations = ref<KnowledgeAnnotation[]>([]);
const versions = ref<ArticleVersion[]>([]);
const sourceFile = ref<KnowledgeSourceFile>();
const sourcePreview = ref<SourcePreview>();
const qaMessages = ref<QaMessage[]>([]);
const globalQaMessages = ref<QaMessage[]>([]);
const globalQaSessionId = ref<number>();
const qaMode = ref<'global' | 'article'>('global');
const knowledgeCategories = ref<Category[]>([]);
const knowledgeTags = ref<Tag[]>([]);
const relatedArticles = ref<Array<{ id: number; title: string }>>([]);
const metaSaving = ref(false);
const qaSelections = reactive<Record<number, string>>({});
const searchKeyword = ref('');
const statusFilter = ref<'' | ArticleStatus>('');
const articleLoading = ref(false);
const saving = ref(false);
const annotationSaving = ref(false);
const qaLoading = ref(false);
const isEditing = ref(false);
const isCreating = ref(false);
const total = ref(0);
const page = ref(1);
const pageSize = 20;
const activeSideTab = ref('annotations');
const annotationDraft = ref('');
const selectedQuote = ref('');
const question = ref('');
const qaSessionId = ref<number>();
const previewRef = ref<HTMLElement>();
const qaMessagesRef = ref<HTMLElement>();
const importDialogVisible = ref(false);
const importFileInput = ref<HTMLInputElement>();
const importFile = ref<File>();
const importTask = ref<KnowledgeImportTask>();
const importUploading = ref(false);
const sourcePreviewVisible = ref(false);
let importPollTimer: number | undefined;

const articleForm = reactive<ArticleSave>({
  title: '',
  keywords: '',
  summary: '',
  content: '',
  status: 'DRAFT'
});
const articleMetaForm = reactive<{ categoryId?: number; tagIds: number[]; relatedArticleIds: number[] }>({
  categoryId: undefined,
  tagIds: [],
  relatedArticleIds: []
});

const articleHtml = computed(() => renderMarkdown(currentArticle.value?.content || ''));
const editorPreviewHtml = computed(() => renderMarkdown(articleForm.content));
const keywordTags = computed(() => splitKeywords(currentArticle.value?.keywords));
const selectableRelatedArticles = computed(() => articles.value.filter(article => article.id !== currentArticle.value?.id));
const currentVersionNo = computed(() =>
  versions.value.find((item) => item.id === currentArticle.value?.currentVersionId)?.versionNo || 1
);
const isImportRunning = computed(() =>
  Boolean(importTask.value && !['READY', 'FAILED'].includes(importTask.value.status))
);
const visibleQaMessages = computed(() => (qaMode.value === 'global' ? globalQaMessages.value : qaMessages.value));

onBeforeUnmount(() => {
  if (importPollTimer) window.clearTimeout(importPollTimer);
});

onMounted(async () => {
  try {
    space.value = await getKnowledgeSpace();
    await loadArticles(true);
    if (articles.value.length) {
      await selectArticle(articles.value[0].id);
    }
  } catch (error) {
    showError(error, '知识库加载失败');
  }
});

async function loadArticles(resetPage = false) {
  if (resetPage) page.value = 1;
  articleLoading.value = true;
  try {
    const result = await searchArticles({
      keyword: searchKeyword.value.trim() || undefined,
      status: statusFilter.value || undefined,
      page: page.value,
      size: pageSize
    });
    articles.value = result.records;
    total.value = result.total;
  } catch (error) {
    showError(error, '文章搜索失败');
  } finally {
    articleLoading.value = false;
  }
}

async function selectArticle(id: number) {
  if (saving.value) return;
  try {
    currentArticle.value = await getArticle(id);
    isEditing.value = false;
    isCreating.value = false;
    selectedQuote.value = '';
    annotationDraft.value = '';
    resetQa();
    await Promise.all([loadAnnotations(), loadVersions(), loadSourceFile(), loadArticleOrganization()]);
  } catch (error) {
    showError(error, '文章加载失败');
  }
}

function startCreate() {
  currentArticle.value = undefined;
  isCreating.value = true;
  isEditing.value = true;
  resetArticleForm();
  annotations.value = [];
  versions.value = [];
  sourceFile.value = undefined;
  resetQa();
}

function startEdit() {
  if (!currentArticle.value) return;
  Object.assign(articleForm, {
    title: currentArticle.value.title,
    keywords: currentArticle.value.keywords || '',
    summary: currentArticle.value.summary || '',
    content: currentArticle.value.content,
    status: currentArticle.value.status
  });
  isCreating.value = false;
  isEditing.value = true;
}

function cancelEdit() {
  isEditing.value = false;
  if (isCreating.value) {
    isCreating.value = false;
    if (articles.value.length) void selectArticle(articles.value[0].id);
  }
}

async function saveCurrentArticle() {
  if (!articleForm.title.trim() || !articleForm.content.trim()) {
    ElMessage.warning('请填写文章标题和正文');
    return;
  }
  saving.value = true;
  try {
    const payload: ArticleSave = {
      ...articleForm,
      title: articleForm.title.trim(),
      keywords: articleForm.keywords?.trim(),
      summary: articleForm.summary?.trim()
    };
    const saved = isCreating.value
      ? await createArticle(payload)
      : await updateArticle(currentArticle.value!.id, payload);
    currentArticle.value = saved;
    isCreating.value = false;
    isEditing.value = false;
    await Promise.all([loadArticles(false), loadAnnotations(), loadVersions()]);
    ElMessage.success('文章已保存');
  } catch (error) {
    showError(error, '文章保存失败');
  } finally {
    saving.value = false;
  }
}

async function removeCurrentArticle() {
  if (!currentArticle.value) return;
  try {
    await ElMessageBox.confirm(`确定删除《${currentArticle.value.title}》吗？`, '删除文章', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消'
    });
    await deleteArticle(currentArticle.value.id);
    currentArticle.value = undefined;
    await loadArticles(true);
    if (articles.value.length) await selectArticle(articles.value[0].id);
    ElMessage.success('文章已删除');
  } catch (error: any) {
    if (error !== 'cancel' && error !== 'close') showError(error, '删除文章失败');
  }
}

async function loadAnnotations() {
  if (!currentArticle.value) return;
  annotations.value = await listAnnotations(
    currentArticle.value.id,
    currentArticle.value.currentVersionId
  );
}

async function loadVersions() {
  if (!currentArticle.value) return;
  versions.value = await listArticleVersions(currentArticle.value.id);
}

async function loadSourceFile() {
  if (!currentArticle.value?.sourceFileId) {
    sourceFile.value = undefined;
    return;
  }
  sourceFile.value = await getArticleSourceFile(currentArticle.value.id);
}

async function loadArticleOrganization() {
  if (!currentArticle.value) return;
  try {
    const [categories, tags, meta, tagIds, related] = await Promise.all([
      productivityApi.categories('KNOWLEDGE'),
      productivityApi.tags(),
      productivityApi.articleMeta(currentArticle.value.id),
      productivityApi.articleTagIds(currentArticle.value.id),
      productivityApi.relatedArticles(currentArticle.value.id)
    ]);
    knowledgeCategories.value = categories;
    knowledgeTags.value = tags;
    articleMetaForm.categoryId = meta?.categoryId;
    articleMetaForm.tagIds = tagIds;
    articleMetaForm.relatedArticleIds = related.map(article => article.id);
    relatedArticles.value = related;
  } catch (error) {
    showError(error, '文章归档信息加载失败');
  }
}

async function saveArticleOrganization() {
  if (!currentArticle.value) return;
  metaSaving.value = true;
  try {
    await productivityApi.saveArticleMeta(currentArticle.value.id, {
      categoryId: articleMetaForm.categoryId,
      tagIds: articleMetaForm.tagIds,
      relatedArticleIds: articleMetaForm.relatedArticleIds
    });
    relatedArticles.value = await productivityApi.relatedArticles(currentArticle.value.id);
    ElMessage.success('文章归档已保存');
  } catch (error) {
    showError(error, '文章归档保存失败');
  } finally {
    metaSaving.value = false;
  }
}

function chooseImportFile(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const extension = file.name.split('.').pop()?.toLowerCase() || '';
  if (!['md', 'txt', 'csv', 'pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx'].includes(extension)) {
    ElMessage.warning('仅支持 md、txt、csv、pdf、doc、docx、ppt、pptx、xls 和 xlsx 文件');
    input.value = '';
    return;
  }
  importFile.value = file;
}

async function startFileImport() {
  if (!importFile.value) return;
  importUploading.value = true;
  try {
    importTask.value = await uploadSourceFile(importFile.value);
    scheduleImportPoll(300);
  } catch (error) {
    showError(error, '文件上传失败');
  } finally {
    importUploading.value = false;
  }
}

function scheduleImportPoll(delay = 1200) {
  if (importPollTimer) window.clearTimeout(importPollTimer);
  importPollTimer = window.setTimeout(() => void pollImportTask(), delay);
}

async function pollImportTask() {
  if (!importTask.value) return;
  try {
    importTask.value = await getImportTask(importTask.value.id);
    if (importTask.value.status === 'READY') {
      await loadArticles(true);
      ElMessage.success('文件总结完成，已生成 Markdown 草稿');
      return;
    }
    if (importTask.value.status === 'FAILED') return;
  } catch (error) {
    showError(error, '导入进度获取失败');
  }
  scheduleImportPoll();
}

async function retryFileImport() {
  if (!importTask.value) return;
  try {
    importTask.value = await retryImportTask(importTask.value.id);
    scheduleImportPoll(300);
  } catch (error) {
    showError(error, '导入任务重试失败');
  }
}

async function openImportedArticle() {
  const articleId = importTask.value?.articleId;
  if (!articleId) return;
  closeImportDialog();
  await loadArticles(true);
  await selectArticle(articleId);
}

function closeImportDialog() {
  if (isImportRunning.value) return;
  importDialogVisible.value = false;
  importTask.value = undefined;
  importFile.value = undefined;
  if (importFileInput.value) importFileInput.value.value = '';
}

async function previewOriginalFile() {
  if (!sourceFile.value) return;
  try {
    if (['pdf', 'md', 'txt', 'csv'].includes(sourceFile.value.fileExt)) {
      const response = await getSourceFileBlob(sourceFile.value.id);
      const url = URL.createObjectURL(response.data);
      window.open(url, '_blank', 'noopener,noreferrer');
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      return;
    }
    sourcePreview.value = await getSourcePreview(sourceFile.value.id);
    sourcePreviewVisible.value = true;
  } catch (error) {
    showError(error, '原文件预览失败');
  }
}

async function downloadOriginalFile() {
  if (!sourceFile.value) return;
  try {
    const response = await getSourceFileBlob(sourceFile.value.id, true);
    const url = URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = url;
    link.download = sourceFile.value.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  } catch (error) {
    showError(error, '原文件下载失败');
  }
}

function captureArticleSelection() {
  const selection = window.getSelection();
  const text = selection?.toString().trim() || '';
  const anchorNode = selection?.anchorNode;
  if (!text || !anchorNode || !previewRef.value?.contains(anchorNode)) return;
  selectedQuote.value = text.slice(0, 5000);
  activeSideTab.value = 'annotations';
}

async function submitAnnotation() {
  if (!currentArticle.value || !annotationDraft.value.trim()) return;
  annotationSaving.value = true;
  try {
    await createAnnotation(currentArticle.value.id, {
      content: annotationDraft.value.trim(),
      quotedText: selectedQuote.value || undefined,
      anchorType: selectedQuote.value ? 'TEXT' : 'ARTICLE',
      pinned: 0
    });
    annotationDraft.value = '';
    selectedQuote.value = '';
    await loadAnnotations();
    ElMessage.success('批注已添加');
  } catch (error) {
    showError(error, '添加批注失败');
  } finally {
    annotationSaving.value = false;
  }
}

async function editAnnotationItem(annotation: KnowledgeAnnotation) {
  try {
    const result = await ElMessageBox.prompt('修改批注内容', '编辑批注', {
      inputValue: annotation.content,
      inputType: 'textarea',
      inputValidator: (value) => Boolean(value?.trim()) || '批注内容不能为空'
    });
    await updateAnnotation(currentArticle.value!.id, annotation.id, {
      content: result.value.trim(),
      pinned: annotation.pinned
    });
    await loadAnnotations();
  } catch (error: any) {
    if (error !== 'cancel' && error !== 'close') showError(error, '修改批注失败');
  }
}

async function toggleAnnotationPin(annotation: KnowledgeAnnotation) {
  try {
    await updateAnnotation(currentArticle.value!.id, annotation.id, {
      content: annotation.content,
      pinned: annotation.pinned ? 0 : 1
    });
    await loadAnnotations();
  } catch (error) {
    showError(error, '更新批注失败');
  }
}

async function removeAnnotationItem(annotation: KnowledgeAnnotation) {
  try {
    await ElMessageBox.confirm('确定删除这条批注吗？', '删除批注', { type: 'warning' });
    await deleteAnnotation(currentArticle.value!.id, annotation.id);
    await loadAnnotations();
  } catch (error: any) {
    if (error !== 'cancel' && error !== 'close') showError(error, '删除批注失败');
  }
}

async function submitQuestion() {
  const content = question.value.trim();
  if (!content || qaLoading.value || (qaMode.value === 'article' && !currentArticle.value)) return;
  const temporaryId = -Date.now();
  const targetMessages = qaMode.value === 'global' ? globalQaMessages : qaMessages;
  targetMessages.value.push({
    id: temporaryId,
    sessionId: (qaMode.value === 'global' ? globalQaSessionId.value : qaSessionId.value) || 0,
    role: 'user',
    content,
    createTime: new Date().toISOString()
  });
  question.value = '';
  qaLoading.value = true;
  await scrollQaToBottom();
  try {
    const response = qaMode.value === 'global'
      ? await askKnowledgeBase({ sessionId: globalQaSessionId.value, question: content })
      : await askArticle(currentArticle.value!.id, {
          sessionId: qaSessionId.value,
          question: content
        });
    if (qaMode.value === 'global') {
      globalQaSessionId.value = response.sessionId;
    } else {
      qaSessionId.value = response.sessionId;
    }
    targetMessages.value.push({
      id: response.messageId,
      sessionId: response.sessionId,
      role: 'assistant',
      content: response.answer,
      citations: response.citations,
      model: response.model,
      createTime: new Date().toISOString()
    });
  } catch (error) {
    qaMessages.value = qaMessages.value.filter((item) => item.id !== temporaryId);
    showError(error, qaMode.value === 'global' ? '知识库问答失败' : '文章问答失败');
  } finally {
    qaLoading.value = false;
    await scrollQaToBottom();
  }
}

function captureQaSelection(message: QaMessage) {
  const selected = window.getSelection()?.toString().trim() || '';
  if (selected && message.content.includes(selected)) {
    qaSelections[message.id] = selected.slice(0, 5000);
  }
}

function resetGlobalQa() {
  globalQaMessages.value = [];
  globalQaSessionId.value = undefined;
  question.value = '';
}

async function addQaAnswerAsAnnotation(message: QaMessage) {
  if (!currentArticle.value) return;
  const selectedText = qaSelections[message.id] || message.content;
  try {
    const result = await ElMessageBox.prompt('保存为文章批注，可在保存前修改', '添加为批注', {
      inputValue: selectedText,
      inputType: 'textarea',
      inputValidator: (value) => Boolean(value?.trim()) || '批注内容不能为空'
    });
    await createAnnotationFromQa(currentArticle.value.id, message.id, {
      content: result.value.trim(),
      selectedText,
      quotedText: selectedQuote.value || undefined,
      pinned: 0
    });
    delete qaSelections[message.id];
    selectedQuote.value = '';
    await loadAnnotations();
    activeSideTab.value = 'annotations';
    ElMessage.success('已添加为批注');
  } catch (error: any) {
    if (error !== 'cancel' && error !== 'close') showError(error, '保存问答批注失败');
  }
}

async function rollbackToVersion(version: ArticleVersion) {
  if (!currentArticle.value) return;
  try {
    await ElMessageBox.confirm(`恢复到版本 ${version.versionNo}？系统会保留当前版本。`, '恢复版本', {
      type: 'warning'
    });
    currentArticle.value = await rollbackArticle(currentArticle.value.id, version.id);
    await Promise.all([loadArticles(false), loadAnnotations(), loadVersions()]);
    ElMessage.success('版本已恢复');
  } catch (error: any) {
    if (error !== 'cancel' && error !== 'close') showError(error, '恢复版本失败');
  }
}

function resetArticleForm() {
  Object.assign(articleForm, {
    title: '',
    keywords: '',
    summary: '',
    content: '# 新文章\n\n',
    status: 'DRAFT'
  });
}

function resetQa() {
  qaMessages.value = [];
  qaSessionId.value = undefined;
  resetGlobalQa();
  question.value = '';
  Object.keys(qaSelections).forEach((key) => delete qaSelections[Number(key)]);
}

function renderMarkdown(content: string) {
  const html = marked.parse(content, { async: false }) as string;
  return DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
}

function splitKeywords(keywords?: string) {
  return (keywords || '')
    .split(/[,，;；]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatDate(value?: string) {
  if (!value) return '';
  return new Date(value.replace(' ', 'T')).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function scrollQaToBottom() {
  await nextTick();
  if (qaMessagesRef.value) qaMessagesRef.value.scrollTop = qaMessagesRef.value.scrollHeight;
}

function showError(error: any, fallback: string) {
  ElMessage.error(error?.message || error?.response?.data?.message || fallback);
}
</script>

<style scoped>
.knowledge-page {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  height: calc(100vh - 116px);
  min-height: 620px;
  color: #1f2937;
  border: 1px solid #dfe5ec;
  border-radius: 8px;
  background: #ffffff;
  overflow: hidden;
}

.knowledge-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 72px;
  padding: 12px 18px;
  border-bottom: 1px solid #e5e7eb;
}

.header-title,
.header-actions,
.article-item-head,
.article-item-meta,
.article-kicker,
.keyword-row,
.annotation-meta,
.annotation-actions,
.qa-composer,
.version-item {
  display: flex;
  align-items: center;
}

.header-title { gap: 11px; min-width: 0; }
.title-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  color: #ffffff;
  border-radius: 7px;
  background: #2563eb;
}
.header-title h1 { margin: 0; font-size: 18px; line-height: 24px; letter-spacing: 0; }
.header-title p { margin: 2px 0 0; color: #6b7280; font-size: 12px; }
.header-actions { gap: 8px; flex-wrap: wrap; }

.knowledge-workbench {
  display: grid;
  grid-template-columns: minmax(250px, 300px) minmax(420px, 1fr) minmax(300px, 360px);
  min-height: 0;
}

.article-sidebar,
.article-main,
.context-sidebar { min-width: 0; min-height: 0; }
.article-sidebar { display: flex; flex-direction: column; border-right: 1px solid #e5e7eb; background: #f8fafc; }
.context-sidebar { border-left: 1px solid #e5e7eb; overflow: hidden; }
.search-box { display: grid; grid-template-columns: minmax(0, 1fr) 102px; gap: 8px; padding: 12px; border-bottom: 1px solid #e5e7eb; }
.article-list { flex: 1; min-height: 0; overflow-y: auto; padding: 8px; }
.article-item {
  display: block;
  width: 100%;
  margin: 0 0 6px;
  padding: 12px;
  color: inherit;
  font: inherit;
  text-align: left;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
}
.article-item:hover { background: #ffffff; border-color: #dbe3ec; }
.article-item.is-active { background: #ffffff; border-color: #8fb3ef; box-shadow: inset 3px 0 #2563eb; }
.article-item-head { justify-content: space-between; gap: 8px; }
.article-item-head strong { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; }
.article-item p { display: -webkit-box; margin: 7px 0; overflow: hidden; color: #6b7280; font-size: 12px; line-height: 19px; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.article-item-meta { justify-content: space-between; gap: 8px; color: #94a3b8; font-size: 11px; }
.article-item-meta span { display: inline-flex; align-items: center; gap: 3px; }
.article-sidebar > .el-pagination { justify-content: center; margin: 0; padding: 10px 4px; border-top: 1px solid #e5e7eb; }

.article-main { overflow-y: auto; background: #ffffff; }
.article-reader { width: min(100%, 900px); margin: 0 auto; padding: 34px clamp(24px, 5vw, 68px) 64px; }
.article-heading { padding-bottom: 24px; border-bottom: 1px solid #e5e7eb; }
.article-kicker { gap: 10px; color: #6b7280; font-size: 12px; }
.article-heading h2 { margin: 14px 0 10px; color: #111827; font-size: 31px; line-height: 1.3; letter-spacing: 0; overflow-wrap: anywhere; }
.article-summary { margin: 0; color: #4b5563; font-size: 15px; line-height: 1.8; }
.keyword-row { gap: 7px; margin-top: 14px; flex-wrap: wrap; }
.source-file-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px; padding-top: 14px; border-top: 1px solid #e5e7eb; }
.source-file-row > div { display: flex; align-items: center; min-width: 0; gap: 7px; color: #475569; }
.source-file-row span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; }
.source-file-row small { flex: 0 0 auto; color: #94a3b8; }
.article-content { padding-top: 28px; }

.file-picker { display: grid; place-items: center; width: 100%; min-height: 190px; padding: 24px; color: #475569; font: inherit; border: 1px dashed #94a3b8; border-radius: 6px; background: #f8fafc; cursor: pointer; }
.file-picker:hover { color: #2563eb; border-color: #2563eb; background: #eff6ff; }
.file-picker strong { margin-top: 10px; overflow-wrap: anywhere; }
.file-picker span { margin-top: 4px; color: #94a3b8; font-size: 12px; }
.visually-hidden { position: fixed; width: 1px; height: 1px; overflow: hidden; opacity: 0; pointer-events: none; }
.import-progress { display: grid; gap: 12px; padding: 8px 0; }
.import-stage { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.import-stage span { color: #64748b; font-size: 13px; }
.source-preview-text { max-height: 65vh; margin: 12px 0 0; padding: 16px; overflow: auto; color: #263142; white-space: pre-wrap; overflow-wrap: anywhere; font-family: Consolas, 'Courier New', monospace; font-size: 13px; line-height: 1.7; border: 1px solid #e5e7eb; border-radius: 4px; background: #f8fafc; }

.article-editor { display: grid; grid-template-rows: auto minmax(0, 1fr); height: 100%; }
.editor-fields { display: grid; gap: 10px; padding: 14px 16px; border-bottom: 1px solid #e5e7eb; }
.editor-meta-grid { display: grid; grid-template-columns: minmax(0, 1fr) 130px; gap: 10px; }
.title-input :deep(.el-input__inner) { font-size: 18px; font-weight: 650; }
.editor-split { display: grid; grid-template-columns: 1fr 1fr; min-height: 0; }
.markdown-source,
.markdown-preview-pane { display: grid; grid-template-rows: 36px minmax(0, 1fr); min-width: 0; min-height: 0; }
.markdown-source { border-right: 1px solid #e5e7eb; }
.pane-label { display: flex; align-items: center; padding: 0 14px; color: #6b7280; font-size: 12px; background: #f8fafc; border-bottom: 1px solid #e5e7eb; }
.markdown-source :deep(.el-textarea), .markdown-source :deep(.el-textarea__inner) { height: 100%; border-radius: 0; box-shadow: none; }
.markdown-source :deep(.el-textarea__inner) { padding: 16px; font-family: Consolas, 'Courier New', monospace; line-height: 1.7; }
.markdown-preview-pane { overflow: hidden; }
.markdown-preview-pane .markdown-body { overflow-y: auto; padding: 18px 24px 48px; }

.markdown-body { color: #263142; font-size: 15px; line-height: 1.8; overflow-wrap: anywhere; }
.markdown-body :deep(h1), .markdown-body :deep(h2), .markdown-body :deep(h3) { color: #111827; letter-spacing: 0; }
.markdown-body :deep(h1) { margin: 1.5em 0 0.7em; font-size: 27px; }
.markdown-body :deep(h2) { margin: 1.45em 0 0.65em; padding-bottom: 0.3em; font-size: 22px; border-bottom: 1px solid #e5e7eb; }
.markdown-body :deep(h3) { margin: 1.3em 0 0.5em; font-size: 18px; }
.markdown-body :deep(p) { margin: 0.8em 0; }
.markdown-body :deep(blockquote) { margin: 1em 0; padding: 8px 14px; color: #475569; border-left: 3px solid #60a5fa; background: #f8fafc; }
.markdown-body :deep(pre) { overflow-x: auto; padding: 14px; border-radius: 6px; background: #111827; color: #e5e7eb; }
.markdown-body :deep(code) { padding: 2px 5px; border-radius: 4px; background: #f1f5f9; }
.markdown-body :deep(pre code) { padding: 0; background: transparent; }
.markdown-body :deep(table) { width: 100%; border-collapse: collapse; }
.markdown-body :deep(th), .markdown-body :deep(td) { padding: 8px 10px; border: 1px solid #dbe3ec; }
.markdown-body :deep(img) { max-width: 100%; height: auto; }

.article-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #94a3b8; }
.article-empty h2 { margin: 14px 0 20px; color: #475569; font-size: 18px; letter-spacing: 0; }

.context-sidebar :deep(.el-tabs) { display: grid; grid-template-rows: auto minmax(0, 1fr); height: 100%; }
.context-sidebar :deep(.el-tabs__header) { margin: 0; padding: 0 8px; }
.context-sidebar :deep(.el-tabs__content), .context-sidebar :deep(.el-tab-pane) { min-height: 0; height: 100%; }
.context-sidebar :deep(.el-tab-pane) { overflow-y: auto; }
.context-sidebar :deep(.qa-tab-pane) { overflow: hidden; }
.context-sidebar :deep(.el-tabs__item span) { display: inline-flex; align-items: center; gap: 4px; }
.annotation-panel { padding: 14px; }
.annotation-submit { width: 100%; margin-top: 8px; }
.selected-quote { position: relative; margin-bottom: 10px; padding: 9px 10px; border-left: 3px solid #60a5fa; background: #f8fafc; }
.selected-quote > span { color: #2563eb; font-size: 11px; font-weight: 600; }
.selected-quote blockquote { max-height: 80px; margin: 5px 0; overflow: auto; color: #64748b; font-size: 12px; }
.annotation-list { margin-top: 16px; }
.annotation-item { padding: 13px 0; border-top: 1px solid #e5e7eb; }
.annotation-meta { justify-content: space-between; gap: 8px; color: #94a3b8; font-size: 11px; }
.annotation-meta > div { display: flex; align-items: center; gap: 5px; }
.pin-mark { color: #d97706; }
.annotation-item blockquote { margin: 9px 0 7px; padding: 7px 9px; color: #64748b; font-size: 12px; border-left: 2px solid #93c5fd; background: #f8fafc; }
.annotation-item p { margin: 8px 0; white-space: pre-wrap; line-height: 1.65; }
.annotation-actions { gap: 5px; }

.qa-panel {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}
.qa-messages { min-height: 0; overflow-y: auto; padding: 14px; background: #f8fafc; }
.qa-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; min-height: 100%; padding: 24px 10px; color: #64748b; text-align: center; }
.qa-message { display: flex; flex-direction: column; align-items: flex-start; margin-bottom: 14px; }
.qa-message.is-user { align-items: flex-end; }
.qa-message > span { margin-bottom: 4px; color: #94a3b8; font-size: 11px; }
.qa-bubble { max-width: 92%; padding: 9px 11px; white-space: pre-wrap; line-height: 1.65; border: 1px solid #dbe3ec; border-radius: 3px 7px 7px 7px; background: #ffffff; }
.is-user .qa-bubble { color: #ffffff; border-color: #2563eb; border-radius: 7px 3px 7px 7px; background: #2563eb; }
.qa-thinking { color: #64748b; font-size: 12px; }
.qa-composer {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 8px;
  padding: 10px;
  border-top: 1px solid #e5e7eb;
  background: #ffffff;
}
.qa-mode-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
}
.qa-mode-bar :deep(.el-radio-group) { display: flex; min-width: 0; }
.qa-mode-bar :deep(.el-radio-button) { flex: 1; }
.qa-mode-bar :deep(.el-radio-button__inner) { width: 100%; padding-right: 6px; padding-left: 6px; }
.qa-citations { display: flex; flex-wrap: wrap; gap: 4px; max-width: 92%; margin-top: 5px; }
.qa-citations button {
  max-width: 100%;
  padding: 2px 6px;
  overflow: hidden;
  color: #2563eb;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: 1px solid #bfdbfe;
  border-radius: 999px;
  background: #eff6ff;
  cursor: pointer;
}
.qa-composer .el-textarea { min-width: 0; }

.version-list { padding: 8px 14px; }
.version-item { justify-content: space-between; gap: 10px; padding: 12px 0; border-bottom: 1px solid #e5e7eb; }
.version-item > div { display: grid; gap: 2px; }
.version-item strong { font-size: 13px; }
.version-item span, .version-item time { color: #94a3b8; font-size: 11px; }

.organize-panel { padding: 14px; }
.organize-panel :deep(.el-select) { width: 100%; }
.related-list { display: grid; gap: 6px; margin-top: 18px; padding-top: 14px; border-top: 1px solid #e5e7eb; }
.related-list > span { color: #64748b; font-size: 12px; }
.related-list .el-button { justify-content: flex-start; width: fit-content; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }

@media (max-width: 1280px) {
  .knowledge-workbench { grid-template-columns: 260px minmax(420px, 1fr) 320px; }
}

@media (max-width: 1050px) {
  .knowledge-page { height: auto; min-height: calc(100vh - 110px); overflow: visible; }
  .knowledge-workbench { grid-template-columns: 250px minmax(0, 1fr); grid-template-rows: minmax(600px, calc(100vh - 184px)) 520px; }
  .context-sidebar { grid-column: 1 / -1; border-top: 1px solid #e5e7eb; border-left: 0; }
}

@media (max-width: 720px) {
  .knowledge-header { align-items: flex-start; flex-direction: column; }
  .knowledge-workbench { display: block; }
  .article-sidebar { height: 340px; border-right: 0; border-bottom: 1px solid #e5e7eb; }
  .article-main { min-height: 560px; }
  .context-sidebar { height: 540px; }
  .editor-split { grid-template-columns: 1fr; grid-template-rows: 420px 420px; }
  .markdown-source { border-right: 0; border-bottom: 1px solid #e5e7eb; }
  .article-reader { padding: 24px 18px 48px; }
  .article-heading h2 { font-size: 25px; }
  .source-file-row { align-items: flex-start; flex-direction: column; }
}
</style>
