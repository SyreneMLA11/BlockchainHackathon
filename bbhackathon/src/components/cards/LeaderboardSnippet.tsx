import { Trophy } from 'lucide-react'
import { formatPct } from '../../lib/utils'
import { RiskBadge } from '../leaderboard/RiskBadge'
import type { Strategy } from '../../types'

export function LeaderboardSnippet({ data }: { data: Strategy[] }) {
  const top3 = data.slice(0, 3)

  return (
    <div className="rounded-xl border border-[#1e1e2e] bg-[#12121a] p-4 mt-2 w-full max-w-sm">
      <div className="flex items-center gap-2 mb-3">
        <Trophy size={14} className="text-[#f59e0b]" />
        <span className="text-xs font-bold text-[#e2e8f0] uppercase tracking-wider">Top Strategies</span>
      </div>

      <div className="space-y-2">
        {top3.map((s, i) => (
          <div key={s.id} className="flex items-center gap-3 p-2 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e]">
            <span className={`text-xs font-bold w-4 text-center ${
              i === 0 ? 'text-[#f59e0b]' : i === 1 ? 'text-[#94a3b8]' : 'text-[#92400e]'
            }`}>
              #{i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-[#e2e8f0] truncate">{s.name}</div>
              <div className="text-[10px] text-[#64748b]">{s.asset} · {s.entry_type}</div>
            </div>
            <div className="text-right">
              {s.backtest && (
                <div className={`text-xs font-bold font-mono ${s.backtest.total_return >= 0 ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
                  {formatPct(s.backtest.total_return)}
                </div>
              )}
              {s.risk_label && <RiskBadge label={s.risk_label} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
