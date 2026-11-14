<template>
  <div class="p-3 design-page">
    <el-card v-if="formId" shadow="never" class="design-card">
      <FormDesigner :form-id="formId" @close="goBack" />
    </el-card>
    <el-empty v-else description="缺少表单ID" />
  </div>
</template>

<script setup lang="ts">
import FormDesigner from '@/views/workflow/form/FormDesigner.vue';

defineOptions({ name: 'WorkflowFormDesign' });

const route = useRoute();
const proxy = getCurrentInstance()?.proxy as any;
const formId = computed(() => route.query.formId as string | undefined);

const goBack = () => {
  const returnPath = route.query.returnPath;
  if (returnPath) {
    proxy?.$router.push(String(returnPath));
    return;
  }
  proxy?.$router.back();
};
</script>

<style scoped>
.design-page {
  min-height: calc(100vh - 84px);
}

.design-card {
  height: calc(100vh - 110px);
  min-height: 560px;
}

.design-card :deep(.el-card__body) {
  height: 100%;
  padding: 0;
}
</style>
