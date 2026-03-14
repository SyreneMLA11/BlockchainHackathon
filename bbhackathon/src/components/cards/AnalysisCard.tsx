import type { Analysis } from '../../types'

function SignalBar({ label, value }: { label: string; value: number }) {
  const color = value >= 70 ? '#00ff88' : value >= 45 ? '#f59e0b' : '#ef4444'
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-[#64748b] capitalize">{label}</span>
        <span className="font-mono text-[#94a3b8]">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#1e1e2e] overflow-hidden">
        <div
          className="h-full rounded-full bar-fill"
          style={{ width: `${value}%`, backgroundColor: color, boxShadow: `0 0 6px ${color}60` }}
        />
      </div>
    </div>
  )
}

const VERDICT_STYLES = {
  BUY:  { bg: 'bg-[#00ff88]/10', text: 'text-[#00ff88]', border: 'border-[#00ff88]/30', glow: '0 0 10px rgba(0,255,136,0.3)' },
  HOLD: { bg: 'bg-[#f59e0b]/10', text: 'text-[#f59e0b]', border: 'border-[#f59e0b]/30', glow: '0 0 10px rgba(245,158,11,0.3)' },
  SELL: { bg: 'bg-[#ef4444]/10', text: 'text-[#ef4444]', border: 'border-[#ef4444]/30', glow: '0 0 10px rgba(239,68,68,0.3)' },
}

export function AnalysisCard({ data }: { data: Analysis & { asset: string } }) {
  const style = VERDICT_STYLES[data.verdict]

  return (
    <div className="rounded-xl border border-[#1e1e2e] bg-[#12121a] p-4 mt-2 w-full max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs text-[#64748b] uppercase tracking-widest">{data.asset} Analysis</span>
          {data.cached && (
            <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20">
              cached
            </span>
          )}
        </div>
        <div
          className={`px-3 py-1 rounded-full border text-sm font-bold ${style.bg} ${style.text} ${style.border}`}
          style={{ boxShadow: style.glow }}
        >
          {data.verdict}
        </div>
      </div>

      {/* Confidence */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-[#64748b]">Confidence</span>
        <div className="flex-1 h-1.5 rounded-full bg-[#1e1e2e] overflow-hidden">
          <div
            className="h-full rounded-full bar-fill"
            style={{ width: `${data.confidence}%`, backgroundColor: '#7c3aed', boxShadow: '0 0 6px rgba(124,58,237,0.5)' }}
          />
        </div>
        <span className="text-xs font-mono text-[#9d5cf5]">{data.confidence}%</span>
      </div>

      {/* Signal bars */}
      <div className="space-y-2.5 mb-4">
        <SignalBar label="Technical" value={data.signals.technical} />
        <SignalBar label="Financial" value={data.signals.financial} />
        <SignalBar label="News" value={data.signals.news} />
      </div>

      {/* Summary */}
      <p className="text-xs text-[#94a3b8] leading-relaxed border-t border-[#1e1e2e] pt-3">
        {data.summary}
      </p>
    </div>
  )
}
