import { useEffect } from 'react'
import { Plus } from 'lucide-react'
import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable'
import { StrategyBuilder } from '../components/strategy/StrategyBuilder'
import { ForkModal } from '../components/strategy/ForkModal'
import { Button } from '../components/ui/Button'
import { useStrategies } from '../hooks/useStrategies'
import { useStrategyStore } from '../store/strategyStore'
import type { Strategy } from '../types/strategy'

export function Leaderboard() {
  const { fetchLeaderboard } = useStrategies()
  const { openBuilder, openFork } = useStrategyStore()

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const handleFork = (strategy: Strategy) => {
    openFork(strategy)
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-[#00F5C4]">Strategy Leaderboard</h1>
            <p className="text-xs text-[#94a3b8] mt-1">Ranked by win rate + AI risk score</p>
          </div>
          <Button onClick={() => openBuilder()}>
            <Plus size={14} /> Create Strategy
          </Button>
        </div>

        <LeaderboardTable onFork={handleFork} />
      </div>

      <StrategyBuilder />
      <ForkModal />
    </>
  )
}
