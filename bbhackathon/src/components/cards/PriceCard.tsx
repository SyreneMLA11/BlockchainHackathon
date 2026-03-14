import { TrendingUp, TrendingDown, BarChart2 } from 'lucide-react'
import { formatPrice, formatChange, formatVolume } from '../../lib/formatters'

interface PriceCardData {
  symbol: string
  price: number
  change_24h: number
  volume_24h: number
  timestamp?: string
}

export function PriceCard({ data }: { data: PriceCardData }) {
  const up = data.change_24h >= 0

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4 slide-up min-w-[260px]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <BarChart2 size={14} style={{ color: '#00D4FF' }} />
          <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">{data.symbol} / USD</span>
        </div>
        <span className="text-xs text-[#94a3b8]">LIVE</span>
      </div>

      <div className="text-2xl font-bold text-[#00D4FF] mb-1 font-mono">
        {formatPrice(data.price, data.symbol)}
      </div>

      <div
        className="flex items-center gap-1 text-sm font-semibold mb-3"
        style={{ color: up ? '#10B981' : '#EF4444' }}
      >
        {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {formatChange(data.change_24h)} (24h)
      </div>

      <div className="text-xs text-[#94a3b8]">
        Vol: <span className="text-[#94a3b8]">{formatVolume(data.volume_24h)}</span>
      </div>
    </div>
  )
}
