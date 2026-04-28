<template>
  <div>
    <div style="height: 68vh" class="iframe-wrapper">
      <iframe :src="iframeUrl" style="width: 100%; height: 100%" frameborder="0" scrolling="no" class="custom-iframe" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { getToken } from '@/utils/auth';

const props = defineProps({
  insId: {
    type: [String, Number],
    default: null
  }
});

const iframeUrl = ref('');
const warmFlowBaseUrl = import.meta.env.VITE_WARM_FLOW_BASE || '/warm-flow-ui';

onMounted(() => {
  const params = new URLSearchParams({
    id: String(props.insId ?? ''),
    type: 'FlowChart',
    t: String(Date.now())
  });
  const token = getToken();
  if (token) {
    params.set('Authorization', `Bearer ${token}`);
  }
  if (import.meta.env.VITE_APP_CLIENT_ID) {
    params.set('clientid', import.meta.env.VITE_APP_CLIENT_ID);
  }
  iframeUrl.value = `${warmFlowBaseUrl}/index.html?${params.toString()}`;
});
</script>
<style scoped>
.iframe-wrapper {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.custom-iframe {
  width: 100%;
  border: none;
  background: transparent;
}
</style>
