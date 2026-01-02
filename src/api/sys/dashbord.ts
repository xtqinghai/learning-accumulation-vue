/**
 * Dashboard 相关的类型定义
 */

// 系统信息
export interface SystemInfo {
  name: string;
  version: string;
  backend: string;
  frontend: string;
  startTime: string;
}

// 关键指标
export interface Metric {
  label: string;
  value: string;
  icon: string;
  color: string;
}

// 技术栈项
export interface TechStackItem {
  category: "前端" | "后端" | "其他";
  name: string;
  version: string;
  description: string;
}

// 更新记录项
export interface ChangelogItem {
  date: string;
  title: string;
  desc: string;
  type: "primary" | "success" | "warning" | "danger";
}

// 未来计划项
export interface RoadmapItem {
  id: number;
  feature: string;
  category: "功能" | "安全" | "核心" | "优化";
  priority: number; // 1-5
  status: "规划中" | "开发中" | "已完成" | "暂停";
}

// 图表数据 - 分类分布
export interface CategoryChartData {
  name: string;
  value: number;
}

// 图表数据 - 趋势数据
export interface TrendChartData {
  month: string;
  count: number;
}

// Dashboard 仪表盘数据（完整）
export interface DashboardData {
  systemInfo: SystemInfo;
  metrics: Metric[];
  techStack: TechStackItem[];
  changelog: ChangelogItem[];
  roadmap: RoadmapItem[];
  categoryChart: CategoryChartData[];
  trendChart: TrendChartData[];
}

// 后端响应格式
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// Dashboard API 响应类型
export interface DashboardResponse extends ApiResponse<DashboardData> {}

// 分页参数
export interface PageParams {
  page: number;
  limit: number;
  [key: string]: any;
}

// 分页响应
export interface PageResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Chart 配置选项
export interface ChartOptions {
  title?: string;
  showLegend?: boolean;
  showTooltip?: boolean;
  colorScheme?: string[];
  [key: string]: any;
}
