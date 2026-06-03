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
import { listDictData } from '@/api/system/dict'
import { ElMessage } from 'element-plus'

interface Props {
  modelValue?: string | number | null
  code: string
  placeholder?: string
  clearable?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '请选择',
  clearable: true,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | null]
  'change': [value: string | number | null]
}>()

const selectedValue = ref<string | number | null>(null)
const dictOptions = ref<{ label: string; value: string | number }[]>([])

const loadDictOptions = async () => {
  try {
    const response = await listDictData(props.code)
    dictOptions.value = response.map((item) => ({
      label: item.label || item.name,
      value: String(item.value || item.code) // 统一成字符串
    }))

    // 数据加载完成后再赋值，保证能匹配
    if (props.modelValue != null) {
      selectedValue.value = String(props.modelValue)
    }
  } catch (error) {
    console.error('获取字典数据失败:', error)
    ElMessage.error('获取字典数据失败')
  }
}

const handleChange = (value: string | number | null) => {
  emit('update:modelValue', value)
  emit('change', value)
}

// 监听外部值变化，在字典加载完成后再更新
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue != null && dictOptions.value.length > 0) {
      selectedValue.value = String(newValue)
    }
  }
)

onMounted(() => {
  loadDictOptions()
})
</script>
