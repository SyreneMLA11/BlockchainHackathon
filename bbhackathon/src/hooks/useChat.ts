import { useCallback } from 'react'
import { api } from '../lib/api'
import { parseMessage } from '../lib/parseMessage'
import { useChatStore } from '../store/chatStore'
import { useTradeStore } from '../store/tradeStore'
import { useStrategyStore } from '../store/strategyStore'
import type { PendingOrder } from '../types/trade'

export function useChat() {
  const { addUserMessage, addAssistantMessage, setLoading } = useChatStore()
  const { setPendingOrder } = useTradeStore()
  const { openBuilder } = useStrategyStore()

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return

    addUserMessage(text)
    setLoading(true)

    try {
      const res = await api.chat(text)
      const msg = parseMessage(res as { type: string; content: string; data: unknown })

      // Handle special action types
      if (msg.type === 'trade_confirm') {
        const d = msg.data as PendingOrder
        setPendingOrder(d)
      }

      if (msg.type === 'strategy' && (msg.data as { action?: string })?.action === 'open_builder') {
        // Open strategy builder pre-filled with parsed NL params
        openBuilder(msg.data as Record<string, unknown>)
      }

      addAssistantMessage(msg.type, msg.content, msg.data)
    } catch (err) {
      addAssistantMessage('error', err instanceof Error ? err.message : 'Something went wrong. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }, [addUserMessage, addAssistantMessage, setLoading, setPendingOrder, openBuilder])

  const confirmTrade = useCallback(async () => {
    const { pendingOrder } = useTradeStore.getState()
    if (!pendingOrder) return

    setLoading(true)
    try {
      const trade = await api.order(
        pendingOrder.asset,
        pendingOrder.side,
        pendingOrder.amount,
        pendingOrder.strategy_id,
      )
      const { addTrade } = useTradeStore.getState()
      addTrade(trade as never)
      setPendingOrder(null)
      addAssistantMessage('trade_receipt', `Trade executed successfully!`, trade)
    } catch (err) {
      addAssistantMessage('error', err instanceof Error ? err.message : 'Trade failed')
      setPendingOrder(null)
    } finally {
      setLoading(false)
    }
  }, [addAssistantMessage, setLoading, setPendingOrder])

  const cancelTrade = useCallback(() => {
    setPendingOrder(null)
    addAssistantMessage('text', 'Order cancelled.')
  }, [setPendingOrder, addAssistantMessage])

  return { sendMessage, confirmTrade, cancelTrade }
}
