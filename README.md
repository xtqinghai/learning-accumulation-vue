# h-admin-ui

该模板可帮助你快速上手基于 Vue 3 和 Vite 的开发工作。

## 推荐的 IDE 配置

[VS Code](https://code.visualstudio.com/) + [Vue (官方插件)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（同时请禁用 Vetur 插件）。

## 推荐的浏览器配置

- 基于 Chromium 内核的浏览器（Chrome、Edge、Brave 等）：
  - [Vue.js 开发者工具](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [在 Chrome 开发者工具中开启自定义对象格式化器](http://bit.ly/object-formatters)
- Firefox 浏览器：
  - [Vue.js 开发者工具](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [在 Firefox 开发者工具中开启自定义对象格式化器](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## TypeScript 中 .vue 文件导入的类型支持

TypeScript 默认无法处理 .vue 文件导入的类型信息，因此我们使用 `vue-tsc` 替代 `tsc` 命令行工具来进行类型检查。在编辑器中，你需要安装 [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) 插件，让 TypeScript 语言服务能够识别 .vue 文件的类型。

## 自定义配置

参考 [Vite 配置参考文档](https://vite.dev/config/)。

## 项目搭建

```sh
npm install

```

### 开发环境编译及热重载

```sh
npm run dev
```

### 生产环境类型检查、编译及代码压缩

```sh
npm run build
```

### 使用 ESLint 进行代码检查 [ESLint](https://eslint.org/)

```sh
npm run lint
```
