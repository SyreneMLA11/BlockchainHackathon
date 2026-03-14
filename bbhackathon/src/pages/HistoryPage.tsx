import { useEffect, useState } from 'react'
import { getHistory } from '../lib/api'
import { formatPrice, formatDate } from '../lib/utils'
import type { TradeHistoryItem } from '../types'

export function HistoryPage() {
  const [trades, setTrades] = useState<TradeHistoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getHistory().then(setTrades).finally(() => setLoading(false))
  }, [])

  const totalPnl = trades.reduce((sum, t) => sum + (t.pnl ?? 0), 0)

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 max-w-4xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-bold text-[#e2e8f0]">Trade History</h1>
        <div className="text-sm">
          <span className="text-[#64748b] mr-2">Total P&L</span>
          <span className={`font-bold font-mono ${totalPnl >= 0 ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
            {totalPnl >= 0 ? '+' : ''}{formatPrice(totalPnl)}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <span className="text-sm text-[#64748b]">Loading history...</span>
        </div>
      ) : (
        <div className="rounded-xl border border-[#1e1e2e] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e1e2e] bg-[#12121a]">
                {['Date', 'Asset', 'Side', 'Amount', 'Fill Price', 'P&L'].map(col => (
                  <th key={col} className={`py-3 px-4 text-xs font-semibold text-[#64748b] uppercase tracking-wider
                    ${col === 'Fill Price' || col === 'P&L' ? 'text-right' : 'text-left'}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-[#0a0a0f]">
              {trades.map(t => (
                <tr key={t.id} className="border-b border-[#1e1e2e] hover:bg-[#12121a] transition-colors">
                  <td className="py-3 px-4 text-xs text-[#64748b]">{formatDate(t.created_at)}</td>
                  <td className="py-3 px-4 text-sm font-bold text-[#e2e8f0]">{t.asset}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                      ${t.side === 'buy' ? 'bg-[#00ff88]/10 text-[#00ff88]' : 'bg-[#ef4444]/10 text-[#ef4444]'}`}>
                      {t.side.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm font-mono text-[#94a3b8]">{t.amount}</td>
                  <td className="py-3 px-4 text-sm font-mono text-[#94a3b8] text-right">{formatPrice(t.fill_price)}</td>
                  <td className="py-3 px-4 text-right">
                    {t.pnl !== undefined && (
                      <span className={`text-sm font-bold font-mono ${t.pnl >= 0 ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
                        {t.pnl >= 0 ? '+' : ''}{formatPrice(t.pnl)}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {trades.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-[#64748b]">
                    No trades yet. Start trading to see history here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
