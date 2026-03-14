import { GitFork } from 'lucide-react'
import { Button } from '../ui/Button'
import { RiskBadge } from './RiskBadge'
import { formatPct } from '../../lib/formatters'
import type { Strategy } from '../../types/strategy'

const RANK_ICONS = ['🥇', '🥈', '🥉']

interface LeaderboardRowProps {
  rank: number
  strategy: Strategy
  score: number
  onFork: () => void
}

export function LeaderboardRow({ rank, strategy, score, onFork }: LeaderboardRowProps) {
  const bt = strategy.backtest_result

  return (
    <tr className="border-b border-[#1e2a3b] hover:bg-[#1a2235] transition-colors">
      <td className="px-4 py-3 text-sm w-12 text-center">
        {rank <= 3 ? RANK_ICONS[rank - 1] : <span className="text-[#94a3b8]">#{rank}</span>}
      </td>
      <td className="px-4 py-3">
        <div className="text-sm font-semibold text-[#e2e8f0]">{strategy.name}</div>
        <div className="text-xs text-[#94a3b8] mt-0.5">
          {strategy.asset} · {strategy.entry_type} @ {strategy.entry_threshold}% · {strategy.timeframe}
        </div>
      </td>
      <td className="px-4 py-3 text-sm font-mono text-center">
        <span style={{ color: bt && bt.win_rate >= 60 ? '#10B981' : bt && bt.win_rate >= 50 ? '#F59E0B' : '#EF4444' }}>
          {bt ? `${bt.win_rate.toFixed(1)}%` : '—'}
        </span>
      </td>
      <td className="px-4 py-3 text-center">
        <RiskBadge score={strategy.ai_risk_score} />
      </td>
      <td className="px-4 py-3 text-sm font-mono text-center text-[#00F5C4]">
        {score.toFixed(3)}
      </td>
      <td className="px-4 py-3 text-sm font-mono text-center">
        <span style={{ color: bt && bt.total_return_pct >= 0 ? '#10B981' : '#EF4444' }}>
          {bt ? formatPct(bt.total_return_pct) : '—'}
        </span>
      </td>
      <td className="px-4 py-3 text-right">
        <Button size="sm" variant="secondary" onClick={onFork}>
          <GitFork size={11} /> Fork
        </Button>
      </td>
    </tr>
  )
}
