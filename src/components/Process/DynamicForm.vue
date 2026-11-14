<template>
  <div v-loading="loading" class="dynamic-form">
    <el-empty v-if="!loading && !rule.length" description="未配置动态表单" />
    <FormCreate v-else v-model:api="formCreateApi" v-model="formModel" :rule="formRule" :option="formOption" :disabled="disabled" />
  </div>
</template>

<script setup lang="ts">
import type { Api, Rule, Options } from '@form-create/element-ui';

defineOptions({ name: 'DynamicForm' });

const props = defineProps<{
  rule?: Rule[] | null;
  option?: Options | null;
  disabled?: boolean;
  formData?: Record<string, any>;
}>();

const emit = defineEmits<{
  (e: 'update:formData', value: Record<string, any>): void;
}>();

const loading = ref(false);
const formCreateApi = ref<Api>();
const formModel = ref<Record<string, any>>({});

const localRule = computed(() => props.rule || []);
const localOption = computed<Options>(() => ({
  submitBtn: false,
  resetBtn: false,
  disabled: props.disabled,
  ...(props.option || {})
}));

const formRule = computed(() => localRule.value);
const formOption = computed(() => localOption.value);

watch(
  () => props.formData,
  (value) => {
    if (value && formCreateApi.value) {
      formCreateApi.value.coverValue({ ...value });
    }
  },
  { deep: true }
);

watch(formCreateApi, (api) => {
  if (api && props.formData) {
    api.coverValue({ ...props.formData });
  }
});

watch(
  formModel,
  (value) => {
    emit('update:formData', { ...value });
  },
  { deep: true }
);

const getFormData = async (validate = true) => {
  if (!formCreateApi.value) {
    return {};
  }
  if (validate) {
    await formCreateApi.value.validate();
  }
  return formCreateApi.value.formData();
};

defineExpose({ getFormData, api: formCreateApi });
</script>

<style scoped>
.dynamic-form {
  width: 100%;
}
</style>
