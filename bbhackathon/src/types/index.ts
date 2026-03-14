export interface Price {
  symbol: string
  price: number
  change24h: number
  volume: number
}

export interface Candle {
  open: number
  high: number
  low: number
  close: number
  volume: number
  timestamp: number
}

export interface Balance {
  asset: string
  amount: number
  usd_value: number
}

export interface Position {
  symbol: string
  side: 'long' | 'short'
  size: number
  entry_price: number
  current_price: number
  pnl: number
}

export interface Account {
  balances: Balance[]
  open_positions: Position[]
}

export interface Order {
  id: string
  symbol: string
  side: 'buy' | 'sell'
  amount: number
  fill_price: number
  status: 'filled' | 'pending' | 'failed'
  created_at: string
}

export interface BacktestResult {
  total_return: number
  win_rate: number
  num_trades: number
  max_drawdown: number
  avg_duration: number
}

export interface Strategy {
  id: string
  name: string
  asset: 'BTC' | 'ETH' | 'SOL'
  entry_type: 'momentum' | 'dip_buy' | 'breakout' | 'rsi' | 'custom'
  entry_threshold: number
  timeframe: '15m' | '30m' | '1h' | '4h'
  exit_profit: number
  stop_loss: number
  position_size_pct: number
  user_id?: string
  forked_from?: string
  is_deployed: boolean
  backtest?: BacktestResult
  risk_score?: number
  risk_label?: 'LOW' | 'MEDIUM' | 'HIGH'
  composite_score?: number
  created_at: string
}

export type StrategyCreate = Omit<Strategy, 'id' | 'created_at' | 'is_deployed' | 'backtest' | 'risk_score' | 'risk_label' | 'composite_score'>

export interface Analysis {
  verdict: 'BUY' | 'HOLD' | 'SELL'
  confidence: number
  signals: {
    technical: number
    financial: number
    news: number
  }
  summary: string
  cached?: boolean
}

export interface NewsHeadline {
  title: string
  source: string
  url: string
  sentiment: 'positive' | 'negative' | 'neutral'
  published_at: string
}

export type CardPayload =
  | { type: 'price'; data: Price }
  | { type: 'analysis'; data: Analysis & { asset: string } }
  | { type: 'trade_confirm'; data: { symbol: string; side: 'buy' | 'sell'; amount: number; estimated_price: number } }
  | { type: 'trade_receipt'; data: Order }
  | { type: 'strategy'; data: Strategy }
  | { type: 'leaderboard_snippet'; data: Strategy[] }
  | { type: 'error'; data: { message: string; code?: string } }

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  card?: CardPayload
  created_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  error: string | null
}

export interface ChatApiResponse {
  message: string
  card?: CardPayload
}

export interface TradeHistoryItem {
  id: string
  asset: string
  side: 'buy' | 'sell'
  amount: number
  fill_price: number
  pnl?: number
  created_at: string
}
