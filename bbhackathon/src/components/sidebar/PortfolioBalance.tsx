import { useEffect, useState } from 'react'
import { Wallet } from 'lucide-react'
import { getAccount } from '../../lib/api'
import { formatPrice } from '../../lib/utils'
import type { Balance } from '../../types'

export function PortfolioBalance() {
  const [balances, setBalances] = useState<Balance[]>([])

  useEffect(() => {
    getAccount().then(a => setBalances(a.balances)).catch(() => {})
  }, [])

  const total = balances.reduce((sum, b) => sum + b.usd_value, 0)

  return (
    <div className="p-3 rounded-xl border border-[#1e1e2e] bg-[#12121a]">
      <div className="flex items-center gap-2 mb-3">
        <Wallet size={13} className="text-[#7c3aed]" />
        <span className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Portfolio</span>
        <span className="ml-auto text-xs font-bold font-mono text-[#e2e8f0]">{formatPrice(total)}</span>
      </div>
      <div className="space-y-1.5">
        {balances.map(b => (
          <div key={b.asset} className="flex items-center justify-between text-xs">
            <span className="text-[#64748b]">{b.asset}</span>
            <div className="text-right">
              <span className="text-[#94a3b8] font-mono">{b.amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}</span>
              <span className="text-[#64748b] ml-1.5">{formatPrice(b.usd_value)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
