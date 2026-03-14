import { useEffect } from 'react'
import { Plus } from 'lucide-react'
import { StrategyCard } from '../components/cards/StrategyCard'
import { StrategyBuilder } from '../components/strategy/StrategyBuilder'
import { ForkModal } from '../components/strategy/ForkModal'
import { Button } from '../components/ui/Button'
import { useStrategies } from '../hooks/useStrategies'
import { useStrategyStore } from '../store/strategyStore'
import type { Strategy } from '../types/strategy'

export function Strategies() {
  const { fetchStrategies, deployStrategy } = useStrategies()
  const { strategies, openBuilder, openFork } = useStrategyStore()

  useEffect(() => {
    fetchStrategies()
  }, [])

  const userStrategies = strategies.filter((s) => s.creator === 'user')

  return (
    <>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-[#00F5C4]">My Strategies</h1>
            <p className="text-xs text-[#94a3b8] mt-1">{userStrategies.length} strategies</p>
          </div>
          <Button onClick={() => openBuilder()}>
            <Plus size={14} /> New Strategy
          </Button>
        </div>

        {userStrategies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-3xl mb-4">📊</div>
            <p className="text-sm text-[#94a3b8] mb-4">No strategies yet.</p>
            <Button onClick={() => openBuilder()}>Create your first strategy</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userStrategies.map((s) => (
              <StrategyCard
                key={s.id}
                strategy={s}
                onFork={() => openFork(s)}
                onDeploy={() => deployStrategy(s.id)}
                showActions
              />
            ))}
          </div>
        )}
      </div>

      <StrategyBuilder />
      <ForkModal />
    </>
  )
}
