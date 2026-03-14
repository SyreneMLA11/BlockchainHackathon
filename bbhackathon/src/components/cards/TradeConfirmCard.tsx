import { useState } from 'react'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { createOrder } from '../../lib/api'
import { formatPrice } from '../../lib/utils'
import type { Order } from '../../types'
import { TradeReceiptCard } from './TradeReceiptCard'

interface TradeConfirmData {
  symbol: string
  side: 'buy' | 'sell'
  amount: number
  estimated_price: number
}

export function TradeConfirmCard({ data }: { data: TradeConfirmData }) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'cancelled'>('idle')
  const [receipt, setReceipt] = useState<Order | null>(null)

  const isBuy = data.side === 'buy'

  async function handleConfirm() {
    setState('loading')
    try {
      const order = await createOrder(data.symbol, data.side, data.amount)
      setReceipt(order)
      setState('done')
    } catch {
      setState('idle')
    }
  }

  if (state === 'done' && receipt) return <TradeReceiptCard data={receipt} />
  if (state === 'cancelled') {
    return (
      <div className="rounded-xl border border-[#1e1e2e] bg-[#12121a] p-3 mt-2 max-w-xs">
        <p className="text-xs text-[#64748b]">Trade cancelled.</p>
      </div>
    )
  }

  return (
    <div className={`rounded-xl border bg-[#12121a] p-4 mt-2 w-full max-w-xs
      ${isBuy ? 'border-[#00ff88]/30' : 'border-[#ef4444]/30'}`}>
      <div className={`text-xs font-bold uppercase tracking-widest mb-3
        ${isBuy ? 'text-[#00ff88]' : 'text-[#ef4444]'}`}>
        Confirm {data.side}
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span className="text-[#64748b]">Asset</span>
          <span className="text-[#e2e8f0] font-mono">{data.symbol}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#64748b]">Amount</span>
          <span className="text-[#e2e8f0] font-mono">{data.amount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#64748b]">Est. Price</span>
          <span className="text-[#e2e8f0] font-mono">{formatPrice(data.estimated_price)}</span>
        </div>
        <div className="flex justify-between border-t border-[#1e1e2e] pt-2">
          <span className="text-[#64748b]">Est. Total</span>
          <span className="text-[#e2e8f0] font-bold font-mono">{formatPrice(data.estimated_price * data.amount)}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleConfirm}
          disabled={state === 'loading'}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all
            ${isBuy
              ? 'bg-[#00ff88]/10 hover:bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30'
              : 'bg-[#ef4444]/10 hover:bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30'
            } disabled:opacity-50`}
        >
          {state === 'loading'
            ? <Loader2 size={14} className="animate-spin" />
            : <CheckCircle size={14} />
          }
          {state === 'loading' ? 'Placing...' : 'Confirm'}
        </button>
        <button
          onClick={() => setState('cancelled')}
          disabled={state === 'loading'}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium
            bg-[#1a1a27] hover:bg-[#2e2e45] text-[#64748b] hover:text-[#94a3b8] transition-all disabled:opacity-50"
        >
          <XCircle size={14} />
          Cancel
        </button>
      </div>
    </div>
  )
}
