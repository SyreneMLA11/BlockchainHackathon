export interface Trade {
  id: string
  strategy_id: string | null
  symbol: string
  side: 'buy' | 'sell'
  amount: number
  price: number
  status: 'filled' | 'pending' | 'failed'
  liquid_order_id: string
  created_at: string
  _mock?: boolean
}

export interface PendingOrder {
  asset: string
  side: 'buy' | 'sell'
  amount: number
  estimated_price: number
  strategy_id: string | null
}

export interface AccountBalance {
  balances: Record<string, number>
  total_usd_value: number
  _mock?: boolean
}
