import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'
import { Spinner } from '../ui/Spinner'
import type { StrategyFormValues } from '../../types/strategy'

interface NLStrategyInputProps {
  onParsed: (values: Partial<StrategyFormValues>) => void
}

const EXAMPLES = [
  'Buy ETH when it rises 3% in 30 minutes, sell at +2%, stop loss 1%',
  'Buy BTC when RSI drops below 30, exit at +5%, stop loss 2%',
  'Buy SOL on 4% dip from recent high, take profit 3%, stop loss 1.5%',
]

export function NLStrategyInput({ onParsed }: NLStrategyInputProps) {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const parse = async () => {
    if (!text.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: `create a strategy: ${text}` }),
      })
      const json = await res.json()
      if (json.data) {
        onParsed(json.data as Partial<StrategyFormValues>)
      } else {
        setError('Could not parse strategy. Try the form below.')
      }
    } catch {
      setError('Backend not reachable. Use the form below.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3 mb-6 pb-6 border-b border-[#1e2a3b]">
      <div className="flex items-center gap-2">
        <Sparkles size={12} style={{ color: '#00F5C4' }} />
        <span className="text-xs text-[#94a3b8]">Describe your strategy in plain English:</span>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Buy ETH when it rises 3% in 30 minutes..."
        rows={2}
        className="w-full resize-none rounded border border-[#1e2a3b] bg-[#0A0E1A] px-3 py-2 text-sm text-[#e2e8f0] placeholder-[#94a3b8] outline-none focus:border-[#00F5C4]/50 font-mono"
      />

      {error && <p className="text-xs text-[#EF4444]">{error}</p>}

      <div className="flex items-center gap-2">
        <Button size="sm" onClick={parse} disabled={!text.trim() || loading} variant="secondary">
          {loading ? <><Spinner size={12} /> Parsing...</> : <><Sparkles size={12} /> Parse with AI</>}
        </Button>
        <span className="text-xs text-[#64748b]">or use the form below</span>
      </div>

      <div className="space-y-1">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => setText(ex)}
            className="block text-xs text-[#64748b] hover:text-[#94a3b8] text-left transition-colors"
          >
            → {ex}
          </button>
        ))}
      </div>
    </div>
  )
}
