import { Brain, TrendingUp, DollarSign, Newspaper } from 'lucide-react'
import { ProgressBar } from '../ui/ProgressBar'
import { Button } from '../ui/Button'
import { verdictColor } from '../../lib/formatters'

interface SignalData {
  score: number
  label: string
}

interface AnalysisData {
  asset: string
  verdict: string
  confidence: number
  signals: {
    technical: SignalData
    financial: SignalData
    news: SignalData
  }
  summary: string
  price?: number
  timestamp?: string
}

interface AnalysisCardProps {
  data: AnalysisData
  onBuy?: () => void
}

export function AnalysisCard({ data, onBuy }: AnalysisCardProps) {
  const verdictClr = verdictColor(data.verdict)

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-5 slide-up max-w-[420px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain size={14} style={{ color: '#00F5C4' }} />
          <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">
            AI ANALYSIS · {data.asset}
          </span>
        </div>
        <span className="text-xs text-[#94a3b8]">{data.timestamp ? new Date(data.timestamp).toLocaleTimeString() : 'LIVE'}</span>
      </div>

      {/* Verdict + Confidence */}
      <div className="flex items-center gap-4 mb-4">
        <span
          className="text-2xl font-bold tracking-widest"
          style={{ color: verdictClr, textShadow: `0 0 10px ${verdictClr}60` }}
        >
          {data.verdict}
        </span>
        <div className="flex-1">
          <div className="flex justify-between text-xs text-[#94a3b8] mb-1">
            <span>Confidence</span>
            <span style={{ color: verdictClr }}>{data.confidence}%</span>
          </div>
          <div className="h-2 rounded-full bg-[#1e2a3b] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${data.confidence}%`, background: verdictClr }}
            />
          </div>
        </div>
      </div>

      {/* Signal Bars */}
      <div className="space-y-3 mb-4">
        <ProgressBar
          value={data.signals.technical.score}
          color="#00F5C4"
          label={`Technical · ${data.signals.technical.label}`}
          score={data.signals.technical.score}
          delay={0}
        />
        <ProgressBar
          value={data.signals.financial.score}
          color="#00D4FF"
          label={`Financial · ${data.signals.financial.label}`}
          score={data.signals.financial.score}
          delay={150}
        />
        <ProgressBar
          value={data.signals.news.score}
          color="#F59E0B"
          label={`News · ${data.signals.news.label}`}
          score={data.signals.news.score}
          delay={300}
        />
      </div>

      {/* AI Summary */}
      <p className="text-xs text-[#cbd5e1] leading-relaxed border-t border-[#1e2a3b] pt-3 mb-4">
        {data.summary}
      </p>

      {/* Actions */}
      <div className="flex gap-2">
        {data.verdict === 'BUY' && onBuy && (
          <Button size="sm" onClick={onBuy}>Buy {data.asset}</Button>
        )}
        <Button size="sm" variant="secondary">Set Alert</Button>
        <Button size="sm" variant="ghost">View Strategy</Button>
      </div>
    </div>
  )
}
