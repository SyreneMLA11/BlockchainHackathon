import { useTicker } from '../../hooks/useTicker'
import { formatPrice, formatChange } from '../../lib/formatters'
import { TrendingUp, TrendingDown } from 'lucide-react'

export function TickerStrip() {
  const { prices } = useTicker()

  return (
    <div className="flex items-center gap-6 border-b border-[#1e2a3b] bg-[#0A0E1A] px-6 py-2">
      {Object.values(prices).map((p) => {
        const up = p.change_24h >= 0
        return (
          <div key={p.symbol} className="flex items-center gap-2 text-xs">
            <span className="font-bold text-[#e2e8f0]">{p.symbol}</span>
            <span className="text-[#00D4FF] font-mono">{formatPrice(p.price, p.symbol)}</span>
            <span
              className="flex items-center gap-0.5"
              style={{ color: up ? '#10B981' : '#EF4444' }}
            >
              {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {formatChange(p.change_24h)}
            </span>
          </div>
        )
      })}
      {/* TODO: Switch to WebSocket for real-time updates instead of 5s polling */}
      <div className="ml-auto text-xs text-[#94a3b8]">LIVE</div>
    </div>
  )
}
