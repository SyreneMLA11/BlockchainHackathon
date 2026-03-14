import { useState } from 'react'
import { Button } from '../ui/Button'
import { Spinner } from '../ui/Spinner'
import type { StrategyFormValues, AssetSymbol, EntryType, Timeframe } from '../../types/strategy'

interface StrategyFormProps {
  initialValues?: Partial<StrategyFormValues>
  onSubmit: (values: StrategyFormValues) => Promise<void>
  submitLabel?: string
}

const DEFAULTS: StrategyFormValues = {
  name: '',
  asset: 'ETH',
  entry_type: 'momentum',
  entry_threshold: 3.0,
  timeframe: '1h',
  exit_profit: 2.0,
  stop_loss: 1.0,
  position_size_pct: 20,
}

// TODO: Add more entry condition types (VWAP, MA crossover, volume spike)
const ENTRY_TYPES: { value: EntryType; label: string }[] = [
  { value: 'momentum', label: 'Momentum (price surge %)' },
  { value: 'dip_buy', label: 'Dip Buy (price drop %)' },
  { value: 'rsi', label: 'RSI Oversold' },
  { value: 'breakout', label: 'Breakout (above range %)' },
  { value: 'custom', label: 'Custom' },
]

const inputClass = 'w-full rounded border border-[#1e2a3b] bg-[#0A0E1A] px-3 py-2 text-sm text-[#e2e8f0] outline-none focus:border-[#00F5C4]/50 font-mono'
const labelClass = 'block text-xs uppercase tracking-widest text-[#94a3b8] mb-1 font-semibold'

export function StrategyForm({ initialValues, onSubmit, submitLabel = 'Save & Backtest' }: StrategyFormProps) {
  const [values, setValues] = useState<StrategyFormValues>({ ...DEFAULTS, ...initialValues })
  const [loading, setLoading] = useState(false)

  const set = <K extends keyof StrategyFormValues>(key: K, val: StrategyFormValues[K]) =>
    setValues((v) => ({ ...v, [key]: val }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!values.name.trim()) return
    setLoading(true)
    try {
      await onSubmit(values)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className={labelClass}>Strategy Name</label>
          <input
            className={inputClass}
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            placeholder="e.g. ETH Momentum v2"
            required
          />
        </div>

        <div>
          <label className={labelClass}>Asset</label>
          <select className={inputClass} value={values.asset} onChange={(e) => set('asset', e.target.value as AssetSymbol)}>
            {['BTC', 'ETH', 'SOL'].map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass}>Timeframe</label>
          <select className={inputClass} value={values.timeframe} onChange={(e) => set('timeframe', e.target.value as Timeframe)}>
            {['15m', '30m', '1h', '4h'].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass}>Entry Condition</label>
          <select className={inputClass} value={values.entry_type} onChange={(e) => set('entry_type', e.target.value as EntryType)}>
            {ENTRY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass}>
            {values.entry_type === 'rsi' ? 'RSI Threshold (buy below)' : 'Entry Threshold (%)'}
          </label>
          <input
            className={inputClass}
            type="number"
            step="0.1"
            min="0.1"
            value={values.entry_threshold}
            onChange={(e) => set('entry_threshold', Number(e.target.value))}
          />
        </div>

        <div>
          <label className={labelClass}>Take Profit (%)</label>
          <input
            className={inputClass}
            type="number"
            step="0.1"
            min="0.1"
            value={values.exit_profit}
            onChange={(e) => set('exit_profit', Number(e.target.value))}
          />
        </div>

        <div>
          <label className={labelClass}>Stop Loss (%)</label>
          <input
            className={inputClass}
            type="number"
            step="0.1"
            min="0.1"
            value={values.stop_loss}
            onChange={(e) => set('stop_loss', Number(e.target.value))}
          />
        </div>

        <div className="col-span-2">
          <label className={labelClass}>Position Size: {values.position_size_pct}% of balance</label>
          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={values.position_size_pct}
            onChange={(e) => set('position_size_pct', Number(e.target.value))}
            className="w-full accent-[#00F5C4]"
          />
          <div className="flex justify-between text-xs text-[#64748b] mt-1">
            <span>5% (Conservative)</span>
            <span>50% (Aggressive)</span>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={loading || !values.name.trim()}>
        {loading ? <><Spinner size={14} /> Running backtest...</> : submitLabel}
      </Button>
    </form>
  )
}
