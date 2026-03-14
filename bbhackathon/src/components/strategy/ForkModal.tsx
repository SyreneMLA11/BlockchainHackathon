import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X, Loader2, GitFork, Rocket, RefreshCw } from 'lucide-react'
import { forkStrategy, deployStrategy } from '../../lib/api'
import type { Strategy } from '../../types'

interface ForkModalProps {
  strategy: Strategy
  open: boolean
  onClose: () => void
}

const inputCls = 'w-full px-3 py-2 rounded-lg bg-[#0a0a0f] border border-[#2e2e45] text-sm text-[#e2e8f0] outline-none focus:border-[#7c3aed]/50 transition-colors'

export function ForkModal({ strategy: base, open, onClose }: ForkModalProps) {
  const [name, setName] = useState(`Fork of ${base.name}`)
  const [exitProfit, setExitProfit] = useState(base.exit_profit)
  const [stopLoss, setStopLoss] = useState(base.stop_loss)
  const [positionSize, setPositionSize] = useState(base.position_size_pct)
  const [forking, setForking] = useState(false)
  const [deploying, setDeploying] = useState(false)
  const [forkedId, setForkedId] = useState<string | null>(null)

  async function handleFork() {
    setForking(true)
    try {
      const forked = await forkStrategy(base.id)
      setForkedId(forked.id)
    } finally {
      setForking(false)
    }
  }

  async function handleDeploy() {
    const id = forkedId ?? base.id
    setDeploying(true)
    try {
      await deployStrategy(id)
      onClose()
    } finally {
      setDeploying(false)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={v => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
          w-full max-w-md bg-[#12121a] border border-[#2e2e45] rounded-2xl shadow-2xl p-6">

          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <GitFork size={16} className="text-[#9d5cf5]" />
              <Dialog.Title className="text-base font-bold text-[#e2e8f0]">Fork Strategy</Dialog.Title>
            </div>
            <Dialog.Close className="text-[#64748b] hover:text-[#e2e8f0] transition-colors">
              <X size={16} />
            </Dialog.Close>
          </div>

          {/* Source info */}
          <div className="p-3 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e] mb-5">
            <div className="text-xs text-[#64748b] mb-1">Forking from</div>
            <div className="text-sm font-medium text-[#e2e8f0]">{base.name}</div>
            <div className="text-xs text-[#64748b] mt-0.5">{base.asset} · {base.entry_type} · {base.timeframe}</div>
          </div>

          <div className="space-y-4 mb-5">
            <div>
              <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Fork Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className={inputCls} />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Take Profit %</label>
                <input type="number" step="0.5" value={exitProfit}
                  onChange={e => setExitProfit(parseFloat(e.target.value))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Stop Loss %</label>
                <input type="number" step="0.5" value={stopLoss}
                  onChange={e => setStopLoss(parseFloat(e.target.value))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Position %</label>
                <input type="number" step="5" value={positionSize}
                  onChange={e => setPositionSize(parseInt(e.target.value))} className={inputCls} />
              </div>
            </div>
          </div>

          {forkedId && (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-[#00ff88]/5 border border-[#00ff88]/20 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
              <span className="text-xs text-[#00ff88]">Fork created successfully</span>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleFork}
              disabled={forking || !!forkedId}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium
                bg-[#1a1a27] hover:bg-[#2e2e45] text-[#94a3b8] border border-[#1e1e2e] transition-all
                disabled:opacity-50"
            >
              {forking ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
              {forking ? 'Forking...' : forkedId ? 'Forked' : 'Fork & Backtest'}
            </button>
            <button
              onClick={handleDeploy}
              disabled={deploying}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold
                bg-[#7c3aed] hover:bg-[#9d5cf5] text-white transition-all disabled:opacity-50"
              style={{ boxShadow: '0 0 12px rgba(124,58,237,0.35)' }}
            >
              {deploying ? <Loader2 size={13} className="animate-spin" /> : <Rocket size={13} />}
              {deploying ? 'Deploying...' : 'Deploy'}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
