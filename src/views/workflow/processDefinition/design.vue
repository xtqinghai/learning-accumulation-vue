<template>
  <div ref="container" class="w-full h-[calc(100vh-88px)]">
    <iframe ref="iframe" :src="iframeUrl" frameborder="0" height="100%" style="height: 100%; width: inherit"></iframe>
  </div>
</template>

<script setup name="WarmFlow" lang="ts">
import { onMounted } from 'vue';
import { getToken } from '@/utils/auth';

const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const iframeUrl = ref('');
const warmFlowBaseUrl = import.meta.env.VITE_WARM_FLOW_BASE || '/warm-flow-ui';

const iframeLoaded = () => {
  window.onmessage = (event) => {
    switch (event.data.method) {
      case 'close':
        close();
        break;
      default:
        break;
    }
  };
};

const open = async (definitionId: string | number | undefined, disabled?: boolean) => {
  const params = new URLSearchParams({
    id: String(definitionId ?? ''),
    onlyDesignShow: 'true'
  });
  const token = getToken();
  if (token) {
    params.set('Authorization', `Bearer ${token}`);
  }
  if (import.meta.env.VITE_APP_CLIENT_ID) {
    params.set('clientid', import.meta.env.VITE_APP_CLIENT_ID);
  }
  iframeUrl.value = `${warmFlowBaseUrl}/index.html?${params.toString()}`;
};

function close() {
  const obj = { path: '/workflow/processDefinition', query: { activeName: proxy.$route.query.activeName } };
  proxy.$tab.closeOpenPage(obj);
}

onMounted(() => {
  iframeLoaded();
  open(proxy.$route.query.definitionId as string | number | undefined, proxy.$route.query.disabled as boolean | undefined);
});
/**
 * 对外暴露子组件方法
 */
defineExpose({
  open
});
</script>
