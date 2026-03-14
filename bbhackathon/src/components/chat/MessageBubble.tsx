import { PriceCard } from '../cards/PriceCard'
import { AnalysisCard } from '../cards/AnalysisCard'
import { StrategyCard } from '../cards/StrategyCard'
import { TradeConfirmCard } from '../cards/TradeConfirmCard'
import { TradeReceiptCard } from '../cards/TradeReceiptCard'
import { LeaderboardSnippet } from '../cards/LeaderboardSnippet'
import { ErrorCard } from '../cards/ErrorCard'
import { useChat } from '../../hooks/useChat'
import { useTradeStore } from '../../store/tradeStore'
import type { Message } from '../../types/message'
import type { PendingOrder } from '../../types/trade'

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user'
  const { confirmTrade, cancelTrade } = useChat()
  const { pendingOrder } = useTradeStore()

  if (isUser) {
    return (
      <div className="flex justify-end mb-3">
        <div className="max-w-[75%] rounded-lg rounded-tr-sm bg-[#1a2235] border border-[#1e2a3b] px-4 py-2.5 text-sm text-[#e2e8f0]">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start mb-3">
      <div className="max-w-[85%]">
        {message.type === 'price' && message.data && (
          <PriceCard data={message.data as never} />
        )}

        {message.type === 'analysis' && message.data && (
          <AnalysisCard data={message.data as never} />
        )}

        {message.type === 'strategy' && message.data && (
          <StrategyCard strategy={message.data as never} showActions={false} />
        )}

        {message.type === 'trade_confirm' && pendingOrder && (
          <TradeConfirmCard
            data={pendingOrder as PendingOrder}
            onConfirm={confirmTrade}
            onCancel={cancelTrade}
          />
        )}

        {message.type === 'trade_receipt' && message.data && (
          <TradeReceiptCard data={message.data as never} />
        )}

        {message.type === 'leaderboard_snippet' && message.data && (
          <LeaderboardSnippet data={message.data as never} />
        )}

        {message.type === 'error' && (
          <ErrorCard message={message.content} />
        )}

        {message.type === 'text' && (
          <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] px-4 py-3 text-sm text-[#cbd5e1] max-w-[420px] leading-relaxed">
            {message.content}
          </div>
        )}

        <div className="text-xs text-[#64748b] mt-1 ml-1">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}
