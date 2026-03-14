import { PriceCard } from '../cards/PriceCard'
import { AnalysisCard } from '../cards/AnalysisCard'
import { TradeConfirmCard } from '../cards/TradeConfirmCard'
import { TradeReceiptCard } from '../cards/TradeReceiptCard'
import { StrategyCard } from '../cards/StrategyCard'
import { LeaderboardSnippet } from '../cards/LeaderboardSnippet'
import { ErrorCard } from '../cards/ErrorCard'
import type { ChatMessage, CardPayload } from '../../types'

function CardRouter({ card }: { card: CardPayload }) {
  switch (card.type) {
    case 'price':           return <PriceCard data={card.data} />
    case 'analysis':        return <AnalysisCard data={card.data} />
    case 'trade_confirm':   return <TradeConfirmCard data={card.data} />
    case 'trade_receipt':   return <TradeReceiptCard data={card.data} />
    case 'strategy':        return <StrategyCard data={card.data} />
    case 'leaderboard_snippet': return <LeaderboardSnippet data={card.data} />
    case 'error':           return <ErrorCard data={card.data} />
    default:                return null
  }
}

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div className={`max-w-[85%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        {/* Text bubble */}
        {message.content && (
          <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed
            ${isUser
              ? 'bg-[#7c3aed]/20 text-[#e2e8f0] border border-[#7c3aed]/30 rounded-br-sm'
              : 'bg-[#1a1a27] text-[#e2e8f0] border border-[#1e1e2e] rounded-bl-sm'
            }`}
          >
            {message.content}
          </div>
        )}

        {/* Card */}
        {message.card && (
          <div className={isUser ? 'mr-0' : 'ml-0'}>
            <CardRouter card={message.card} />
          </div>
        )}

        {/* Timestamp */}
        <span className="text-[10px] text-[#64748b] mt-1 px-1">
          {new Date(message.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start mb-3">
      <div className="bg-[#1a1a27] border border-[#1e1e2e] rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1 items-center">
          <span className="loading-dot w-1.5 h-1.5 rounded-full bg-[#64748b]" />
          <span className="loading-dot w-1.5 h-1.5 rounded-full bg-[#64748b]" />
          <span className="loading-dot w-1.5 h-1.5 rounded-full bg-[#64748b]" />
        </div>
      </div>
    </div>
  )
}
