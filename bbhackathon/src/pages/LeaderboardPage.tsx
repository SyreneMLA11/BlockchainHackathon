import { Trophy } from 'lucide-react'
import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable'

export function LeaderboardPage() {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 max-w-6xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-6">
        <Trophy size={20} className="text-[#f59e0b]" />
        <h1 className="text-lg font-bold text-[#e2e8f0]">Strategy Leaderboard</h1>
        <span className="text-xs text-[#64748b] ml-auto">Ranked by composite score</span>
      </div>
      <LeaderboardTable />
    </div>
  )
}
