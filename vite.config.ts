import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  server: {
    // 主机地址
    host: "0.0.0.0",
    // 端口号
    port: 5173,
    // 是否自动在浏览器中打开
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  },
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    // 自动导入（ElMessage / ElNotification / useRoute / useStore 等）
    AutoImport({
      resolvers: [ElementPlusResolver()],
      dts: 'src/auto-imports.d.ts', // 自动生成类型声明
      eslintrc: {
        enabled: true, // 解决 eslint 未使用变量报错
        filepath: './.eslintrc-auto-import.json',
        globalsPropValue: true,
      },
    }),

    // 自动注册组件（<el-button /> 等）
    Components({
      resolvers: [ElementPlusResolver()],
      dts: 'src/components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
    // 额外：确保 SVG 被正确处理（Vite 内置支持，无需额外 loader）
    assetsInclude: ['**/*.svg']
  },
});
