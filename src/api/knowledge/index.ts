import request from '@/utils/request';

const BASE_URL = '/v1/knowledge';

export type ArticleStatus = 'DRAFT' | 'PUBLISHED';
export type AnnotationSource = 'MANUAL' | 'AI_QA';

export interface KnowledgeSpace {
  id: number;
  name: string;
}

export interface KnowledgeArticle {
  id: number;
  spaceId: number;
  title: string;
  keywords?: string;
  summary?: string;
  content: string;
  status: ArticleStatus;
  sourceType: 'MANUAL' | 'AI_SUMMARY';
  sourceFileId?: number;
  currentVersionId: number;
  publishTime?: string;
  createTime: string;
  updateTime: string;
  relevance?: number;
  annotationCount?: number;
}

export interface ArticleSave {
  title: string;
  keywords?: string;
  summary?: string;
  content: string;
  status: ArticleStatus;
}

export interface ArticleVersion {
  id: number;
  articleId: number;
  versionNo: number;
  title: string;
  keywords?: string;
  summary?: string;
  content: string;
  source: 'USER_EDIT' | 'ROLLBACK' | 'AI_GENERATED';
  createTime: string;
}

export interface KnowledgeAnnotation {
  id: number;
  articleId: number;
  articleVersionId: number;
  authorId: number;
  sourceType: AnnotationSource;
  content: string;
  quotedText?: string;
  qaSelectedText?: string;
  anchorType: 'ARTICLE' | 'TEXT';
  qaMessageId?: number;
  pinned: number;
  createTime: string;
  updateTime: string;
}

export interface QaMessage {
  id: number;
  sessionId: number;
  role: 'user' | 'assistant';
  content: string;
  citations?: QaCitation[];
  model?: string;
  createTime: string;
}

export interface QaAnswer {
  sessionId: number;
  messageId: number;
  answer: string;
  model: string;
  citations: QaCitation[];
}

export interface QaCitation {
  articleId: number;
  title: string;
  chunkId: number;
  chunkNo: number;
  charStart: number;
  charEnd: number;
  quotedText: string;
}

export type ImportTaskStatus =
  | 'PENDING'
  | 'PARSING'
  | 'SUMMARIZING'
  | 'SAVING_ARTICLE'
  | 'READY'
  | 'FAILED';

export interface KnowledgeImportTask {
  id: number;
  sourceFileId: number;
  articleId?: number;
  status: ImportTaskStatus;
  progress: number;
  currentStage?: string;
  retryCount: number;
  errorMessage?: string;
  model?: string;
  createTime: string;
  updateTime: string;
}

export interface KnowledgeSourceFile {
  id: number;
  articleId?: number;
  fileName: string;
  fileExt: string;
  contentType?: string;
  fileSize: number;
  status: string;
  errorMessage?: string;
  createTime: string;
}

export interface SourcePreview {
  id: number;
  fileName: string;
  text: string;
  truncated: boolean;
  status: string;
}

export function getKnowledgeSpace() {
  return request.get<never, KnowledgeSpace>(`${BASE_URL}/space`);
}

export function searchArticles(params: {
  keyword?: string;
  status?: ArticleStatus;
  page?: number;
  size?: number;
}) {
  return request.get<never, PageResult<KnowledgeArticle[]>>(`${BASE_URL}/articles`, { params });
}

export function getArticle(id: number) {
  return request.get<never, KnowledgeArticle>(`${BASE_URL}/articles/${id}`);
}

export function createArticle(data: ArticleSave) {
  return request.post<ArticleSave, KnowledgeArticle>(`${BASE_URL}/articles`, data);
}

export function updateArticle(id: number, data: ArticleSave) {
  return request.put<ArticleSave, KnowledgeArticle>(`${BASE_URL}/articles/${id}`, data);
}

export function deleteArticle(id: number) {
  return request.delete(`${BASE_URL}/articles/${id}`);
}

export function listArticleVersions(id: number) {
  return request.get<never, ArticleVersion[]>(`${BASE_URL}/articles/${id}/versions`);
}

export function rollbackArticle(id: number, versionId: number) {
  return request.post<never, KnowledgeArticle>(
    `${BASE_URL}/articles/${id}/versions/${versionId}/rollback`
  );
}

export function listAnnotations(articleId: number, versionId?: number) {
  return request.get<never, KnowledgeAnnotation[]>(
    `${BASE_URL}/articles/${articleId}/annotations`,
    { params: { versionId } }
  );
}

export function createAnnotation(
  articleId: number,
  data: {
    content: string;
    quotedText?: string;
    anchorType?: 'ARTICLE' | 'TEXT';
    pinned?: number;
  }
) {
  return request.post<typeof data, KnowledgeAnnotation>(
    `${BASE_URL}/articles/${articleId}/annotations`,
    data
  );
}

export function updateAnnotation(
  articleId: number,
  annotationId: number,
  data: { content: string; pinned: number }
) {
  return request.put<typeof data, KnowledgeAnnotation>(
    `${BASE_URL}/articles/${articleId}/annotations/${annotationId}`,
    data
  );
}

export function deleteAnnotation(articleId: number, annotationId: number) {
  return request.delete(`${BASE_URL}/articles/${articleId}/annotations/${annotationId}`);
}

export function createAnnotationFromQa(
  articleId: number,
  messageId: number,
  data: { content?: string; selectedText?: string; quotedText?: string; pinned?: number }
) {
  return request.post<typeof data, KnowledgeAnnotation>(
    `${BASE_URL}/articles/${articleId}/annotations/from-qa/${messageId}`,
    data
  );
}

export function askArticle(articleId: number, data: { sessionId?: number; question: string }) {
  return request.post<typeof data, QaAnswer>(`${BASE_URL}/articles/${articleId}/qa`, data, {
    timeout: 120000
  });
}

export function getQaHistory(articleId: number, sessionId: number) {
  return request.get<never, { sessionId: number; messages: QaMessage[] }>(
    `${BASE_URL}/articles/${articleId}/qa/${sessionId}`
  );
}

export function askKnowledgeBase(data: { sessionId?: number; question: string }) {
  return request.post<typeof data, QaAnswer>(`${BASE_URL}/qa`, data, {
    timeout: 120000
  });
}

export function uploadSourceFile(file: File) {
  const form = new FormData();
  form.append('file', file);
  return request.post<FormData, KnowledgeImportTask>(`${BASE_URL}/source-files`, form, {
    timeout: 120000
  });
}

export function getImportTask(taskId: number) {
  return request.get<never, KnowledgeImportTask>(`${BASE_URL}/import-tasks/${taskId}`);
}

export function retryImportTask(taskId: number) {
  return request.post<never, KnowledgeImportTask>(`${BASE_URL}/import-tasks/${taskId}/retry`);
}

export function getArticleSourceFile(articleId: number) {
  return request.get<never, KnowledgeSourceFile>(`${BASE_URL}/articles/${articleId}/source-file`);
}

export function getSourcePreview(sourceFileId: number) {
  return request.get<never, SourcePreview>(`${BASE_URL}/source-files/${sourceFileId}/text-preview`);
}

export function getSourceFileBlob(sourceFileId: number, download = false) {
  return request.raw.get<Blob>(
    `${BASE_URL}/source-files/${sourceFileId}/${download ? 'download' : 'preview'}`,
    { responseType: 'blob', timeout: 120000 }
  );
}
