import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ChatMessage, ChatSession } from '../../types';
import { chatService } from '../../services/chat.service';

export interface ChatState {
  sessions: Record<string, ChatSession>;
  activeSessionId: string | null;
  isOpen: boolean;
  isLoading: boolean;
  isStreaming: boolean;
  error: string | null;
}

const initialState: ChatState = {
  sessions: {},
  activeSessionId: null,
  isOpen: false,
  isLoading: false,
  isStreaming: false,
  error: null,
};

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async (
    { sessionId, content, loanId }: { sessionId: string; content: string; loanId: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await chatService.sendMessage(sessionId, content, loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to send message');
    }
  }
);

export const loadChatSession = createAsyncThunk(
  'chat/loadChatSession',
  async ({ loanId, userId }: { loanId: string; userId: string }, { rejectWithValue }) => {
    try {
      const response = await chatService.getOrCreateSession(loanId, userId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to load chat session');
    }
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    openChat: (state) => {
      state.isOpen = true;
    },
    closeChat: (state) => {
      state.isOpen = false;
    },
    setActiveSession: (state, action: PayloadAction<string>) => {
      state.activeSessionId = action.payload;
    },
    addUserMessage: (state, action: PayloadAction<{ sessionId: string; message: ChatMessage }>) => {
      const session = state.sessions[action.payload.sessionId];
      if (session) {
        session.messages.push(action.payload.message);
      }
    },
    addAssistantMessage: (
      state,
      action: PayloadAction<{ sessionId: string; message: ChatMessage }>
    ) => {
      const session = state.sessions[action.payload.sessionId];
      if (session) {
        session.messages.push(action.payload.message);
      }
    },
    updateStreamingMessage: (
      state,
      action: PayloadAction<{ sessionId: string; messageId: string; content: string }>
    ) => {
      const session = state.sessions[action.payload.sessionId];
      if (session) {
        const message = session.messages.find((m) => m.id === action.payload.messageId);
        if (message) {
          message.content = action.payload.content;
        }
      }
    },
    setStreaming: (state, action: PayloadAction<boolean>) => {
      state.isStreaming = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        const session = state.sessions[action.payload.sessionId];
        if (session) {
          session.messages.push(action.payload.message);
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(loadChatSession.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadChatSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sessions[action.payload.id] = action.payload;
        state.activeSessionId = action.payload.id;
      })
      .addCase(loadChatSession.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  toggleChat,
  openChat,
  closeChat,
  setActiveSession,
  addUserMessage,
  addAssistantMessage,
  updateStreamingMessage,
  setStreaming,
  clearError,
} = chatSlice.actions;

export default chatSlice.reducer;
