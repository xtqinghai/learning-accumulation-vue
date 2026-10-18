<template>
  <div class="design-page">
    <button type="button" class="back-button" @click="close">
      返回流程定义
    </button>
    <iframe
      ref="iframe"
      :src="iframeUrl"
      frameborder="0"
      class="design-iframe"
      allowfullscreen
    />
  </div>
</template>

<script setup lang="ts">
import { syncWarmFlowToken } from '@/utils/auth';

defineOptions({ name: 'WorkflowDefinitionDesigner' });

const proxy = getCurrentInstance()!.proxy as any;
const iframeUrl = ref('');
const warmFlowBaseUrl = import.meta.env.VITE_WARM_FLOW_BASE || '/warm-flow-ui';

function handleMessage(event: MessageEvent) {
  if (event.data?.method === 'close') {
    close();
  }
}

function open(definitionId: string | number | undefined, disabled?: boolean) {
  const bearerToken = syncWarmFlowToken();
  const params = new URLSearchParams({
    id: String(definitionId ?? ''),
    onlyDesignShow: 'true',
    disabled: String(Boolean(disabled)),
    t: String(Date.now())
  });

  if (bearerToken) {
    params.set('Authorization', bearerToken);
  }
  if (import.meta.env.VITE_APP_CLIENT_ID) {
    params.set('clientid', import.meta.env.VITE_APP_CLIENT_ID);
  }

  iframeUrl.value = `${warmFlowBaseUrl}/index.html?${params.toString()}`;
}

function close() {
  const returnPath = proxy.$route.query.returnPath as string | undefined;
  proxy.$tab.closePage(proxy.$route);
  if (returnPath) {
    proxy.$router.push(returnPath);
    return;
  }
  if (window.history.length > 1) {
    proxy.$router.back();
    return;
  }
  proxy.$router.replace({
    path: '/processDefinition',
    query: { activeName: proxy.$route.query.activeName }
  });
}

onMounted(() => {
  window.addEventListener('message', handleMessage);
  open(
    proxy.$route.query.definitionId as string | number | undefined,
    proxy.$route.query.disabled === 'true'
  );
});

onBeforeUnmount(() => {
  window.removeEventListener('message', handleMessage);
});

defineExpose({
  open
});
</script>

<style scoped>
.design-page {
  position: relative;
  width: 100%;
  height: calc(100vh - 84px);
  min-height: 720px;
  overflow: hidden;
  background: #f8fafc;
  border-radius: 12px;
}

.design-iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: none;
  background: #ffffff;
}

.back-button {
  position: absolute;
  top: 16px;
  left: 18px;
  z-index: 10;
  min-height: 36px;
  padding: 0 14px;
  border: 1px solid rgba(37, 99, 235, 0.18);
  border-radius: 10px;
  color: #1d4ed8;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  cursor: pointer;
}

.back-button:hover {
  background: #eff6ff;
}
</style>
