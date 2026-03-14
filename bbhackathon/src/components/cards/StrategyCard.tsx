import { GitFork, Rocket, TrendingUp } from 'lucide-react'
import { Button } from '../ui/Button'
import { RiskBadge } from '../leaderboard/RiskBadge'
import { formatPct } from '../../lib/formatters'
import type { Strategy } from '../../types/strategy'

interface StrategyCardProps {
  strategy: Strategy
  onFork?: () => void
  onDeploy?: () => void
  showActions?: boolean
}

export function StrategyCard({ strategy, onFork, onDeploy, showActions = true }: StrategyCardProps) {
  const bt = strategy.backtest_result

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4 slide-up">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-bold text-[#e2e8f0]">{strategy.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-[#94a3b8] uppercase tracking-widest">{strategy.asset}</span>
            <span className="text-xs text-[#94a3b8]">·</span>
            <span className="text-xs text-[#94a3b8]">{strategy.entry_type} @ {strategy.entry_threshold}%</span>
          </div>
        </div>
        <RiskBadge score={strategy.ai_risk_score} />
      </div>

      {bt && (
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="text-center">
            <div className="text-xs text-[#94a3b8] mb-0.5">Win Rate</div>
            <div className="text-sm font-bold" style={{ color: bt.win_rate >= 60 ? '#10B981' : bt.win_rate >= 50 ? '#F59E0B' : '#EF4444' }}>
              {bt.win_rate.toFixed(0)}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-[#94a3b8] mb-0.5">Return</div>
            <div className="text-sm font-bold" style={{ color: bt.total_return_pct >= 0 ? '#10B981' : '#EF4444' }}>
              {formatPct(bt.total_return_pct)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-[#94a3b8] mb-0.5">Trades</div>
            <div className="text-sm font-bold text-[#e2e8f0]">{bt.num_trades}</div>
          </div>
        </div>
      )}

      <div className="text-xs text-[#94a3b8] mb-3">
        TP: <span className="text-[#10B981]">+{strategy.exit_profit}%</span>
        {' · '}
        SL: <span className="text-[#EF4444]">-{strategy.stop_loss}%</span>
        {' · '}
        Size: <span className="text-[#94a3b8]">{strategy.position_size_pct}%</span>
        {' · '}
        TF: <span className="text-[#94a3b8]">{strategy.timeframe}</span>
      </div>

      {showActions && (
        <div className="flex gap-2">
          {onFork && (
            <Button size="sm" variant="secondary" onClick={onFork}>
              <GitFork size={12} /> Fork
            </Button>
          )}
          {onDeploy && !strategy.deployed && (
            <Button size="sm" onClick={onDeploy}>
              <Rocket size={12} /> Deploy
            </Button>
          )}
          {strategy.deployed && (
            <span className="text-xs text-[#10B981] flex items-center gap-1">
              <TrendingUp size={12} /> Live
            </span>
          )}
        </div>
      )}
    </div>
  )
}
