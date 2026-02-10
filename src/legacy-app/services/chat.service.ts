import api from './api';
import type { ChatSession, ChatMessage } from '../types';

interface SendMessageResponse {
  sessionId: string;
  message: ChatMessage;
}

class ChatService {
  async getOrCreateSession(loanId: string, userId: string): Promise<ChatSession> {
    const response = await api.post<ChatSession>('/chat/session', { loanId, userId });
    return response.data;
  }

  async sendMessage(sessionId: string, content: string, loanId: string): Promise<SendMessageResponse> {
    const response = await api.post<SendMessageResponse>('/chat/message', {
      sessionId,
      content,
      loanId,
    });
    return response.data;
  }

  async getSessionHistory(sessionId: string): Promise<ChatMessage[]> {
    const response = await api.get<ChatMessage[]>(`/chat/session/${sessionId}/messages`);
    return response.data;
  }

  // For streaming responses
  async sendMessageStream(
    sessionId: string,
    content: string,
    loanId: string,
    onChunk: (chunk: string) => void,
    onComplete: (message: ChatMessage) => void,
    onError: (error: Error) => void
  ): Promise<void> {
    const token = localStorage.getItem('accessToken');
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

    try {
      const response = await fetch(`${baseUrl}/chat/message/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sessionId, content, loanId }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No reader available');
      }

      const decoder = new TextDecoder();
      let fullContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter((line) => line.startsWith('data: '));

        for (const line of lines) {
          const data = line.replace('data: ', '');
          if (data === '[DONE]') {
            const message: ChatMessage = {
              id: Date.now().toString(),
              role: 'assistant',
              content: fullContent,
              timestamp: new Date().toISOString(),
            };
            onComplete(message);
            return;
          }

          try {
            const parsed = JSON.parse(data);
            if (parsed.content) {
              fullContent += parsed.content;
              onChunk(parsed.content);
            }
          } catch {
            // Skip invalid JSON
          }
        }
      }
    } catch (error) {
      onError(error as Error);
    }
  }
}

export const chatService = new ChatService();
