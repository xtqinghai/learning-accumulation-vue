# learning-accumulation-admin

English | [简体中文](README.md)

`learning-accumulation-admin` is the Vue 3 administration client for [learning-accumulation](https://gitee.com/438704315/learning-accumulation). It provides interfaces for dynamic menus, RBAC, workflow, the knowledge base, AI chat, file management, and photo albums.

> The project is under active development. Review the backend [production readiness checklist](https://gitee.com/438704315/learning-accumulation/blob/master/docs/production-readiness-checklist.md) before production deployment.

## Features

- Authentication, dynamic menus, and backend-driven routes.
- User, role, menu, department, post, and dictionary management.
- Workflow categories, definitions, visual design, instances, and tasks.
- AI assistant and Markdown knowledge workspace.
- File management, batch upload, CMS content, and system logs.
- Album, image, and video management.
- Code-generator configuration, preview, and download.
- Responsive administration layout based on Element Plus.

## Technology

| Area | Stack |
| --- | --- |
| Framework | Vue 3.5, TypeScript 5.9 |
| Build | Vite / Rolldown |
| UI | Element Plus 2.12 |
| State and routing | Pinia 3, Vue Router 4 |
| HTTP | Axios |
| Editors | WangEditor, CodeMirror |
| Visualization | ECharts 6 |
| Quality | ESLint, Oxlint, Prettier, vue-tsc |

See [package.json](package.json) for exact versions.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm
- A running [learning-accumulation backend](https://gitee.com/438704315/learning-accumulation)

## Quick Start

```bash
git clone https://gitee.com/438704315/learning-accumulation-vue.git
cd learning-accumulation-vue
npm install
npm run dev
```

Open `http://localhost:5173`. The development server proxies `/api`, `/warm-flow`, and `/warm-flow-ui` to `http://localhost:8080`. Update the target in [vite.config.ts](vite.config.ts) if the backend runs elsewhere.

## Commands

```bash
npm run dev       # Development server
npm run build     # Type-check and production build
npm run lint      # Lint and automatically fix supported issues
npm run preview   # Preview the production build
```

## Layout

```text
src/
├── api/          # API clients and types
├── assets/       # Global styles and assets
├── components/   # Shared and workflow components
├── layout/       # Administration layout
├── router/       # Static routes, dynamic routes, and guards
├── store/        # Pinia stores
├── utils/        # Request, menu-route, and shared utilities
└── views/        # Feature pages
```

## Development Notes

- Register feature pages through backend menu data; reserve static routes for fixed entry points.
- Keep API calls in `src/api` and define TypeScript types for requests and responses.
- Run `npm run build` before submitting changes; also run `npm run lint` for formatting or rule-related work.
- Never commit real accounts, tokens, production endpoints, or other secrets.

## History and Roadmap

The project has been publicly maintained since December 2025. System administration, logging, files, CMS, workflow, AI, knowledge-base, and photo-album pages have been added incrementally. Current priorities include reducing historical type debt, adding critical UI regression tests, optimizing bundle size, and improving mobile and accessibility behavior.

## Contributing

1. Fork the repository and create a focused branch from `master`.
2. Follow the existing component and API organization.
3. Run the build and linters before submitting.
4. Describe the change and verification in the pull request; include screenshots for visual changes.

## License

Licensed under the [Apache License 2.0](LICENSE).
