import { Activity } from 'lucide-react'

// TODO: Connect to real Fear & Greed index API or social sentiment provider
// e.g. https://alternative.me/crypto/fear-and-greed-index/

const MOCK_SENTIMENT = {
  score: 71,
  label: 'Greed',
  description: 'Market participants showing bullish sentiment',
}

function getColor(score: number) {
  if (score >= 75) return '#EF4444' // extreme greed
  if (score >= 55) return '#F59E0B' // greed
  if (score >= 45) return '#94a3b8' // neutral
  if (score >= 25) return '#00D4FF' // fear
  return '#10B981' // extreme fear (contrarian buy)
}

export function SentimentCard() {
  const { score, label, description } = MOCK_SENTIMENT
  const color = getColor(score)

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Activity size={12} style={{ color }} />
          <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Sentiment</span>
        </div>
        <span className="text-xs text-[#64748b] border border-[#1e2a3b] rounded px-1">MOCK</span>
      </div>

      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
          style={{ background: `${color}18`, border: `2px solid ${color}`, color }}
        >
          {score}
        </div>
        <div>
          <div className="text-sm font-bold" style={{ color }}>{label}</div>
          <div className="text-xs text-[#94a3b8] mt-0.5">{description}</div>
        </div>
      </div>

      {/* Simple bar */}
      <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background: 'linear-gradient(to right, #10B981, #00D4FF, #94a3b8, #F59E0B, #EF4444)' }}>
        <div
          className="relative h-full"
          style={{ left: `${score - 2}%`, width: '4px', background: '#fff', borderRadius: '2px' }}
        />
      </div>
      <div className="flex justify-between text-xs text-[#64748b] mt-1">
        <span>Extreme Fear</span>
        <span>Extreme Greed</span>
      </div>
    </div>
  )
}
