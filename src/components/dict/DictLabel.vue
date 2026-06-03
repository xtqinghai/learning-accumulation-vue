<template>
  <span>{{ displayText }}</span>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import {
  listDictData,
} from '@/api/system/dict'

interface Props {
  modelValue?: string | number
  code: string
}

const props = defineProps<Props>()

const displayText = ref('')

const getDictLabel = async () => {
  if (props.modelValue === undefined || props.modelValue === null || !props.code) {
    displayText.value = ''
    return
  }

  try {
    const options = await listDictData(props.code)
    const option = options.find((item) => item.value == props.modelValue)
    displayText.value = option ? option.label : ''
  } catch (error) {
    console.error('获取字典标签失败:', error)
    displayText.value = props.modelValue.toString()
  }
}

watch(() => props.modelValue, () => {
  getDictLabel()
})

watch(() => props.code, () => {
  getDictLabel()
})

onMounted(() => {
  getDictLabel()
})
</script>
