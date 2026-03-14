import { useState, useEffect, useRef } from 'react'
import { api } from '../lib/api'

export interface TickerPrice {
  symbol: string
  price: number
  change_24h: number
}

// TODO: Replace polling with WebSocket for real-time price updates
export function useTicker(symbols = ['BTC', 'ETH', 'SOL'], intervalMs = 5000) {
  const [prices, setPrices] = useState<Record<string, TickerPrice>>({
    BTC: { symbol: 'BTC', price: 85420, change_24h: 0 },
    ETH: { symbol: 'ETH', price: 3218, change_24h: 0 },
    SOL: { symbol: 'SOL', price: 152, change_24h: 0 },
  })
  const [prevPrices, setPrevPrices] = useState<Record<string, number>>({})
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchAll = async () => {
    const results = await Promise.allSettled(symbols.map((s) => api.price(s)))
    const next: Record<string, TickerPrice> = {}
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') {
        next[symbols[i]] = r.value as TickerPrice
      }
    })
    if (Object.keys(next).length > 0) {
      setPrevPrices((prev) => {
        const snapshot: Record<string, number> = {}
        Object.entries(next).forEach(([sym, p]) => {
          snapshot[sym] = prev[sym] ?? p.price
        })
        return snapshot
      })
      setPrices((p) => ({ ...p, ...next }))
    }
  }

  useEffect(() => {
    fetchAll()
    timerRef.current = setInterval(fetchAll, intervalMs)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [intervalMs])

  return { prices, prevPrices }
}
