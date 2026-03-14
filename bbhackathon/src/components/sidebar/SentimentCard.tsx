import { TrendingUp, TrendingDown } from 'lucide-react'

// Mock sentiment data — wire to real signal when Kathy's /api/analysis is ready
const MOCK_SENTIMENT = { bull: 62, bear: 38 }

export function SentimentCard() {
  const { bull, bear } = MOCK_SENTIMENT
  const isBullish = bull > bear

  return (
    <div className="p-3 rounded-xl border border-[#1e1e2e] bg-[#12121a]">
      <div className="flex items-center gap-2 mb-3">
        {isBullish
          ? <TrendingUp size={13} className="text-[#00ff88]" />
          : <TrendingDown size={13} className="text-[#ef4444]" />
        }
        <span className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Market Sentiment</span>
      </div>

      {/* Gauge bar */}
      <div className="h-2 rounded-full overflow-hidden bg-[#1e1e2e] mb-2">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${bull}%`, background: 'linear-gradient(to right, #7c3aed, #00ff88)' }}
        />
      </div>

      <div className="flex justify-between text-xs">
        <span className="text-[#00ff88] font-medium">Bull {bull}%</span>
        <span className="text-[#ef4444] font-medium">Bear {bear}%</span>
      </div>
    </div>
  )
}
