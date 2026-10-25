import request from '@/utils/request';

const BASE_URL = '/v1/productivity';

export type ContentCategoryType = 'KNOWLEDGE' | 'SNIPPET' | 'DOCUMENT';
export type SnippetLanguage = 'Java' | 'SQL' | 'Shell' | 'Vue' | 'JavaScript' | 'TypeScript' | 'Other';
export type DocumentType = 'REQUIREMENT' | 'TECHNICAL' | 'DATABASE' | 'API' | 'RELEASE' | 'DECISION';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED';

export interface Category { id: number; name: string; type: ContentCategoryType; sort: number; }
export interface Tag { id: number; name: string; color?: string; }
export interface Snippet { id: number; title: string; language: SnippetLanguage; categoryId?: number; content: string; description?: string; example?: string; tags?: string; createTime: string; updateTime: string; }
export interface ProjectDocument { id: number; projectName: string; title: string; documentType: DocumentType; categoryId?: number; content: string; tags?: string; status: 'DRAFT' | 'PUBLISHED'; createTime: string; updateTime: string; }
export interface PersonalTask { id: number; title: string; description?: string; status: TaskStatus; priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'; progress: number; planDate?: string; dueTime?: string; recurrenceRule?: string; completedTime?: string; createTime: string; updateTime: string; }
export interface TransferRecord { id: number; direction: 'IMPORT' | 'EXPORT'; dataType: string; format: string; status: 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILED'; totalCount: number; successCount: number; failedCount: number; errorMessage?: string; createTime: string; }
export interface Overview { knowledgeCount: number; snippetCount: number; documentCount: number; openTaskCount: number; recentArticles: Array<{ id: number; title: string; updateTime: string; status: string }>; upcomingTasks: PersonalTask[]; scheduledJobs: Array<{ id: number; jobName: string; cronExpression: string; status: number; updateTime?: string }>; }
export interface ArticleMeta { articleId: number; categoryId?: number; }

export const productivityApi = {
  overview: () => request.get<never, Overview>(`${BASE_URL}/overview`),
  categories: (type?: ContentCategoryType) => request.get<never, Category[]>(`${BASE_URL}/categories`, { params: { type } }),
  saveCategory: (data: Pick<Category, 'name' | 'type' | 'sort'>) => request.post<typeof data, Category>(`${BASE_URL}/categories`, data),
  deleteCategory: (id: number) => request.delete(`${BASE_URL}/categories/${id}`),
  tags: () => request.get<never, Tag[]>(`${BASE_URL}/tags`),
  saveTag: (data: Pick<Tag, 'name' | 'color'>) => request.post<typeof data, Tag>(`${BASE_URL}/tags`, data),
  deleteTag: (id: number) => request.delete(`${BASE_URL}/tags/${id}`),
  articleMeta: (id: number) => request.get<never, ArticleMeta>(`${BASE_URL}/articles/${id}/meta`),
  articleTagIds: (id: number) => request.get<never, number[]>(`${BASE_URL}/articles/${id}/tag-ids`),
  relatedArticles: (id: number) => request.get<never, Array<{ id: number; title: string }>>(`${BASE_URL}/articles/${id}/related`),
  saveArticleMeta: (id: number, data: { categoryId?: number; tagIds: number[]; relatedArticleIds: number[] }) => request.put<typeof data, void>(`${BASE_URL}/articles/${id}/meta`, data),
  snippets: (params: { keyword?: string; language?: SnippetLanguage; page?: number; size?: number }) => request.get<never, PageResult<Snippet[]>>(`${BASE_URL}/snippets`, { params }),
  saveSnippet: (data: Omit<Snippet, 'id' | 'createTime' | 'updateTime'>, id?: number) => id ? request.put<typeof data, Snippet>(`${BASE_URL}/snippets/${id}`, data) : request.post<typeof data, Snippet>(`${BASE_URL}/snippets`, data),
  deleteSnippet: (id: number) => request.delete(`${BASE_URL}/snippets/${id}`),
  documents: (params: { keyword?: string; type?: DocumentType; page?: number; size?: number }) => request.get<never, PageResult<ProjectDocument[]>>(`${BASE_URL}/documents`, { params }),
  saveDocument: (data: Omit<ProjectDocument, 'id' | 'createTime' | 'updateTime'>, id?: number) => id ? request.put<typeof data, ProjectDocument>(`${BASE_URL}/documents/${id}`, data) : request.post<typeof data, ProjectDocument>(`${BASE_URL}/documents`, data),
  deleteDocument: (id: number) => request.delete(`${BASE_URL}/documents/${id}`),
  tasks: (params: { status?: TaskStatus; date?: string; page?: number; size?: number }) => request.get<never, PageResult<PersonalTask[]>>(`${BASE_URL}/tasks`, { params }),
  saveTask: (data: Omit<PersonalTask, 'id' | 'createTime' | 'updateTime' | 'completedTime'>, id?: number) => id ? request.put<typeof data, PersonalTask>(`${BASE_URL}/tasks/${id}`, data) : request.post<typeof data, PersonalTask>(`${BASE_URL}/tasks`, data),
  updateTaskStatus: (id: number, data: { status: TaskStatus; progress: number }) => request.put<typeof data, PersonalTask>(`${BASE_URL}/tasks/${id}/status`, data),
  deleteTask: (id: number) => request.delete(`${BASE_URL}/tasks/${id}`),
  transfers: () => request.get<never, TransferRecord[]>(`${BASE_URL}/transfers`),
  importData: (dataType: 'KNOWLEDGE' | 'SNIPPET' | 'DOCUMENT' | 'TASK', file: File) => { const form = new FormData(); form.append('file', file); return request.post<FormData, TransferRecord>(`${BASE_URL}/transfers/import`, form, { params: { dataType } }); },
  retryTransfer: (id: number) => request.post<never, TransferRecord>(`${BASE_URL}/transfers/${id}/retry`),
  exportData: (dataType: 'KNOWLEDGE' | 'SNIPPET' | 'DOCUMENT' | 'TASK', format: 'json' | 'csv' | 'md' | 'xlsx') => request.raw.get<Blob>(`${BASE_URL}/transfers/export`, { params: { dataType, format }, responseType: 'blob' })
};
