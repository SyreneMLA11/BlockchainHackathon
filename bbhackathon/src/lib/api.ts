// TODO: Set VITE_API_URL in .env for production deployment
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }))
    throw new Error(err.detail ?? `HTTP ${res.status}`)
  }
  return res.json()
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }))
    throw new Error(err.detail ?? `HTTP ${res.status}`)
  }
  return res.json()
}

export const api = {
  chat: (message: string) =>
    post<{ type: string; content: string; data: unknown }>('/api/chat', { message }),

  price: (symbol: string) =>
    get<{ symbol: string; price: number; change_24h: number; volume_24h: number }>(`/api/price/${symbol}`),

  candles: (symbol: string, timeframe = '1h', limit = 168) =>
    get<{ candles: unknown[] }>(`/api/candles/${symbol}?timeframe=${timeframe}&limit=${limit}`),

  analysis: (symbol: string) =>
    get<{
      asset: string
      verdict: string
      confidence: number
      signals: { technical: { score: number; label: string }; financial: { score: number; label: string }; news: { score: number; label: string } }
      summary: string
      price: number
      timestamp: string
    }>(`/api/analysis/${symbol}`),

  account: () =>
    get<{ balances: Record<string, number>; total_usd_value: number }>('/api/account'),

  order: (symbol: string, side: string, amount: number, strategy_id?: string | null) =>
    post<{ id: string; symbol: string; side: string; amount: number; price: number; status: string }>('/api/order', {
      symbol,
      side,
      amount,
      strategy_id: strategy_id ?? null,
    }),

  strategies: () => get<unknown[]>('/api/strategies'),

  createStrategy: (payload: unknown) => post<unknown>('/api/strategies', payload),

  forkStrategy: (id: string) => post<unknown>(`/api/strategies/${id}/fork`, {}),

  backtestStrategy: (id: string) => post<unknown>(`/api/strategies/${id}/backtest`, {}),

  deployStrategy: (id: string) => post<unknown>(`/api/strategies/${id}/deploy`, {}),

  leaderboard: () => get<unknown[]>('/api/leaderboard'),

  history: () => get<unknown[]>('/api/history'),
}
