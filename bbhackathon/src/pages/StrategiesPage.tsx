import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { getLeaderboard } from '../lib/api'
import { StrategyCard } from '../components/cards/StrategyCard'
import { StrategyBuilder } from '../components/strategy/StrategyBuilder'
import { ForkModal } from '../components/strategy/ForkModal'
import type { Strategy } from '../types'

export function StrategiesPage() {
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [loading, setLoading] = useState(true)
  const [builderOpen, setBuilderOpen] = useState(false)
  const [forkTarget, setForkTarget] = useState<Strategy | null>(null)

  function load() {
    setLoading(true)
    getLeaderboard().then(setStrategies).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 max-w-6xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-bold text-[#e2e8f0]">Strategies</h1>
        <button
          onClick={() => setBuilderOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium
            bg-[#7c3aed] hover:bg-[#9d5cf5] text-white transition-all"
          style={{ boxShadow: '0 0 12px rgba(124,58,237,0.35)' }}
        >
          <Plus size={15} /> New Strategy
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <span className="text-sm text-[#64748b]">Loading strategies...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {strategies.map(s => (
            <StrategyCard key={s.id} data={s} onFork={setForkTarget} />
          ))}
          {strategies.length === 0 && (
            <div className="col-span-3 flex flex-col items-center justify-center h-40 text-center">
              <p className="text-sm text-[#64748b] mb-3">No strategies yet.</p>
              <button
                onClick={() => setBuilderOpen(true)}
                className="text-xs text-[#9d5cf5] hover:text-[#c084fc] transition-colors underline underline-offset-2"
              >
                Create your first strategy
              </button>
            </div>
          )}
        </div>
      )}

      <StrategyBuilder open={builderOpen} onClose={() => setBuilderOpen(false)} onCreated={load} />
      {forkTarget && (
        <ForkModal strategy={forkTarget} open={!!forkTarget} onClose={() => { setForkTarget(null); load() }} />
      )}
    </div>
  )
}
