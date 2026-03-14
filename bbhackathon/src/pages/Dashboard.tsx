import { InsightsSidebar } from '../components/sidebar/InsightsSidebar'
import { ChatWindow } from '../components/chat/ChatWindow'

export function Dashboard() {
  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* Left sidebar */}
      <div className="hidden lg:flex border-r border-[#1e1e2e]">
        <InsightsSidebar />
      </div>

      {/* Chat window — center */}
      <div className="flex-1 min-w-0 flex flex-col">
        <ChatWindow />
      </div>
    </div>
  )
}
