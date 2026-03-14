import { riskLabel, riskColor } from '../../lib/formatters'

interface RiskBadgeProps {
  score: number
  compact?: boolean
}

export function RiskBadge({ score, compact = false }: RiskBadgeProps) {
  const color = riskColor(score)
  const label = riskLabel(score)

  if (compact) {
    return (
      <span
        className="inline-flex items-center rounded px-1.5 py-0.5 text-xs font-bold uppercase tracking-wider"
        style={{ color, background: `${color}18`, border: `1px solid ${color}40` }}
      >
        {score}
      </span>
    )
  }

  return (
    <span
      className="inline-flex items-center rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap"
      style={{ color, background: `${color}15`, border: `1px solid ${color}35` }}
    >
      {label}
    </span>
  )
}
