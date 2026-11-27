# h-boot-admin

[English](README.en.md) | 简体中文

`h-boot-admin` 是 [learning-accumulation](https://gitee.com/438704315/learning-accumulation) 的 Vue 3 管理端，提供动态菜单、权限管理、工作流、知识库、AI 助手、文件中心和家庭相册等交互界面。

> 项目处于积极开发阶段。生产部署前，请结合后端的[生产就绪检查清单](https://gitee.com/438704315/learning-accumulation/blob/master/docs/production-readiness-checklist.md)完成安全与发布评估。

## 已实现功能

- 登录认证、动态菜单和后端权限驱动路由。
- 用户、角色、菜单、部门、岗位和字典管理。
- 流程分类、流程定义、流程设计、实例和任务办理。
- AI 助手与 Markdown 知识库工作台。
- 文件管理、批量上传、CMS 内容和系统日志。
- 相册、图片和视频管理。
- 数据表代码生成配置、预览和下载。
- 基于 Element Plus 的响应式管理后台布局。

## 技术栈

| 分类 | 技术 |
| --- | --- |
| 框架 | Vue 3.5、TypeScript 5.9 |
| 构建 | Vite / Rolldown |
| UI | Element Plus 2.12 |
| 状态与路由 | Pinia 3、Vue Router 4 |
| HTTP | Axios |
| 编辑器 | WangEditor、CodeMirror |
| 可视化 | ECharts 6 |
| 质量工具 | ESLint、Oxlint、Prettier、vue-tsc |

准确版本以 [package.json](package.json) 为准。

## 环境要求

- Node.js `^20.19.0` 或 `>=22.12.0`
- npm
- 已启动的 [learning-accumulation 后端](https://gitee.com/438704315/learning-accumulation)

## 快速开始

```bash
git clone https://gitee.com/438704315/learning-accumulation-vue.git
cd learning-accumulation-vue
npm install
npm run dev
```

访问 `http://localhost:5173`。开发服务器默认把以下请求代理到 `http://localhost:8080`：

- `/api`
- `/warm-flow`
- `/warm-flow-ui`

如后端地址不同，请修改 [vite.config.ts](vite.config.ts) 中的代理目标。

## 常用命令

```bash
# 开发服务器
npm run dev

# 类型检查并构建生产产物
npm run build

# 代码检查并自动修复
npm run lint

# 本地预览生产构建
npm run preview
```

## 目录结构

```text
src/
├── api/          # 后端接口封装与类型
├── assets/       # 全局样式和静态资源
├── components/   # 通用组件与工作流组件
├── layout/       # 管理后台布局
├── router/       # 静态路由、动态路由和守卫
├── store/        # Pinia 状态
├── utils/        # 请求、菜单路由和工具函数
└── views/        # 业务页面
```

## 开发约定

- 新页面通过后端菜单数据注册动态路由；固定入口才放入静态路由。
- API 请求统一放在 `src/api`，并为请求参数和响应补充 TypeScript 类型。
- 提交前至少运行 `npm run build`；涉及格式或规则调整时同时运行 `npm run lint`。
- 不要提交真实账号、Token、生产接口地址或其他敏感配置。

## 维护记录与计划

项目自 2025 年 12 月开始公开维护，已逐步完成系统管理、日志、文件、CMS、工作流、AI、知识库和相册页面。后续重点是收敛历史类型问题、补充关键页面回归测试、优化构建体积，并完善移动端与无障碍体验。

## 参与贡献

1. Fork 仓库并从 `master` 创建功能分支。
2. 保持改动聚焦，遵循现有组件和接口组织方式。
3. 提交前运行构建和代码检查。
4. 在 Pull Request 中说明页面变化、验证方式；视觉改动建议附截图。

## 许可证

本项目基于 [Apache License 2.0](LICENSE) 开源。
