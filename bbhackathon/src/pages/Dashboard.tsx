import { ChatWindow } from '../components/chat/ChatWindow'
import { InsightsSidebar } from '../components/sidebar/InsightsSidebar'
import { StrategyBuilder } from '../components/strategy/StrategyBuilder'
import { ForkModal } from '../components/strategy/ForkModal'

export function Dashboard() {
  return (
    <>
      {/* 60/40 split layout */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div style={{ flex: '0 0 60%' }}>
          <ChatWindow />
        </div>
        <div style={{ flex: '0 0 40%', overflowY: 'auto' }}>
          <InsightsSidebar />
        </div>
      </div>

      {/* Global modals */}
      <StrategyBuilder />
      <ForkModal />
    </>
  )
}
