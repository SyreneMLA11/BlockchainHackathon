import { Wallet } from 'lucide-react'
import { useTradeStore } from '../../store/tradeStore'
import { formatPrice } from '../../lib/formatters'
import { useEffect } from 'react'
import { api } from '../../lib/api'

// TODO: Poll balance every 30s from real exchange API
export function PortfolioBalance() {
  const { balance, setBalance } = useTradeStore()

  useEffect(() => {
    api.account().then(setBalance as never).catch(() => {/* use default mock */})
  }, [])

  const mockPrices: Record<string, number> = { BTC: 85420, ETH: 3218, SOL: 152 }

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4">
      <div className="flex items-center gap-2 mb-3">
        <Wallet size={12} style={{ color: '#00F5C4' }} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Portfolio</span>
        {balance?._mock && (
          <span className="ml-auto text-xs text-[#64748b] border border-[#1e2a3b] rounded px-1">MOCK</span>
        )}
      </div>

      {balance && (
        <>
          <div className="text-lg font-bold text-[#e2e8f0] mb-3">
            {formatPrice(balance.total_usd_value ?? 0)}
          </div>
          <div className="space-y-1.5">
            {Object.entries(balance.balances).map(([sym, amt]) => {
              if (amt === 0) return null
              const usd = sym === 'USD' ? amt : (mockPrices[sym] ?? 0) * amt
              return (
                <div key={sym} className="flex justify-between text-xs">
                  <span className="text-[#94a3b8]">{sym}</span>
                  <div className="text-right">
                    <span className="text-[#e2e8f0]">{sym === 'USD' ? '' : amt.toFixed(4)} </span>
                    <span className="text-[#94a3b8]">{formatPrice(usd)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
