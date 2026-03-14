import { useState } from 'react'
import { GitFork, Rocket, Loader2 } from 'lucide-react'
import { deployStrategy } from '../../lib/api'
import { formatPct } from '../../lib/utils'
import { RiskBadge } from '../leaderboard/RiskBadge'
import type { Strategy } from '../../types'

const ASSET_COLORS: Record<string, string> = {
  BTC: 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30',
  ETH: 'bg-[#9d5cf5]/10 text-[#9d5cf5] border-[#9d5cf5]/30',
  SOL: 'bg-[#0ea5e9]/10 text-[#0ea5e9] border-[#0ea5e9]/30',
}

interface StrategyCardProps {
  data: Strategy
  onFork?: (strategy: Strategy) => void
}

export function StrategyCard({ data, onFork }: StrategyCardProps) {
  const [deploying, setDeploying] = useState(false)
  const [deployed, setDeployed] = useState(data.is_deployed)

  async function handleDeploy() {
    setDeploying(true)
    try {
      await deployStrategy(data.id)
      setDeployed(true)
    } finally {
      setDeploying(false)
    }
  }

  return (
    <div className="rounded-xl border border-[#1e1e2e] bg-[#12121a] p-4 mt-2 w-full max-w-sm">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e2e8f0]">{data.name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${ASSET_COLORS[data.asset]}`}>
              {data.asset}
            </span>
            <span className="text-[10px] text-[#64748b] capitalize">{data.entry_type.replace('_', ' ')}</span>
            <span className="text-[10px] text-[#64748b]">{data.timeframe}</span>
          </div>
        </div>
        {data.risk_label && <RiskBadge label={data.risk_label} />}
      </div>

      {/* Backtest stats */}
      {data.backtest && (
        <div className="grid grid-cols-3 gap-2 mb-3 p-2.5 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e]">
          <Stat label="Return" value={formatPct(data.backtest.total_return)} positive={data.backtest.total_return >= 0} />
          <Stat label="Win Rate" value={`${data.backtest.win_rate}%`} />
          <Stat label="Drawdown" value={formatPct(-data.backtest.max_drawdown)} positive={false} />
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        {onFork && (
          <button
            onClick={() => onFork(data)}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium
              bg-[#1a1a27] hover:bg-[#2e2e45] text-[#94a3b8] hover:text-[#e2e8f0] border border-[#1e1e2e] transition-all"
          >
            <GitFork size={12} /> Fork
          </button>
        )}
        <button
          onClick={handleDeploy}
          disabled={deployed || deploying}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all
            ${deployed
              ? 'bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30 cursor-default'
              : 'bg-[#7c3aed]/10 hover:bg-[#7c3aed]/20 text-[#9d5cf5] border border-[#7c3aed]/30 disabled:opacity-50'
            }`}
        >
          {deploying ? <Loader2 size={12} className="animate-spin" /> : <Rocket size={12} />}
          {deployed ? 'Deployed' : deploying ? 'Deploying...' : 'Deploy'}
        </button>
      </div>
    </div>
  )
}

function Stat({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div className="text-center">
      <div className={`text-xs font-bold font-mono ${
        positive === undefined ? 'text-[#e2e8f0]'
        : positive ? 'text-[#00ff88]' : 'text-[#ef4444]'
      }`}>{value}</div>
      <div className="text-[10px] text-[#64748b] mt-0.5">{label}</div>
    </div>
  )
}
