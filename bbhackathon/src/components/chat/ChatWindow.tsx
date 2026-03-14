import { MessageList } from './MessageList'
import { InputBar } from './InputBar'

export function ChatWindow() {
  return (
    <div className="flex flex-col h-full border-r border-[#1e2a3b] min-h-0">
      <div className="px-4 py-3 border-b border-[#1e2a3b] shrink-0">
        <span className="text-xs uppercase tracking-widest text-[#94a3b8] font-semibold">
          AI Chat
        </span>
      </div>
      <MessageList />
      <InputBar />
    </div>
  )
}
