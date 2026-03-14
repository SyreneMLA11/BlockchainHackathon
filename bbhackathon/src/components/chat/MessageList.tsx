import { useEffect, useRef } from 'react'
import { MessageBubble } from './MessageBubble'
import { Spinner } from '../ui/Spinner'
import { useChatStore } from '../../store/chatStore'

export function MessageList() {
  const { messages, isLoading } = useChatStore()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="text-4xl mb-4">⚡</div>
          <h2 className="text-sm font-bold text-[#00F5C4] mb-2 tracking-widest uppercase">LIQUID ARENA</h2>
          <p className="text-xs text-[#94a3b8] max-w-[280px] leading-relaxed">
            Your AI trading copilot. Ask about prices, get market analysis, create strategies, and execute real trades.
          </p>
          <div className="mt-4 space-y-1 text-xs text-[#64748b]">
            <div>Try: "Is now a good time to buy ETH?"</div>
            <div>Try: "Check price BTC"</div>
            <div>Try: "Show leaderboard"</div>
          </div>
        </div>
      )}

      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {isLoading && (
        <div className="flex items-center gap-2 text-xs text-[#94a3b8] mb-3">
          <Spinner size={14} />
          <span>Thinking...</span>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
