<template>
  <el-dialog
    v-model="visible"
    title="选择图标"
    width="760px"
    append-to-body
    :close-on-click-modal="false"
    @opened="handleOpened"
  >
    <div class="icon-picker-toolbar">
      <el-input
        ref="keywordInputRef"
        v-model="keyword"
        clearable
        placeholder="搜索图标名称"
        class="icon-search"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
      <span class="icon-count">共 {{ filteredIcons.length }} 个图标</span>
    </div>

    <div v-if="filteredIcons.length" class="icon-grid">
      <button
        v-for="icon in filteredIcons"
        :key="icon.name"
        type="button"
        class="icon-option"
        :class="{ active: selectedIcon === icon.name }"
        :title="icon.name"
        @click="selectedIcon = icon.name"
        @dblclick="confirm"
      >
        <el-icon :size="22">
          <component :is="icon.component" />
        </el-icon>
        <span>{{ icon.name }}</span>
      </button>
    </div>
    <el-empty v-else :image-size="72" description="未找到匹配的图标" />

    <template #footer>
      <div class="icon-picker-footer">
        <div class="selected-preview">
          <span>当前选择：</span>
          <el-icon v-if="selectedIcon">
            <component :is="selectedIcon" />
          </el-icon>
          <strong>{{ selectedIcon || '未选择' }}</strong>
        </div>
        <div class="footer-actions">
          <el-button :disabled="!selectedIcon" @click="clearSelection">清空</el-button>
          <el-button @click="visible = false">取消</el-button>
          <el-button type="primary" :disabled="!selectedIcon" @click="confirm">确定</el-button>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, type Component } from 'vue'
import type { InputInstance } from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

defineOptions({ name: 'IconPicker' })

type IconOption = {
  name: string
  component: Component
}

const emit = defineEmits<{
  select: [icon: string]
}>()

const visible = ref(false)
const keyword = ref('')
const selectedIcon = ref('')
const keywordInputRef = ref<InputInstance>()

const iconOptions = Object.entries(ElementPlusIconsVue).map(([name, component]) => ({
  name,
  component: component as Component,
})) satisfies IconOption[]

const filteredIcons = computed(() => {
  const query = keyword.value.trim().toLowerCase()
  if (!query) {
    return iconOptions
  }
  return iconOptions.filter((icon) => icon.name.toLowerCase().includes(query))
})

function open(icon?: string) {
  selectedIcon.value = icon || ''
  keyword.value = ''
  visible.value = true
}

async function handleOpened() {
  await nextTick()
  keywordInputRef.value?.focus()
}

function clearSelection() {
  selectedIcon.value = ''
  emit('select', '')
  visible.value = false
}

function confirm() {
  if (!selectedIcon.value) {
    return
  }
  emit('select', selectedIcon.value)
  visible.value = false
}

defineExpose({ open })
</script>

<style scoped>
.icon-picker-toolbar {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.icon-search {
  flex: 1;
}

.icon-count {
  flex: none;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 8px;
  max-height: 430px;
  overflow-y: auto;
  padding: 2px;
}

.icon-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 68px;
  padding: 8px 5px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 7px;
  color: var(--el-text-color-regular);
  background: var(--el-bg-color);
  cursor: pointer;
  transition:
    border-color 0.15s,
    color 0.15s,
    background-color 0.15s;
}

.icon-option:hover {
  border-color: var(--el-color-primary-light-5);
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

.icon-option.active {
  border-color: var(--el-color-primary);
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  box-shadow: 0 0 0 1px var(--el-color-primary) inset;
}

.icon-option span {
  width: 100%;
  overflow: hidden;
  font-size: 12px;
  line-height: 1;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.icon-picker-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.selected-preview {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.selected-preview strong {
  overflow: hidden;
  color: var(--el-text-color-primary);
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.footer-actions {
  display: flex;
  flex: none;
}

@media (max-width: 640px) {
  .icon-picker-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .footer-actions {
    justify-content: flex-end;
  }
}
</style>
