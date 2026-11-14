import './assets/main.css';

import { createApp, reactive } from 'vue';
import { createPinia } from 'pinia';
import ElementPlus, { ElMessage, ElMessageBox } from 'element-plus';
import FcDesigner from '@form-create/designer';
import Tres from '@tresjs/core';
import '@tresjs/core/dist/style.css';

import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import 'element-plus/dist/index.css';

import App from './App.vue';
import router from './router';
import permission from './directives/permission';
import type { DictDataRecord } from './api/system/dict';
import { addDateRange } from './utils/ruoyi';
import { listDictData } from './api/system/dict';
import { download as requestDownload } from './utils/request';
import { buildTabFullPath, TAB_CLOSE_EVENT } from './utils/tab';
import { startIdleSessionWatcher } from './utils/idle-session';

type DictMap = Record<string, DictDataOption[]>;

const app = createApp(App);
const dictCache = new Map<string, Promise<DictDataOption[]>>();

const dictFallbacks: DictMap = {
  sys_show_hide: [
    { label: '显示', value: '0', elTagType: 'primary' },
    { label: '隐藏', value: '1', elTagType: 'danger' }
  ],
  sys_normal_disable: [
    { label: '正常', value: '1', elTagType: 'success' },
    { label: '停用', value: '0', elTagType: 'danger' }
  ],
  wf_business_status: [
    { label: '已撤销', value: 'cancel', elTagType: 'danger' },
    { label: '草稿', value: 'draft', elTagType: 'info' },
    { label: '待审批', value: 'waiting', elTagType: 'warning' },
    { label: '已完成', value: 'finish', elTagType: 'success' },
    { label: '已作废', value: 'invalid', elTagType: 'danger' },
    { label: '已退回', value: 'back', elTagType: 'danger' },
    { label: '已终止', value: 'termination', elTagType: 'danger' }
  ],
  wf_task_status: [
    { label: '撤销', value: 'cancel', elTagType: 'danger' },
    { label: '通过', value: 'pass', elTagType: 'success' },
    { label: '待审批', value: 'waiting', elTagType: 'warning' },
    { label: '作废', value: 'invalid', elTagType: 'danger' },
    { label: '退回', value: 'back', elTagType: 'danger' },
    { label: '终止', value: 'termination', elTagType: 'danger' },
    { label: '转办', value: 'transfer', elTagType: 'primary' },
    { label: '委托', value: 'depute', elTagType: 'primary' },
    { label: '抄送', value: 'copy', elTagType: 'primary' },
    { label: '加签', value: 'sign', elTagType: 'primary' },
    { label: '减签', value: 'sign_off', elTagType: 'danger' },
    { label: '超时', value: 'timeout', elTagType: 'danger' }
  ]
};

function normalizeDictOptions(list: DictDataRecord[]): DictDataOption[] {
  return list.map((item) => ({
    label: String(item.label ?? ''),
    value: String(item.value ?? ''),
    elTagType: undefined,
    elTagClass: undefined
  }));
}

function getFallbackDict(type: string): DictDataOption[] {
  return dictFallbacks[type] ? [...dictFallbacks[type]] : [];
}

async function fetchDict(type: string): Promise<DictDataOption[]> {
  if (!dictCache.has(type)) {
    dictCache.set(
      type,
      listDictData(type)
        .then((response) => {
          const options = normalizeDictOptions(response);
          return options.length ? options : getFallbackDict(type);
        })
        .catch(() => getFallbackDict(type))
    );
  }
  return dictCache.get(type)!;
}

function useDict(...types: string[]) {
  const dicts = reactive<DictMap>({});
  types.forEach((type) => {
    dicts[type] = [];
    fetchDict(type).then((options) => {
      dicts[type] = options;
    });
  });
  return dicts;
}

const modal = {
  confirm(content: string) {
    return ElMessageBox.confirm(content, '系统提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
  },
  msgSuccess(content: string) {
    ElMessage.success(content);
  },
  msgWarning(content: string) {
    ElMessage.warning(content);
  },
  msgError(content: string) {
    ElMessage.error(content);
  }
};

const tab = {
  async closePage(route?: { path?: string; query?: Record<string, any> }) {
    const currentRoute = route || router.currentRoute.value;
    window.dispatchEvent(
      new CustomEvent(TAB_CLOSE_EVENT, {
        detail: {
          fullPath: buildTabFullPath(currentRoute)
        }
      })
    );
  },
  async closeOpenPage(target?: unknown) {
    await this.closePage();
    if (target) {
      await router.push(target as string);
      return;
    }
    if (window.history.length > 1) {
      router.back();
      return;
    }
    await router.push('/');
  }
};

app.config.globalProperties.$message = ElMessage;
app.config.globalProperties.$modal = modal;
app.config.globalProperties.$tab = tab;
app.config.globalProperties.useDict = useDict;
app.config.globalProperties.animate = {
  searchAnimate: {
    enter: '',
    leave: ''
  }
};
app.config.globalProperties.addDateRange = addDateRange;
app.config.globalProperties.download = (url: string, params?: Record<string, any>, fileName?: string) =>
  requestDownload({
    url,
    method: 'post',
    params,
    fileName
  });

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app.use(createPinia());
app.use(router);
app.use(ElementPlus, { locale: zhCn });
app.use(Tres);
app.use(FcDesigner);
app.use(FcDesigner.formCreate);
app.directive('perm', permission);
app.directive('hasPermi', permission);
startIdleSessionWatcher();

app.mount('#app');
