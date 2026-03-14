import type { Message, MessageType } from '../types/message'

let idCounter = 0
const newId = () => `api-${Date.now()}-${++idCounter}`

interface ApiResponse {
  type: string
  content: string
  data: unknown
}

export function parseMessage(res: ApiResponse): Message {
  // Map backend type string to our MessageType union
  const typeMap: Record<string, MessageType> = {
    price: 'price',
    analysis: 'analysis',
    strategy: 'strategy',
    trade_confirm: 'trade_confirm',
    trade_receipt: 'trade_receipt',
    leaderboard_snippet: 'leaderboard_snippet',
    error: 'error',
    text: 'text',
  }

  const type: MessageType = typeMap[res.type] ?? 'text'

  return {
    id: newId(),
    role: 'assistant',
    type,
    content: res.content ?? '',
    data: res.data,
    timestamp: new Date(),
  }
}
