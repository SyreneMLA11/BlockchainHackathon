export type MessageType =
  | 'price'
  | 'analysis'
  | 'strategy'
  | 'trade_confirm'
  | 'trade_receipt'
  | 'leaderboard_snippet'
  | 'error'
  | 'text'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  type: MessageType
  content: string
  data?: unknown
  timestamp: Date
}
