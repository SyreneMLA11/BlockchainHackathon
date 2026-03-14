import { useState, useCallback } from 'react'
import { sendChat } from '../lib/api'
import { uuid } from '../lib/utils'
import type { ChatMessage } from '../types'

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: uuid(),
      role: 'assistant',
      content: 'Welcome to Liquid Arena! I can help you check prices, run market analysis, execute trades, and manage trading strategies. What would you like to do?',
      created_at: new Date().toISOString(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMsg: ChatMessage = {
      id: uuid(),
      role: 'user',
      content: text.trim(),
      created_at: new Date().toISOString(),
    }

    setMessages(prev => [...prev, userMsg])
    setIsLoading(true)

    try {
      const response = await sendChat(text.trim())
      const assistantMsg: ChatMessage = {
        id: uuid(),
        role: 'assistant',
        content: response.message,
        card: response.card,
        created_at: new Date().toISOString(),
      }
      setMessages(prev => [...prev, assistantMsg])
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: uuid(),
        role: 'assistant',
        content: 'Something went wrong. Please try again.',
        card: {
          type: 'error',
          data: { message: err instanceof Error ? err.message : 'Unknown error', code: 'CHAT_ERROR' },
        },
        created_at: new Date().toISOString(),
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsLoading(false)
    }
  }, [isLoading])

  const appendMessage = useCallback((msg: ChatMessage) => {
    setMessages(prev => [...prev, msg])
  }, [])

  return { messages, isLoading, sendMessage, appendMessage }
}
