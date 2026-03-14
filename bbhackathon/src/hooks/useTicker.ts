import { useState, useEffect, useRef } from 'react'
import { getPrice } from '../lib/api'
import type { Price } from '../types'

const SYMBOLS = ['BTC', 'ETH', 'SOL']
const POLL_INTERVAL = 5000

export function useTicker() {
  const [prices, setPrices] = useState<Map<string, Price>>(new Map())
  const [loading, setLoading] = useState(true)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  async function fetchAll() {
    try {
      const results = await Promise.all(SYMBOLS.map(s => getPrice(s)))
      setPrices(new Map(results.map(p => [p.symbol, p])))
    } catch (e) {
      console.error('Ticker fetch failed:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAll()
    intervalRef.current = setInterval(fetchAll, POLL_INTERVAL)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return { prices, loading }
}
