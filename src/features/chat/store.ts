import { create } from 'zustand';

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: number;
}

interface ChatState {
  messages: Message[];
  addMessage: (text: string, isUser: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  addMessage: (text: string, isUser: boolean) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: Date.now().toString(),
          text,
          isUser,
          timestamp: Date.now(),
        },
      ],
    })),
}));
