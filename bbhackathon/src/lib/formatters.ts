export function formatPrice(price: number, symbol?: string): string {
  if (symbol === 'SOL' || price < 1000) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }
  return `$${price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}

export function formatChange(change: number): string {
  const sign = change >= 0 ? '+' : ''
  return `${sign}${change.toFixed(2)}%`
}

export function formatVolume(vol: number): string {
  if (vol >= 1_000_000_000) return `$${(vol / 1_000_000_000).toFixed(1)}B`
  if (vol >= 1_000_000) return `$${(vol / 1_000_000).toFixed(1)}M`
  return `$${vol.toLocaleString('en-US')}`
}

export function formatPct(value: number, decimals = 1): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(decimals)}%`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function riskColor(score: number): string {
  if (score <= 30) return '#10B981'
  if (score <= 60) return '#F59E0B'
  return '#EF4444'
}

export function riskLabel(score: number): string {
  if (score <= 30) return 'LOW RISK'
  if (score <= 60) return 'MEDIUM RISK'
  return 'HIGH RISK'
}

export function verdictColor(verdict: string): string {
  if (verdict === 'BUY') return '#10B981'
  if (verdict === 'SELL') return '#EF4444'
  return '#F59E0B'
}
