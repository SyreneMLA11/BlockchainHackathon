import { create } from 'zustand'
import type { Trade, PendingOrder, AccountBalance } from '../types/trade'

interface TradeStore {
  trades: Trade[]
  pendingOrder: PendingOrder | null
  balance: AccountBalance | null

  setPendingOrder: (order: PendingOrder | null) => void
  addTrade: (trade: Trade) => void
  setTrades: (trades: Trade[]) => void
  setBalance: (b: AccountBalance) => void
}

export const useTradeStore = create<TradeStore>((set) => ({
  trades: [],
  pendingOrder: null,
  balance: {
    balances: { BTC: 0.15, ETH: 2.3, SOL: 12.5, USD: 5000 },
    total_usd_value: 25_000,
    _mock: true,
  },

  setPendingOrder: (order) => set({ pendingOrder: order }),
  addTrade: (trade) => set((s) => ({ trades: [trade, ...s.trades] })),
  setTrades: (trades) => set({ trades }),
  setBalance: (b) => set({ balance: b }),
}))
