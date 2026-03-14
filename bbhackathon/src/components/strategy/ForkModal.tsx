import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { StrategyForm } from './StrategyForm'
import { BacktestResult } from './BacktestResult'
import { Button } from '../ui/Button'
import { Spinner } from '../ui/Spinner'
import { useStrategyStore } from '../../store/strategyStore'
import { useStrategies } from '../../hooks/useStrategies'
import { useTradeStore } from '../../store/tradeStore'
import { api } from '../../lib/api'
import type { Strategy, StrategyFormValues } from '../../types/strategy'
import type { PendingOrder } from '../../types/trade'
import { useChatStore } from '../../store/chatStore'

export function ForkModal() {
  const { isForkModalOpen, forkTarget, closeFork } = useStrategyStore()
  const { forkStrategy, rebacktest } = useStrategies()
  const { setPendingOrder } = useTradeStore()
  const { addAssistantMessage } = useChatStore()

  const [forked, setForked] = useState<Strategy | null>(null)
  const [backtested, setBacktested] = useState(false)
  const [deploying, setDeploying] = useState(false)
  const [step, setStep] = useState<'edit' | 'backtest' | 'deploy'>('edit')

  if (!forkTarget) return null

  const handleForkAndEdit = async (values: StrategyFormValues) => {
    // Fork the original, then update with new values
    const f = await forkStrategy(forkTarget.id)
    // Create a new strategy with the edited values
    const updated = await api.createStrategy({ ...values, forked_from: forkTarget.id }) as Strategy
    setForked(updated)
    setStep('backtest')
    setBacktested(true)
  }

  const handleDeploy = async () => {
    if (!forked) return
    setDeploying(true)
    try {
      const price = await api.price(forked.asset)
      const order: PendingOrder = {
        asset: forked.asset,
        side: 'buy',
        amount: 0.1,
        estimated_price: price.price,
        strategy_id: forked.id,
      }
      setPendingOrder(order)
      addAssistantMessage('trade_confirm', 'Confirm deploy trade', order)
      handleClose()
    } finally {
      setDeploying(false)
    }
  }

  const handleClose = () => {
    closeFork()
    setForked(null)
    setBacktested(false)
    setStep('edit')
  }

  const initialValues: Partial<StrategyFormValues> = {
    name: `${forkTarget.name} (Fork)`,
    asset: forkTarget.asset,
    entry_type: forkTarget.entry_type,
    entry_threshold: forkTarget.entry_threshold,
    timeframe: forkTarget.timeframe,
    exit_profit: forkTarget.exit_profit,
    stop_loss: forkTarget.stop_loss,
    position_size_pct: forkTarget.position_size_pct,
  }

  return (
    <Modal isOpen={isForkModalOpen} onClose={handleClose} title={`Fork: ${forkTarget.name}`} width="max-w-xl">
      <div className="space-y-4">
        {!backtested ? (
          <>
            <p className="text-xs text-[#94a3b8]">
              Forked from <span className="text-[#00F5C4]">{forkTarget.name}</span>.
              Adjust the parameters and run a new backtest before deploying.
            </p>
            <StrategyForm
              initialValues={initialValues}
              onSubmit={handleForkAndEdit}
              submitLabel="Save & Backtest"
            />
          </>
        ) : (
          <>
            {forked?.backtest_result && (
              <BacktestResult result={forked.backtest_result} riskScore={forked.ai_risk_score} />
            )}

            <div className="flex gap-2">
              <Button
                onClick={handleDeploy}
                disabled={deploying}
                className="flex-1"
              >
                {deploying ? <><Spinner size={14} /> Deploying...</> : 'Deploy to Liquid'}
              </Button>
              <Button variant="secondary" onClick={handleClose}>
                Cancel
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
