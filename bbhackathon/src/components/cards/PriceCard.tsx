import { TrendingUp, TrendingDown, BarChart2 } from 'lucide-react'
import { formatPrice, formatPct, formatVolume } from '../../lib/utils'
import type { Price } from '../../types'

export function PriceCard({ data }: { data: Price }) {
  const isPositive = data.change24h >= 0

  return (
    <div className="rounded-xl border border-[#1e1e2e] bg-[#12121a] p-4 mt-2 w-full max-w-xs">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold tracking-widest text-[#64748b] uppercase">{data.symbol}/USD</span>
        <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium
          ${isPositive ? 'bg-[#00ff88]/10 text-[#00ff88]' : 'bg-[#ef4444]/10 text-[#ef4444]'}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {formatPct(data.change24h)}
        </span>
      </div>

      <div className="text-2xl font-bold font-mono text-[#e2e8f0] mb-3">
        {formatPrice(data.price)}
      </div>

      <div className="flex items-center gap-1.5 text-xs text-[#64748b]">
        <BarChart2 size={12} />
        <span>24h Vol: {formatVolume(data.volume)}</span>
      </div>
    </div>
  )
}
