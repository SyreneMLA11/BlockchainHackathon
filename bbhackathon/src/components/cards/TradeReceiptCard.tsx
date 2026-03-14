import { CheckCircle2 } from 'lucide-react'
import { formatPrice } from '../../lib/formatters'

interface TradeReceiptData {
  symbol: string
  side: string
  amount: number
  price: number
  status: string
  liquid_order_id: string
  created_at: string
  _mock?: boolean
}

export function TradeReceiptCard({ data }: { data: TradeReceiptData }) {
  const isBuy = data.side === 'buy'

  return (
    <div className="rounded-lg border border-[#10B981]/40 bg-[#10B981]/05 p-4 slide-up receipt-glow max-w-[360px]">
      <div className="flex items-center gap-2 mb-3">
        <CheckCircle2 size={16} style={{ color: '#10B981' }} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#10B981]">
          Trade Executed
        </span>
        {data._mock && (
          <span className="ml-auto text-xs text-[#94a3b8] border border-[#1e2a3b] rounded px-1.5 py-0.5">
            MOCK
          </span>
        )}
      </div>

      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Pair</span>
          <span className="text-[#e2e8f0] font-bold">{data.symbol}/USD</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Side</span>
          <span style={{ color: isBuy ? '#10B981' : '#EF4444' }} className="font-bold uppercase">{data.side}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Amount</span>
          <span className="text-[#e2e8f0]">{data.amount} {data.symbol}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Fill Price</span>
          <span className="text-[#00D4FF]">{formatPrice(data.price)}</span>
        </div>
        <div className="flex justify-between border-t border-[#1e2a3b] pt-2 mt-2">
          <span className="text-[#94a3b8]">Order ID</span>
          <span className="text-xs text-[#94a3b8] font-mono">{data.liquid_order_id}</span>
        </div>
      </div>
    </div>
  )
}
