import { create } from 'zustand'
import type { Strategy, StrategyFormValues } from '../types/strategy'

interface StrategyStore {
  strategies: Strategy[]
  leaderboard: Strategy[]
  activeStrategy: Strategy | null
  isBuilderOpen: boolean
  isForkModalOpen: boolean
  forkTarget: Strategy | null
  builderInitialValues: Partial<StrategyFormValues> | null

  setStrategies: (s: Strategy[]) => void
  setLeaderboard: (s: Strategy[]) => void
  addStrategy: (s: Strategy) => void
  updateStrategy: (s: Strategy) => void

  openBuilder: (initial?: Partial<StrategyFormValues>) => void
  closeBuilder: () => void
  openFork: (strategy: Strategy) => void
  closeFork: () => void
}

export const useStrategyStore = create<StrategyStore>((set) => ({
  strategies: [],
  leaderboard: [],
  activeStrategy: null,
  isBuilderOpen: false,
  isForkModalOpen: false,
  forkTarget: null,
  builderInitialValues: null,

  setStrategies: (s) => set({ strategies: s }),
  setLeaderboard: (s) => set({ leaderboard: s }),
  addStrategy: (s) => set((state) => ({ strategies: [...state.strategies, s] })),
  updateStrategy: (s) =>
    set((state) => ({
      strategies: state.strategies.map((x) => (x.id === s.id ? s : x)),
      leaderboard: state.leaderboard.map((x) => (x.id === s.id ? s : x)),
    })),

  openBuilder: (initial) =>
    set({ isBuilderOpen: true, builderInitialValues: initial ?? null }),
  closeBuilder: () =>
    set({ isBuilderOpen: false, builderInitialValues: null }),

  openFork: (strategy) =>
    set({ isForkModalOpen: true, forkTarget: strategy }),
  closeFork: () =>
    set({ isForkModalOpen: false, forkTarget: null }),
}))
