<template>
  <el-select
    v-model="selectedValue"
    :placeholder="placeholder"
    :clearable="clearable"
    :disabled="disabled"
    @change="handleChange"
  >
    <el-option
      v-for="item in dictOptions"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-select>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import {
  listDictData,
} from '@/api/sys/dict.ts'

// 定义 props
interface Props {
  modelValue?: string | number | null
  code: string // 字典类型编码，如 'CMS_TYPE'
  placeholder?: string
  clearable?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '请选择',
  clearable: true,
  disabled: false
})

// 定义 emits
const emit = defineEmits<{
  'update:modelValue': [value: string | number | null]
  'change': [value: string | number | null]
}>()

// 响应式数据
const selectedValue = ref<string | number | null>(props.modelValue)
const dictOptions = ref<{ label: string; value: string | number }[]>([])

// 获取字典数据
const loadDictOptions = async () => {
  try {
    // 这里需要调用获取字典数据的 API
    // 假设有一个字典 API 服务
    const response = await listDictData(props.code)
    dictOptions.value = response.map((item) => ({
      label: item.label || item.name,
      value: item.value || item.code
    }))
  } catch (error) {
    console.error('获取字典数据失败:', error)
  }
}

// 处理值变化
const handleChange = (value: string | number | null) => {
  emit('update:modelValue', value)
  emit('change', value)
}

// 监听外部值变化
watch(() => props.modelValue, (newValue) => {
  selectedValue.value = newValue
})

// 监听选择值变化
watch(selectedValue, (newValue) => {
  if (newValue !== props.modelValue) {
    emit('update:modelValue', newValue)
  }
})

onMounted(() => {
  loadDictOptions()
})
</script>
