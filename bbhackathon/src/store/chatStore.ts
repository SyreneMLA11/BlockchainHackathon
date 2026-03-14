import { create } from 'zustand'
import type { Message, MessageType } from '../types/message'

let idCounter = 0
const newId = () => `msg-${Date.now()}-${++idCounter}`

interface ChatStore {
  messages: Message[]
  isLoading: boolean
  addMessage: (msg: Message) => void
  addUserMessage: (text: string) => void
  addAssistantMessage: (type: MessageType, content: string, data?: unknown) => void
  setLoading: (v: boolean) => void
  clearChat: () => void
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [],
  isLoading: false,

  addMessage: (msg) =>
    set((s) => ({ messages: [...s.messages, msg] })),

  addUserMessage: (text) =>
    set((s) => ({
      messages: [
        ...s.messages,
        {
          id: newId(),
          role: 'user',
          type: 'text',
          content: text,
          timestamp: new Date(),
        },
      ],
    })),

  addAssistantMessage: (type, content, data) =>
    set((s) => ({
      messages: [
        ...s.messages,
        {
          id: newId(),
          role: 'assistant',
          type,
          content,
          data,
          timestamp: new Date(),
        },
      ],
    })),

  setLoading: (v) => set({ isLoading: v }),

  clearChat: () => set({ messages: [] }),
}))
