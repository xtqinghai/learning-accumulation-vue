import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus';
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css';

import App from './App.vue'
import router from './router'
// 权限指令
import permission from './directives/permission';

const app = createApp(App)

// 全局注册 ElMessage
app.config.globalProperties.$message = ElMessage;

// 全局注册所有图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(createPinia())
app.use(router)
// 权限指令
app.directive('perm', permission);
app.use(ElementPlus); // ✅ 全局注册 Element Plus
app.mount('#app')
