<template>
  <div class="ai-chat-page">
    <header class="chat-header">
      <div class="assistant-identity">
        <div class="assistant-mark">
          <el-icon :size="22"><Cpu /></el-icon>
        </div>
        <div>
          <h1>AI 助手</h1>
          <p><span class="status-dot" />随时为你解答问题</p>
        </div>
      </div>

      <el-tooltip content="清空当前对话" placement="bottom">
        <el-button
          class="clear-button"
          :icon="Delete"
          circle
          :disabled="loading || messages.length === 0"
          aria-label="清空当前对话"
          @click="clearConversation"
        />
      </el-tooltip>
    </header>

    <main ref="messageAreaRef" class="message-area">
      <div v-if="messages.length === 0" class="empty-state">
        <div class="empty-symbol">
          <el-icon :size="32"><MagicStick /></el-icon>
        </div>
        <h2>今天想了解什么？</h2>
        <p>选择一个问题，或直接在下方输入。</p>

        <div class="suggestion-grid">
          <button
            v-for="suggestion in suggestions"
            :key="suggestion"
            type="button"
            class="suggestion-item"
            @click="useSuggestion(suggestion)"
          >
            <el-icon><ChatLineRound /></el-icon>
            <span>{{ suggestion }}</span>
          </button>
        </div>
      </div>

      <div v-else class="conversation" aria-live="polite">
        <div
          v-for="(message, index) in messages"
          :key="index"
          class="message-row"
          :class="`is-${message.role}`"
        >
          <div class="message-avatar">
            <el-icon>
              <Cpu v-if="message.role === 'assistant'" />
              <UserFilled v-else />
            </el-icon>
          </div>
          <div class="message-content">
            <span class="message-author">{{ message.role === 'assistant' ? 'AI 助手' : '你' }}</span>
            <div class="message-bubble">{{ message.content }}</div>
          </div>
        </div>

        <div v-if="loading" class="message-row is-assistant">
          <div class="message-avatar"><el-icon><Cpu /></el-icon></div>
          <div class="message-content">
            <span class="message-author">AI 助手</span>
            <div class="message-bubble typing-indicator" aria-label="AI 正在思考">
              <span /><span /><span />
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="composer-area">
      <div class="composer" :class="{ 'is-focused': composerFocused }">
        <el-input
          v-model="question"
          type="textarea"
          :autosize="{ minRows: 1, maxRows: 5 }"
          resize="none"
          maxlength="8000"
          placeholder="输入你的问题..."
          :disabled="loading"
          aria-label="聊天问题"
          @focus="composerFocused = true"
          @blur="composerFocused = false"
          @keydown.enter.exact.prevent="submitQuestion"
        />
        <el-tooltip content="发送" placement="top">
          <el-button
            type="primary"
            class="send-button"
            :icon="Promotion"
            circle
            :loading="loading"
            :disabled="!question.trim()"
            aria-label="发送问题"
            @click="submitQuestion"
          />
        </el-tooltip>
      </div>
      <p class="composer-note">AI 生成内容可能存在错误，请核对重要信息。</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  ChatLineRound,
  Cpu,
  Delete,
  MagicStick,
  Promotion,
  UserFilled
} from '@element-plus/icons-vue';
import { sendAiChat, type AiChatMessage } from '@/api/ai/chat';

defineOptions({ name: 'AiChatPage' });

const MAX_CONTEXT_MESSAGES = 30;
const suggestions = [
  '帮我梳理一个工作计划',
  '解释一个技术概念',
  '优化一段中文表达',
  '总结一份会议纪要'
];

const messages = ref<AiChatMessage[]>([]);
const question = ref('');
const loading = ref(false);
const composerFocused = ref(false);
const messageAreaRef = ref<HTMLElement>();

function useSuggestion(suggestion: string) {
  question.value = suggestion;
  void submitQuestion();
}

async function submitQuestion() {
  const content = question.value.trim();
  if (!content || loading.value) {
    return;
  }

  messages.value.push({ role: 'user', content });
  question.value = '';
  loading.value = true;
  await scrollToLatest();

  try {
    const context = messages.value.slice(-MAX_CONTEXT_MESSAGES);
    const response = await sendAiChat(context);
    messages.value.push({ role: 'assistant', content: response.answer });
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message || error?.message || 'AI 暂时无法回答，请稍后重试';
    ElMessage.error(errorMessage);
  } finally {
    loading.value = false;
    await scrollToLatest();
  }
}

async function clearConversation() {
  try {
    await ElMessageBox.confirm('确定清空当前对话吗？', '清空对话', {
      confirmButtonText: '清空',
      cancelButtonText: '取消',
      type: 'warning'
    });
    messages.value = [];
    question.value = '';
  } catch {
    // 用户取消时保留当前对话。
  }
}

async function scrollToLatest() {
  await nextTick();
  const area = messageAreaRef.value;
  if (area) {
    area.scrollTo({ top: area.scrollHeight, behavior: 'smooth' });
  }
}
</script>

<style scoped>
.ai-chat-page {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: calc(100vh - 168px);
  min-height: 520px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 74px;
  padding: 12px 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
}

.assistant-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.assistant-mark,
.empty-symbol {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: #ffffff;
  background: #2563eb;
}

.assistant-mark {
  width: 42px;
  height: 42px;
  border-radius: 8px;
}

.assistant-identity h1 {
  margin: 0;
  color: #111827;
  font-size: 17px;
  line-height: 24px;
  letter-spacing: 0;
}

.assistant-identity p {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 2px 0 0;
  color: #6b7280;
  font-size: 12px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #16a34a;
}

.clear-button {
  width: 36px;
  height: 36px;
}

.message-area {
  min-height: 0;
  overflow-y: auto;
  background: #f8fafc;
  scrollbar-gutter: stable;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  padding: 32px 24px;
  text-align: center;
}

.empty-symbol {
  width: 58px;
  height: 58px;
  margin-bottom: 18px;
  border-radius: 8px;
}

.empty-state h2 {
  margin: 0;
  color: #111827;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: 0;
}

.empty-state > p {
  margin: 8px 0 24px;
  color: #6b7280;
  font-size: 14px;
}

.suggestion-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  width: min(100%, 620px);
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 11px 14px;
  color: #374151;
  font: inherit;
  text-align: left;
  border: 1px solid #dbe2ea;
  border-radius: 7px;
  background: #ffffff;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.suggestion-item:hover {
  color: #1d4ed8;
  border-color: #93b4f4;
  background: #f8fbff;
}

.suggestion-item .el-icon {
  flex: 0 0 auto;
  color: #2563eb;
}

.suggestion-item span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.conversation {
  width: min(100%, 900px);
  margin: 0 auto;
  padding: 26px 24px 36px;
}

.message-row {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  margin-bottom: 24px;
}

.message-row.is-user {
  flex-direction: row-reverse;
}

.message-avatar {
  display: grid;
  place-items: center;
  flex: 0 0 34px;
  width: 34px;
  height: 34px;
  color: #ffffff;
  border-radius: 7px;
  background: #2563eb;
}

.is-user .message-avatar {
  background: #374151;
}

.message-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: min(76%, 680px);
  min-width: 0;
}

.is-user .message-content {
  align-items: flex-end;
}

.message-author {
  margin: 0 2px 6px;
  color: #6b7280;
  font-size: 12px;
}

.message-bubble {
  padding: 11px 14px;
  color: #1f2937;
  font-size: 14px;
  line-height: 1.75;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border: 1px solid #e2e8f0;
  border-radius: 3px 8px 8px 8px;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.is-user .message-bubble {
  color: #ffffff;
  border-color: #2563eb;
  border-radius: 8px 3px 8px 8px;
  background: #2563eb;
}

.typing-indicator {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 52px;
  min-height: 22px;
}

.typing-indicator span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #94a3b8;
  animation: typing 1.15s infinite ease-in-out;
}

.typing-indicator span:nth-child(2) {
  animation-delay: 0.14s;
}

.typing-indicator span:nth-child(3) {
  animation-delay: 0.28s;
}

.composer-area {
  padding: 14px 20px 12px;
  border-top: 1px solid #e5e7eb;
  background: #ffffff;
}

.composer {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  width: min(100%, 900px);
  min-height: 48px;
  margin: 0 auto;
  padding: 7px 7px 7px 13px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #ffffff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.composer.is-focused {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.composer :deep(.el-textarea__inner) {
  min-height: 32px !important;
  padding: 5px 0;
  line-height: 22px;
  border: 0;
  box-shadow: none;
}

.send-button {
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
}

.composer-note {
  margin: 7px auto 0;
  color: #9ca3af;
  font-size: 11px;
  text-align: center;
}

@keyframes typing {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
  30% { transform: translateY(-3px); opacity: 1; }
}

@media (max-width: 700px) {
  .ai-chat-page {
    height: calc(100vh - 146px);
    min-height: 460px;
    border-right: 0;
    border-left: 0;
    border-radius: 0;
  }

  .chat-header,
  .composer-area {
    padding-right: 14px;
    padding-left: 14px;
  }

  .empty-state {
    justify-content: flex-start;
    padding-top: 48px;
  }

  .empty-state h2 {
    font-size: 21px;
  }

  .suggestion-grid {
    grid-template-columns: 1fr;
  }

  .conversation {
    padding: 20px 14px 28px;
  }

  .message-content {
    max-width: calc(100% - 48px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .typing-indicator span {
    animation: none;
  }
}
</style>
