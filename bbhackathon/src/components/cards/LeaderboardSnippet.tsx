import { Trophy } from 'lucide-react'
import { RiskBadge } from '../leaderboard/RiskBadge'
import type { Strategy } from '../../types/strategy'

interface LeaderboardSnippetData {
  strategies: Strategy[]
}

export function LeaderboardSnippet({ data }: { data: LeaderboardSnippetData }) {
  const ranks = ['🥇', '🥈', '🥉']

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4 slide-up max-w-[400px]">
      <div className="flex items-center gap-2 mb-3">
        <Trophy size={14} style={{ color: '#F59E0B' }} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Top Strategies</span>
      </div>

      <div className="space-y-3">
        {data.strategies.slice(0, 3).map((s, i) => {
          const bt = s.backtest_result
          const score = s.composite_score ?? (bt ? (bt.win_rate * 0.5 + (100 - s.ai_risk_score) * 0.5) / 100 : 0)

          return (
            <div key={s.id} className="flex items-center gap-3 text-sm">
              <span className="text-base w-6">{ranks[i]}</span>
              <div className="flex-1 min-w-0">
                <div className="text-[#e2e8f0] font-semibold truncate">{s.name}</div>
                <div className="text-xs text-[#94a3b8]">
                  {s.asset} · {bt ? `${bt.win_rate.toFixed(0)}% win` : 'no data'}
                </div>
              </div>
              <RiskBadge score={s.ai_risk_score} compact />
              <span className="text-xs text-[#00F5C4] font-bold">{score.toFixed(2)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
