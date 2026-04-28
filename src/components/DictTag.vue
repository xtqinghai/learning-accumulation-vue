<template>
  <el-tag v-if="matched?.elTagType || matched?.elTagClass" :type="matched?.elTagType" :class="matched?.elTagClass">
    {{ displayLabel }}
  </el-tag>
  <span v-else>{{ displayLabel }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  options?: DictDataOption[];
  value?: string | number | null | undefined;
}

const props = defineProps<Props>();

const matched = computed(() =>
  (props.options || []).find((item) => String(item.value) === String(props.value ?? ''))
);

const displayLabel = computed(() => matched.value?.label || props.value || '-');
</script>
