import { useCallback } from 'react'
import { api } from '../lib/api'
import { useStrategyStore } from '../store/strategyStore'
import type { Strategy, StrategyFormValues } from '../types/strategy'

export function useStrategies() {
  const { setStrategies, setLeaderboard, addStrategy, updateStrategy } = useStrategyStore()

  const fetchStrategies = useCallback(async () => {
    const data = await api.strategies()
    setStrategies(data as Strategy[])
  }, [setStrategies])

  const fetchLeaderboard = useCallback(async () => {
    const data = await api.leaderboard()
    setLeaderboard(data as Strategy[])
  }, [setLeaderboard])

  const createStrategy = useCallback(
    async (values: StrategyFormValues): Promise<Strategy> => {
      const created = await api.createStrategy(values)
      addStrategy(created as Strategy)
      // Refresh leaderboard optimistically
      const lb = await api.leaderboard()
      setLeaderboard(lb as Strategy[])
      return created as Strategy
    },
    [addStrategy, setLeaderboard],
  )

  const forkStrategy = useCallback(
    async (id: string): Promise<Strategy> => {
      const forked = await api.forkStrategy(id)
      addStrategy(forked as Strategy)
      return forked as Strategy
    },
    [addStrategy],
  )

  const rebacktest = useCallback(
    async (id: string): Promise<Strategy> => {
      const result = await api.backtestStrategy(id)
      const { strategies } = useStrategyStore.getState()
      const existing = strategies.find((s) => s.id === id)
      if (existing) {
        const updated = { ...existing, ...(result as object) }
        updateStrategy(updated as Strategy)
        return updated as Strategy
      }
      return result as Strategy
    },
    [updateStrategy],
  )

  const deployStrategy = useCallback(
    async (id: string) => {
      await api.deployStrategy(id)
      const { strategies } = useStrategyStore.getState()
      const existing = strategies.find((s) => s.id === id)
      if (existing) updateStrategy({ ...existing, deployed: true })
    },
    [updateStrategy],
  )

  return { fetchStrategies, fetchLeaderboard, createStrategy, forkStrategy, rebacktest, deployStrategy }
}
