import type {
  Price, Account, Order, Strategy, StrategyCreate,
  Analysis, ApiResponse, ChatApiResponse, TradeHistoryItem
} from '../types'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_URL

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const json: ApiResponse<T> = await res.json()
  if (!json.success) throw new Error(json.error ?? 'API error')
  return json.data
}

// ── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_PRICES: Record<string, Price> = {
  BTC: { symbol: 'BTC', price: 67420.5, change24h: 2.14, volume: 28_400_000_000 },
  ETH: { symbol: 'ETH', price: 3512.8, change24h: -0.87, volume: 12_100_000_000 },
  SOL: { symbol: 'SOL', price: 178.42, change24h: 5.31, volume: 3_200_000_000 },
}

const MOCK_STRATEGIES: Strategy[] = [
  {
    id: 'strat-1',
    name: 'BTC Breakout Pro',
    asset: 'BTC',
    entry_type: 'breakout',
    entry_threshold: 3.5,
    timeframe: '1h',
    exit_profit: 8.0,
    stop_loss: 3.0,
    position_size_pct: 25,
    is_deployed: true,
    backtest: { total_return: 42.3, win_rate: 68, num_trades: 47, max_drawdown: 8.2, avg_duration: 6 },
    risk_score: 35,
    risk_label: 'LOW',
    composite_score: 87.4,
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'strat-2',
    name: 'ETH Dip Hunter',
    asset: 'ETH',
    entry_type: 'dip_buy',
    entry_threshold: 5.0,
    timeframe: '4h',
    exit_profit: 12.0,
    stop_loss: 5.0,
    position_size_pct: 20,
    is_deployed: false,
    backtest: { total_return: 31.7, win_rate: 72, num_trades: 28, max_drawdown: 11.4, avg_duration: 18 },
    risk_score: 52,
    risk_label: 'MEDIUM',
    composite_score: 74.1,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'strat-3',
    name: 'SOL Momentum Ride',
    asset: 'SOL',
    entry_type: 'momentum',
    entry_threshold: 4.0,
    timeframe: '15m',
    exit_profit: 6.0,
    stop_loss: 4.0,
    position_size_pct: 15,
    is_deployed: true,
    backtest: { total_return: 61.8, win_rate: 55, num_trades: 89, max_drawdown: 18.6, avg_duration: 3 },
    risk_score: 74,
    risk_label: 'HIGH',
    composite_score: 68.9,
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
]

const MOCK_HISTORY: TradeHistoryItem[] = [
  { id: 'tr-1', asset: 'BTC', side: 'buy', amount: 0.05, fill_price: 65200, pnl: 111.0, created_at: new Date(Date.now() - 3600000 * 2).toISOString() },
  { id: 'tr-2', asset: 'ETH', side: 'sell', amount: 1.2, fill_price: 3480, pnl: -38.4, created_at: new Date(Date.now() - 3600000 * 5).toISOString() },
  { id: 'tr-3', asset: 'SOL', side: 'buy', amount: 10, fill_price: 168.0, pnl: 104.2, created_at: new Date(Date.now() - 3600000 * 8).toISOString() },
]

const MOCK_ACCOUNT: Account = {
  balances: [
    { asset: 'USD', amount: 5000, usd_value: 5000 },
    { asset: 'BTC', amount: 0.12, usd_value: 8090 },
    { asset: 'ETH', amount: 2.5, usd_value: 8782 },
  ],
  open_positions: [],
}

// ── API Functions ─────────────────────────────────────────────────────────────

export async function getPrice(symbol: string): Promise<Price> {
  if (USE_MOCK) return { ...MOCK_PRICES[symbol] ?? MOCK_PRICES.BTC, symbol }
  return request<Price>(`/api/price/${symbol}`)
}

export async function getAccount(): Promise<Account> {
  if (USE_MOCK) return MOCK_ACCOUNT
  return request<Account>('/api/account')
}

export async function sendChat(message: string): Promise<ChatApiResponse> {
  if (USE_MOCK) {
    // Simulate a simple mock response based on keywords
    const lower = message.toLowerCase()
    if (lower.includes('price') || lower.includes('btc') || lower.includes('eth') || lower.includes('sol')) {
      const symbol = lower.includes('eth') ? 'ETH' : lower.includes('sol') ? 'SOL' : 'BTC'
      return {
        message: `Here's the latest price for ${symbol}:`,
        card: { type: 'price', data: MOCK_PRICES[symbol] },
      }
    }
    if (lower.includes('analys') || lower.includes('signal') || lower.includes('should i buy')) {
      return {
        message: 'Here\'s my market analysis for BTC:',
        card: {
          type: 'analysis',
          data: {
            asset: 'BTC',
            verdict: 'BUY',
            confidence: 78,
            signals: { technical: 82, financial: 71, news: 65 },
            summary: 'BTC shows strong bullish momentum with RSI recovering from oversold territory. On-chain metrics remain healthy with exchange outflows accelerating.',
          },
        },
      }
    }
    if (lower.includes('buy') || lower.includes('sell')) {
      const side = lower.includes('sell') ? 'sell' : 'buy'
      return {
        message: `Ready to ${side} BTC. Please confirm the trade:`,
        card: {
          type: 'trade_confirm',
          data: { symbol: 'BTC', side, amount: 0.01, estimated_price: MOCK_PRICES.BTC.price },
        },
      }
    }
    if (lower.includes('leaderboard') || lower.includes('top') || lower.includes('best')) {
      return {
        message: 'Here are the top strategies on Liquid Arena:',
        card: { type: 'leaderboard_snippet', data: MOCK_STRATEGIES },
      }
    }
    return { message: 'I\'m your AI trading assistant. Ask me about prices, market analysis, or to execute trades. What would you like to know?' }
  }
  return request<ChatApiResponse>('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message }),
  })
}

export async function getAnalysis(symbol: string): Promise<Analysis & { asset: string }> {
  if (USE_MOCK) {
    return {
      asset: symbol,
      verdict: 'BUY',
      confidence: 78,
      signals: { technical: 82, financial: 71, news: 65 },
      summary: `${symbol} shows strong bullish momentum with RSI recovering from oversold territory. Volume is increasing on up-moves indicating institutional accumulation.`,
    }
  }
  return request<Analysis & { asset: string }>(`/api/analysis/${symbol}`)
}

export async function createOrder(symbol: string, side: 'buy' | 'sell', amount: number): Promise<Order> {
  if (USE_MOCK) {
    return {
      id: `ord-${Date.now()}`,
      symbol,
      side,
      amount,
      fill_price: MOCK_PRICES[symbol]?.price ?? 0,
      status: 'filled',
      created_at: new Date().toISOString(),
    }
  }
  return request<Order>('/api/order', {
    method: 'POST',
    body: JSON.stringify({ symbol, side, amount }),
  })
}

export async function getLeaderboard(): Promise<Strategy[]> {
  if (USE_MOCK) return MOCK_STRATEGIES
  return request<Strategy[]>('/api/leaderboard')
}

export async function getHistory(): Promise<TradeHistoryItem[]> {
  if (USE_MOCK) return MOCK_HISTORY
  return request<TradeHistoryItem[]>('/api/history')
}

export async function createStrategy(params: StrategyCreate): Promise<Strategy> {
  if (USE_MOCK) {
    return {
      ...params,
      id: `strat-${Date.now()}`,
      is_deployed: false,
      backtest: { total_return: 24.5, win_rate: 61, num_trades: 33, max_drawdown: 9.1, avg_duration: 8 },
      risk_score: 45,
      risk_label: 'MEDIUM',
      composite_score: 71.2,
      created_at: new Date().toISOString(),
    }
  }
  return request<Strategy>('/api/strategies', {
    method: 'POST',
    body: JSON.stringify(params),
  })
}

export async function forkStrategy(id: string): Promise<Strategy> {
  if (USE_MOCK) {
    const base = MOCK_STRATEGIES.find(s => s.id === id) ?? MOCK_STRATEGIES[0]
    return { ...base, id: `strat-${Date.now()}`, name: `Fork of ${base.name}`, forked_from: id, is_deployed: false, created_at: new Date().toISOString() }
  }
  return request<Strategy>(`/api/strategies/${id}/fork`, { method: 'POST' })
}

export async function deployStrategy(id: string): Promise<{ deployed: boolean }> {
  if (USE_MOCK) return { deployed: true }
  return request<{ deployed: boolean }>(`/api/strategies/${id}/deploy`, { method: 'POST' })
}

export async function parseNLStrategy(text: string): Promise<Partial<StrategyCreate>> {
  if (USE_MOCK) {
    return {
      name: 'AI Generated Strategy',
      asset: 'ETH',
      entry_type: 'momentum',
      entry_threshold: 3.0,
      timeframe: '1h',
      exit_profit: 8.0,
      stop_loss: 4.0,
      position_size_pct: 20,
    }
  }
  return request<Partial<StrategyCreate>>('/api/strategies/parse-nl', {
    method: 'POST',
    body: JSON.stringify({ text }),
  })
}
