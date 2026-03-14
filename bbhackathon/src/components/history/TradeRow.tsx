import { formatPrice, formatDate } from '../../lib/formatters'
import type { Trade } from '../../types/trade'

export function TradeRow({ trade }: { trade: Trade }) {
  const isBuy = trade.side === 'buy'

  return (
    <tr className="border-b border-[#1e2a3b] hover:bg-[#1a2235] transition-colors text-sm">
      <td className="px-4 py-3 text-xs text-[#94a3b8] font-mono whitespace-nowrap">
        {formatDate(trade.created_at)}
      </td>
      <td className="px-4 py-3 font-bold text-[#e2e8f0]">{trade.symbol}</td>
      <td className="px-4 py-3">
        <span
          className="text-xs font-bold uppercase rounded px-2 py-0.5"
          style={{
            color: isBuy ? '#10B981' : '#EF4444',
            background: isBuy ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
          }}
        >
          {trade.side}
        </span>
      </td>
      <td className="px-4 py-3 text-[#e2e8f0] font-mono">{trade.amount}</td>
      <td className="px-4 py-3 text-[#00D4FF] font-mono">{formatPrice(trade.price)}</td>
      <td className="px-4 py-3">
        <span
          className="text-xs font-bold uppercase rounded px-2 py-0.5"
          style={{
            color: trade.status === 'filled' ? '#10B981' : trade.status === 'pending' ? '#F59E0B' : '#EF4444',
            background:
              trade.status === 'filled' ? 'rgba(16,185,129,0.12)' :
              trade.status === 'pending' ? 'rgba(245,158,11,0.12)' :
              'rgba(239,68,68,0.12)',
          }}
        >
          {trade.status}
        </span>
      </td>
      <td className="px-4 py-3 text-xs text-[#64748b] font-mono">{trade.liquid_order_id}</td>
    </tr>
  )
}
