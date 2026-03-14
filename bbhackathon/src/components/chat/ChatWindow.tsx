import { MessageList } from './MessageList'
import { InputBar } from './InputBar'
import { useChat } from '../../hooks/useChat'

export function ChatWindow() {
  const { messages, isLoading, sendMessage } = useChat()

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Chat header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e1e2e] shrink-0">
        <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
        <span className="text-sm font-medium text-[#e2e8f0]">AI Trading Assistant</span>
        <span className="ml-auto text-xs text-[#64748b]">Powered by Claude</span>
      </div>

      <MessageList messages={messages} isLoading={isLoading} />
      <InputBar onSend={sendMessage} disabled={isLoading} />
    </div>
  )
}
