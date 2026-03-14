import { useEffect } from 'react'
import { TradeRow } from './TradeRow'
import { useTradeStore } from '../../store/tradeStore'
import { api } from '../../lib/api'
import type { Trade } from '../../types/trade'

export function TransactionHistory() {
  const { trades, setTrades } = useTradeStore()

  useEffect(() => {
    api.history().then((h) => setTrades(h as Trade[])).catch(() => {/* use store trades */})
  }, [])

  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] overflow-hidden">
      <div className="px-4 py-3 border-b border-[#1e2a3b]">
        <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">
          Trade History · {trades.length} trades
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs uppercase tracking-widest text-[#94a3b8] border-b border-[#1e2a3b]">
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">Asset</th>
              <th className="px-4 py-2 text-left">Side</th>
              <th className="px-4 py-2 text-left">Amount</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Order ID</th>
            </tr>
          </thead>
          <tbody>
            {trades.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-16 text-[#94a3b8] text-sm">
                  No trades yet. Execute a trade from the chat or leaderboard.
                </td>
              </tr>
            )}
            {trades.map((t) => (
              <TradeRow key={t.id} trade={t} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
