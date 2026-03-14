import { useTicker } from '../../hooks/useTicker'
import { formatPrice, formatChange } from '../../lib/formatters'
import { TrendingUp, TrendingDown } from 'lucide-react'

export function PriceTicker() {
  const { prices } = useTicker()

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4">
      <div className="text-xs font-bold uppercase tracking-widest text-[#94a3b8] mb-3">Markets</div>
      <div className="space-y-2.5">
        {Object.values(prices).map((p) => {
          const up = p.change_24h >= 0
          return (
            <div key={p.symbol} className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#e2e8f0]">{p.symbol}</span>
              <div className="text-right">
                <div className="text-xs text-[#00D4FF] font-mono">{formatPrice(p.price, p.symbol)}</div>
                <div className="flex items-center gap-0.5 justify-end" style={{ color: up ? '#10B981' : '#EF4444' }}>
                  {up ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                  <span className="text-xs">{formatChange(p.change_24h)}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
