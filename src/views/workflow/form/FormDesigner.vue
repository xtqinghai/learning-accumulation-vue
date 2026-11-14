<template>
  <div class="form-designer-shell">
    <div class="design-toolbar">
      <div class="toolbar-title">
        <span>{{ form?.formName || '动态表单设计' }}</span>
        <el-tag v-if="form?.version" size="small">V{{ form.version }}</el-tag>
        <el-tag :type="form?.isPublish === 1 ? 'success' : 'info'" size="small">
          {{ form?.isPublish === 1 ? '已发布' : '未发布' }}
        </el-tag>
      </div>
      <div class="toolbar-actions">
        <el-button v-if="!readonly" type="primary" icon="Check" :loading="saving" @click="handleSave">保存</el-button>
        <el-button icon="Close" @click="emit('close')">关闭</el-button>
      </div>
    </div>
    <div v-loading="loading" class="designer-box">
      <FcDesigner v-if="!readonly" ref="designerRef" height="100%" />
      <el-scrollbar v-else class="readonly-preview">
        <div class="preview-paper">
          <DynamicForm :rule="previewRule" :option="previewOption" disabled />
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script setup lang="ts">
import FcDesigner from '@form-create/designer';
import { getForm, updateForm } from '@/api/workflow/form';
import type { FlwFormVO } from '@/api/workflow/form/types';
import DynamicForm from '@/components/Process/DynamicForm.vue';

defineOptions({ name: 'WorkflowFormDesigner' });

const props = withDefaults(
  defineProps<{
    formId: string | number;
    readonly?: boolean;
  }>(),
  {
    readonly: false
  }
);

const emit = defineEmits<{
  (e: 'saved', value: FlwFormVO): void;
  (e: 'close'): void;
}>();

const proxy = getCurrentInstance()?.proxy as any;
const designerRef = ref<InstanceType<typeof FcDesigner>>();
const loading = ref(false);
const saving = ref(false);
const form = ref<FlwFormVO>();
const previewRule = ref<any[]>([]);
const previewOption = ref<Record<string, any>>({});

const parseContent = (content?: string) => {
  if (!content) {
    return { rule: [], option: {} };
  }
  try {
    const parsed = JSON.parse(content);
    return {
      rule: Array.isArray(parsed.rule) ? parsed.rule : [],
      option: parsed.option || {}
    };
  } catch {
    return { rule: [], option: {} };
  }
};

const loadForm = async () => {
  if (!props.formId) {
    proxy?.$modal.msgError('缺少表单ID');
    return;
  }
  loading.value = true;
  try {
    const res = await getForm(props.formId);
    form.value = res.data;
    await nextTick();
    const content = parseContent(res.data?.formContent);
    previewRule.value = content.rule;
    previewOption.value = content.option;
    if (!props.readonly) {
      await nextTick();
      designerRef.value?.setRule(content.rule);
      designerRef.value?.setOption(content.option);
    }
  } finally {
    loading.value = false;
  }
};

const handleSave = async () => {
  if (props.readonly || !form.value?.id || !designerRef.value) {
    return;
  }
  saving.value = true;
  try {
    const rule = designerRef.value.getRule();
    const option = designerRef.value.getOption();
    const nextForm = {
      ...form.value,
      formContent: JSON.stringify({ rule, option })
    };
    await updateForm(nextForm);
    form.value = nextForm;
    proxy?.$modal.msgSuccess('保存成功');
    emit('saved', nextForm);
  } finally {
    saving.value = false;
  }
};

watch(
  () => props.formId,
  () => nextTick(loadForm)
);

onMounted(loadForm);
</script>

<style scoped>
.form-designer-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 520px;
  padding: 12px;
  background: #fff;
}

.design-toolbar {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 46px;
  padding: 0 4px 10px;
}

.toolbar-title {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 600;
}

.toolbar-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
}

.designer-box {
  flex: 1 1 auto;
  min-height: 0;
}

.readonly-preview {
  height: 100%;
  background: #f5f7fa;
}

.preview-paper {
  width: min(860px, calc(100% - 48px));
  min-height: calc(100% - 48px);
  margin: 24px auto;
  padding: 28px;
  background: #fff;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  box-shadow: 0 2px 12px rgb(0 0 0 / 6%);
}
</style>
