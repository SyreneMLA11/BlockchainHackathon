import { CheckCircle2 } from 'lucide-react'
import { formatPrice, formatDate } from '../../lib/utils'
import type { Order } from '../../types'

export function TradeReceiptCard({ data }: { data: Order }) {
  const isBuy = data.side === 'buy'

  return (
    <div className="rounded-xl border border-[#00ff88]/20 bg-[#12121a] p-4 mt-2 w-full max-w-xs">
      <div className="flex items-center gap-2 mb-3">
        <CheckCircle2 size={16} className="text-[#00ff88]" />
        <span className="text-sm font-semibold text-[#00ff88]">Order Filled</span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-[#64748b]">Order ID</span>
          <span className="text-[#94a3b8] font-mono text-xs">{data.id.slice(0, 12)}...</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#64748b]">Side</span>
          <span className={`font-medium ${isBuy ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
            {data.side.toUpperCase()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#64748b]">Amount</span>
          <span className="text-[#e2e8f0] font-mono">{data.amount} {data.symbol}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#64748b]">Fill Price</span>
          <span className="text-[#e2e8f0] font-mono">{formatPrice(data.fill_price)}</span>
        </div>
        <div className="flex justify-between border-t border-[#1e1e2e] pt-2">
          <span className="text-[#64748b]">Time</span>
          <span className="text-[#94a3b8] text-xs">{formatDate(data.created_at)}</span>
        </div>
      </div>
    </div>
  )
}
