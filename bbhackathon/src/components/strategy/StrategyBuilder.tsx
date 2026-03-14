import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X, Loader2, Sparkles } from 'lucide-react'
import { createStrategy, parseNLStrategy } from '../../lib/api'
import type { StrategyCreate } from '../../types'

interface StrategyBuilderProps {
  open: boolean
  onClose: () => void
  onCreated?: () => void
}

const DEFAULT_FORM: StrategyCreate = {
  name: '',
  asset: 'ETH',
  entry_type: 'momentum',
  entry_threshold: 3.0,
  timeframe: '1h',
  exit_profit: 8.0,
  stop_loss: 4.0,
  position_size_pct: 20,
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">{label}</label>
      {children}
    </div>
  )
}

const inputCls = 'w-full px-3 py-2 rounded-lg bg-[#0a0a0f] border border-[#2e2e45] text-sm text-[#e2e8f0] outline-none focus:border-[#7c3aed]/50 transition-colors'
const selectCls = `${inputCls} cursor-pointer`

export function StrategyBuilder({ open, onClose, onCreated }: StrategyBuilderProps) {
  const [tab, setTab] = useState<'form' | 'nl'>('form')
  const [form, setForm] = useState<StrategyCreate>(DEFAULT_FORM)
  const [nlText, setNlText] = useState('')
  const [nlLoading, setNlLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function patch(fields: Partial<StrategyCreate>) {
    setForm(prev => ({ ...prev, ...fields }))
  }

  async function handleParseNL() {
    if (!nlText.trim()) return
    setNlLoading(true)
    try {
      const parsed = await parseNLStrategy(nlText)
      setForm(prev => ({ ...prev, ...parsed }))
      setTab('form')
    } finally {
      setNlLoading(false)
    }
  }

  async function handleSubmit() {
    if (!form.name.trim()) return
    setSubmitting(true)
    try {
      await createStrategy(form)
      onCreated?.()
      onClose()
      setForm(DEFAULT_FORM)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={v => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
          w-full max-w-lg bg-[#12121a] border border-[#2e2e45] rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">

          <div className="flex items-center justify-between mb-5">
            <Dialog.Title className="text-base font-bold text-[#e2e8f0]">New Strategy</Dialog.Title>
            <Dialog.Close className="text-[#64748b] hover:text-[#e2e8f0] transition-colors">
              <X size={16} />
            </Dialog.Close>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-5 p-1 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e]">
            {(['form', 'nl'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all
                  ${tab === t
                    ? 'bg-[#7c3aed]/20 text-[#9d5cf5] border border-[#7c3aed]/30'
                    : 'text-[#64748b] hover:text-[#94a3b8]'
                  }`}
              >
                {t === 'form' ? 'Form Builder' : 'Natural Language'}
              </button>
            ))}
          </div>

          {/* NL Tab */}
          {tab === 'nl' && (
            <div className="space-y-4">
              <textarea
                value={nlText}
                onChange={e => setNlText(e.target.value)}
                placeholder={'e.g. "Buy ETH when it drops 5% in 4 hours, take profit at 12%, stop loss at 5%"'}
                rows={5}
                className={`${inputCls} resize-none`}
              />
              <button
                onClick={handleParseNL}
                disabled={!nlText.trim() || nlLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium
                  bg-[#7c3aed]/10 hover:bg-[#7c3aed]/20 text-[#9d5cf5] border border-[#7c3aed]/30
                  disabled:opacity-50 transition-all"
              >
                {nlLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                {nlLoading ? 'Parsing...' : 'Parse with AI'}
              </button>
            </div>
          )}

          {/* Form Tab */}
          {tab === 'form' && (
            <div className="space-y-4">
              <FormField label="Strategy Name">
                <input
                  value={form.name}
                  onChange={e => patch({ name: e.target.value })}
                  placeholder="e.g. ETH Dip Hunter"
                  className={inputCls}
                />
              </FormField>

              <div className="grid grid-cols-2 gap-3">
                <FormField label="Asset">
                  <select value={form.asset} onChange={e => patch({ asset: e.target.value as 'BTC' | 'ETH' | 'SOL' })} className={selectCls}>
                    <option value="BTC">BTC</option>
                    <option value="ETH">ETH</option>
                    <option value="SOL">SOL</option>
                  </select>
                </FormField>

                <FormField label="Entry Type">
                  <select value={form.entry_type} onChange={e => patch({ entry_type: e.target.value as StrategyCreate['entry_type'] })} className={selectCls}>
                    <option value="momentum">Momentum</option>
                    <option value="dip_buy">Dip Buy</option>
                    <option value="breakout">Breakout</option>
                    <option value="rsi">RSI</option>
                    <option value="custom">Custom</option>
                  </select>
                </FormField>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <FormField label="Timeframe">
                  <select value={form.timeframe} onChange={e => patch({ timeframe: e.target.value as StrategyCreate['timeframe'] })} className={selectCls}>
                    <option value="15m">15m</option>
                    <option value="30m">30m</option>
                    <option value="1h">1h</option>
                    <option value="4h">4h</option>
                  </select>
                </FormField>

                <FormField label="Entry Threshold (%)">
                  <input type="number" step="0.5" value={form.entry_threshold}
                    onChange={e => patch({ entry_threshold: parseFloat(e.target.value) })} className={inputCls} />
                </FormField>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <FormField label="Take Profit (%)">
                  <input type="number" step="0.5" value={form.exit_profit}
                    onChange={e => patch({ exit_profit: parseFloat(e.target.value) })} className={inputCls} />
                </FormField>
                <FormField label="Stop Loss (%)">
                  <input type="number" step="0.5" value={form.stop_loss}
                    onChange={e => patch({ stop_loss: parseFloat(e.target.value) })} className={inputCls} />
                </FormField>
                <FormField label="Position Size (%)">
                  <input type="number" step="5" value={form.position_size_pct}
                    onChange={e => patch({ position_size_pct: parseInt(e.target.value) })} className={inputCls} />
                </FormField>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!form.name.trim() || submitting}
                className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all
                  bg-[#7c3aed] hover:bg-[#9d5cf5] text-white disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ boxShadow: form.name.trim() ? '0 0 14px rgba(124,58,237,0.4)' : 'none' }}
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 size={14} className="animate-spin" /> Creating & Backtesting...
                  </span>
                ) : 'Create Strategy'}
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
