export type AssetSymbol = 'BTC' | 'ETH' | 'SOL'
export type EntryType = 'momentum' | 'dip_buy' | 'breakout' | 'rsi' | 'custom'
export type Timeframe = '15m' | '30m' | '1h' | '4h'
export type RiskLabel = 'LOW RISK' | 'MEDIUM RISK' | 'HIGH RISK'

export interface BacktestResult {
  total_return_pct: number
  win_rate: number
  num_trades: number
  max_drawdown_pct: number
  avg_trade_duration_hrs: number
}

export interface Strategy {
  id: string
  name: string
  asset: AssetSymbol
  entry_type: EntryType
  entry_threshold: number
  timeframe: Timeframe
  exit_profit: number
  stop_loss: number
  position_size_pct: number
  forked_from: string | null
  backtest_result: BacktestResult | null
  ai_risk_score: number
  is_public: boolean
  deployed: boolean
  creator: string
  created_at: string
  composite_score?: number
}

export interface StrategyFormValues {
  name: string
  asset: AssetSymbol
  entry_type: EntryType
  entry_threshold: number
  timeframe: Timeframe
  exit_profit: number
  stop_loss: number
  position_size_pct: number
}
