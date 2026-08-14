import request from '@/utils/request';

export type AiChatRole = 'user' | 'assistant';

export interface AiChatMessage {
  role: AiChatRole;
  content: string;
}

export interface AiChatRequest {
  messages: AiChatMessage[];
}

export interface AiChatResponse {
  answer: string;
  model: string;
}

export function sendAiChat(messages: AiChatMessage[]) {
  return request.post<AiChatRequest, AiChatResponse>(
    '/ai/chat',
    { messages },
    { timeout: 120000 }
  );
}
