import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { StrategyForm } from './StrategyForm'
import { NLStrategyInput } from './NLStrategyInput'
import { BacktestResult } from './BacktestResult'
import { useStrategyStore } from '../../store/strategyStore'
import { useStrategies } from '../../hooks/useStrategies'
import type { Strategy, StrategyFormValues } from '../../types/strategy'

export function StrategyBuilder() {
  const { isBuilderOpen, closeBuilder, builderInitialValues } = useStrategyStore()
  const { createStrategy } = useStrategies()
  const [created, setCreated] = useState<Strategy | null>(null)
  const [nlInitial, setNlInitial] = useState<Partial<StrategyFormValues> | null>(null)

  const handleCreate = async (values: StrategyFormValues) => {
    const s = await createStrategy(values)
    setCreated(s)
  }

  const handleClose = () => {
    closeBuilder()
    setCreated(null)
    setNlInitial(null)
  }

  const initial = nlInitial ?? builderInitialValues ?? undefined

  return (
    <Modal isOpen={isBuilderOpen} onClose={handleClose} title="Create Strategy" width="max-w-xl">
      {created ? (
        <div className="space-y-4">
          <p className="text-sm text-[#10B981]">Strategy created successfully!</p>
          {created.backtest_result && (
            <BacktestResult result={created.backtest_result} riskScore={created.ai_risk_score} />
          )}
          <button
            onClick={handleClose}
            className="text-xs text-[#94a3b8] hover:text-[#e2e8f0] transition-colors"
          >
            Close and view on leaderboard →
          </button>
        </div>
      ) : (
        <>
          <NLStrategyInput onParsed={(vals) => setNlInitial(vals)} />
          <StrategyForm
            initialValues={initial as Partial<StrategyFormValues>}
            onSubmit={handleCreate}
          />
        </>
      )}
    </Modal>
  )
}
