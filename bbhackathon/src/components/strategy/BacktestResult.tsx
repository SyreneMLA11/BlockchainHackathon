import { TrendingUp, TrendingDown, BarChart2, Clock } from 'lucide-react'
import { formatPct } from '../../lib/formatters'
import { RiskBadge } from '../leaderboard/RiskBadge'
import type { BacktestResult as BT } from '../../types/strategy'

interface BacktestResultProps {
  result: BT
  riskScore?: number
}

export function BacktestResult({ result, riskScore }: BacktestResultProps) {
  const isPositive = result.total_return_pct >= 0

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#0A0E1A] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">7-Day Backtest</span>
        {riskScore !== undefined && <RiskBadge score={riskScore} />}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#111827] rounded p-3">
          <div className="text-xs text-[#94a3b8] mb-1">Total Return</div>
          <div className="text-lg font-bold flex items-center gap-1" style={{ color: isPositive ? '#10B981' : '#EF4444' }}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {formatPct(result.total_return_pct)}
          </div>
        </div>

        <div className="bg-[#111827] rounded p-3">
          <div className="text-xs text-[#94a3b8] mb-1">Win Rate</div>
          <div
            className="text-lg font-bold"
            style={{ color: result.win_rate >= 60 ? '#10B981' : result.win_rate >= 50 ? '#F59E0B' : '#EF4444' }}
          >
            {result.win_rate.toFixed(1)}%
          </div>
        </div>

        <div className="bg-[#111827] rounded p-3">
          <div className="text-xs text-[#94a3b8] mb-1 flex items-center gap-1">
            <BarChart2 size={9} /> Trades
          </div>
          <div className="text-sm font-bold text-[#e2e8f0]">{result.num_trades}</div>
        </div>

        <div className="bg-[#111827] rounded p-3">
          <div className="text-xs text-[#94a3b8] mb-1">Max Drawdown</div>
          <div className="text-sm font-bold text-[#EF4444]">-{result.max_drawdown_pct.toFixed(2)}%</div>
        </div>
      </div>

      <div className="text-xs text-[#94a3b8] flex items-center gap-1">
        <Clock size={9} />
        Avg trade duration: {result.avg_trade_duration_hrs.toFixed(1)}h
      </div>
    </div>
  )
}
