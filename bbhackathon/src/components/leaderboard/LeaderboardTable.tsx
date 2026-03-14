import { useState } from 'react'
import { LeaderboardRow } from './LeaderboardRow'
import { useStrategyStore } from '../../store/strategyStore'
import type { AssetSymbol, Strategy } from '../../types/strategy'

type Filter = 'ALL' | AssetSymbol

interface LeaderboardTableProps {
  onFork: (strategy: Strategy) => void
}

export function LeaderboardTable({ onFork }: LeaderboardTableProps) {
  const [filter, setFilter] = useState<Filter>('ALL')
  const { leaderboard } = useStrategyStore()

  const filtered = filter === 'ALL' ? leaderboard : leaderboard.filter((s) => s.asset === filter)

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] overflow-hidden">
      {/* Filter bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e2a3b]">
        {(['ALL', 'BTC', 'ETH', 'SOL'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              filter === f
                ? 'bg-[#00F5C4]/15 text-[#00F5C4]'
                : 'text-[#94a3b8] hover:text-[#cbd5e1]'
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-xs text-[#94a3b8]">{filtered.length} strategies</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs uppercase tracking-widest text-[#94a3b8] border-b border-[#1e2a3b]">
              <th className="px-4 py-2 text-center w-12">#</th>
              <th className="px-4 py-2 text-left">Strategy</th>
              <th className="px-4 py-2 text-center">Win Rate</th>
              <th className="px-4 py-2 text-center">Risk</th>
              <th className="px-4 py-2 text-center">Score</th>
              <th className="px-4 py-2 text-center">Return</th>
              <th className="px-4 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-12 text-[#94a3b8] text-sm">
                  No strategies found
                </td>
              </tr>
            )}
            {filtered.map((s, i) => (
              <LeaderboardRow
                key={s.id}
                rank={i + 1}
                strategy={s}
                score={s.composite_score ?? 0}
                onFork={() => onFork(s)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
