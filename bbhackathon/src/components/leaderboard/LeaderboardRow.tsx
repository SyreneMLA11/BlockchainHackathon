import { GitFork } from 'lucide-react'
import { formatPct } from '../../lib/utils'
import { RiskBadge } from './RiskBadge'
import type { Strategy } from '../../types'

const RANK_COLORS = ['text-[#f59e0b]', 'text-[#94a3b8]', 'text-[#92400e]']

const ASSET_COLORS: Record<string, string> = {
  BTC: 'text-[#f59e0b]',
  ETH: 'text-[#9d5cf5]',
  SOL: 'text-[#0ea5e9]',
}

interface LeaderboardRowProps {
  strategy: Strategy
  rank: number
  onFork: (strategy: Strategy) => void
}

export function LeaderboardRow({ strategy: s, rank, onFork }: LeaderboardRowProps) {
  return (
    <tr className="border-b border-[#1e1e2e] hover:bg-[#12121a] transition-colors group">
      <td className="py-3 px-4">
        <span className={`text-sm font-bold ${RANK_COLORS[rank - 1] ?? 'text-[#64748b]'}`}>
          #{rank}
        </span>
      </td>
      <td className="py-3 px-4">
        <div className="text-sm font-medium text-[#e2e8f0]">{s.name}</div>
        {s.forked_from && <div className="text-[10px] text-[#64748b]">forked</div>}
      </td>
      <td className="py-3 px-4">
        <span className={`text-xs font-bold ${ASSET_COLORS[s.asset] ?? 'text-[#e2e8f0]'}`}>{s.asset}</span>
      </td>
      <td className="py-3 px-4 text-right">
        {s.backtest && (
          <span className={`text-sm font-mono font-bold ${s.backtest.total_return >= 0 ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
            {formatPct(s.backtest.total_return)}
          </span>
        )}
      </td>
      <td className="py-3 px-4 text-right">
        {s.backtest && <span className="text-sm font-mono text-[#94a3b8]">{s.backtest.win_rate}%</span>}
      </td>
      <td className="py-3 px-4 text-right">
        {s.backtest && (
          <span className="text-sm font-mono text-[#ef4444]">{formatPct(-s.backtest.max_drawdown)}</span>
        )}
      </td>
      <td className="py-3 px-4">
        {s.risk_label && <RiskBadge label={s.risk_label} />}
      </td>
      <td className="py-3 px-4">
        <button
          onClick={() => onFork(s)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium
            bg-[#1a1a27] hover:bg-[#2e2e45] text-[#64748b] hover:text-[#94a3b8]
            border border-[#1e1e2e] transition-all opacity-0 group-hover:opacity-100"
        >
          <GitFork size={11} /> Fork
        </button>
      </td>
    </tr>
  )
}
