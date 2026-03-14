import { useEffect, useState } from 'react'
import { getLeaderboard } from '../../lib/api'
import { LeaderboardRow } from './LeaderboardRow'
import { ForkModal } from '../strategy/ForkModal'
import type { Strategy } from '../../types'

const COLS = ['Rank', 'Strategy', 'Asset', 'Return', 'Win Rate', 'Drawdown', 'Risk', 'Actions']

export function LeaderboardTable() {
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [loading, setLoading] = useState(true)
  const [forkTarget, setForkTarget] = useState<Strategy | null>(null)

  useEffect(() => {
    getLeaderboard()
      .then(data => setStrategies(data.sort((a, b) => (b.composite_score ?? 0) - (a.composite_score ?? 0))))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <span className="text-sm text-[#64748b]">Loading leaderboard...</span>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-[#1e1e2e]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e1e2e] bg-[#12121a]">
              {COLS.map(col => (
                <th key={col} className={`py-3 px-4 text-xs font-semibold text-[#64748b] uppercase tracking-wider
                  ${col === 'Return' || col === 'Win Rate' || col === 'Drawdown' ? 'text-right' : 'text-left'}`}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-[#0a0a0f]">
            {strategies.map((s, i) => (
              <LeaderboardRow key={s.id} strategy={s} rank={i + 1} onFork={setForkTarget} />
            ))}
            {strategies.length === 0 && (
              <tr>
                <td colSpan={8} className="py-12 text-center text-sm text-[#64748b]">
                  No strategies yet. Be the first to create one!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {forkTarget && (
        <ForkModal
          strategy={forkTarget}
          open={!!forkTarget}
          onClose={() => setForkTarget(null)}
        />
      )}
    </>
  )
}
