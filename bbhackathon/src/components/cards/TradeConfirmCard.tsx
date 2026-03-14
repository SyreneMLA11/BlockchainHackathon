import { AlertTriangle } from 'lucide-react'
import { Button } from '../ui/Button'
import { formatPrice } from '../../lib/formatters'
import type { PendingOrder } from '../../types/trade'

interface TradeConfirmCardProps {
  data: PendingOrder
  onConfirm: () => void
  onCancel: () => void
}

export function TradeConfirmCard({ data, onConfirm, onCancel }: TradeConfirmCardProps) {
  const isBuy = data.side === 'buy'
  const total = data.amount * data.estimated_price

  return (
    <div
      className="rounded-lg border p-4 slide-up max-w-[360px]"
      style={{
        borderColor: isBuy ? '#10B981' : '#EF4444',
        background: isBuy ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle size={14} style={{ color: isBuy ? '#10B981' : '#EF4444' }} />
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: isBuy ? '#10B981' : '#EF4444' }}>
          Confirm {data.side.toUpperCase()} Order
        </span>
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Asset</span>
          <span className="text-[#e2e8f0] font-bold">{data.asset}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Side</span>
          <span style={{ color: isBuy ? '#10B981' : '#EF4444' }} className="font-bold uppercase">{data.side}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Amount</span>
          <span className="text-[#e2e8f0]">{data.amount} {data.asset}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#94a3b8]">Est. Price</span>
          <span className="text-[#00D4FF]">{formatPrice(data.estimated_price)}</span>
        </div>
        <div className="flex justify-between border-t border-[#1e2a3b] pt-2 mt-2">
          <span className="text-[#94a3b8]">Total</span>
          <span className="text-[#e2e8f0] font-bold">{formatPrice(total)}</span>
        </div>
      </div>

      {/* TODO: Add slippage tolerance settings */}
      <div className="flex gap-2">
        <Button onClick={onConfirm} size="sm" variant={isBuy ? 'primary' : 'danger'} className="flex-1">
          Confirm
        </Button>
        <Button onClick={onCancel} size="sm" variant="secondary" className="flex-1">
          Cancel
        </Button>
      </div>
    </div>
  )
}
