import { useTicker } from '../../hooks/useTicker'
import { formatPrice, formatPct } from '../../lib/utils'

const SYMBOLS = ['BTC', 'ETH', 'SOL']

function TickerItem({ symbol, price, change24h }: { symbol: string; price: number; change24h: number }) {
  const isPositive = change24h >= 0
  return (
    <div className="flex items-center gap-2 px-6 whitespace-nowrap">
      <span className="text-xs font-bold text-[#e2e8f0] tracking-wider">{symbol}</span>
      <span className="text-xs font-mono text-[#e2e8f0]">{formatPrice(price)}</span>
      <span className={`text-xs font-mono ${isPositive ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
        {formatPct(change24h)}
      </span>
      <span className="text-[#2e2e45] select-none">|</span>
    </div>
  )
}

export function TickerStrip() {
  const { prices, loading } = useTicker()

  if (loading) {
    return (
      <div className="h-8 border-b border-[#1e1e2e] bg-[#12121a] flex items-center px-4">
        <span className="text-xs text-[#64748b]">Loading market data...</span>
      </div>
    )
  }

  // Duplicate items for seamless loop
  const items = [...SYMBOLS, ...SYMBOLS]

  return (
    <div className="h-8 border-b border-[#1e1e2e] bg-[#12121a] overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
           style={{ background: 'linear-gradient(to right, #12121a, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
           style={{ background: 'linear-gradient(to left, #12121a, transparent)' }} />

      <div className="ticker-track flex items-center h-full" style={{ width: 'max-content' }}>
        {items.map((sym, i) => {
          const p = prices.get(sym)
          if (!p) return null
          return <TickerItem key={`${sym}-${i}`} symbol={p.symbol} price={p.price} change24h={p.change24h} />
        })}
      </div>
    </div>
  )
}
