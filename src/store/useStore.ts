import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Transaction, Goal, XitiqueGroup } from '@/types'
import { mockTransactions, mockGoals, mockXitiqueGroups } from '@/data/mockData'

interface AppState {
  transactions: Transaction[]
  goals: Goal[]
  xitiqueGroups: XitiqueGroup[]
  currency: string
  theme: 'light' | 'dark'
  
  // Actions
  addTransaction: (transaction: Transaction) => void
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void
  deleteTransaction: (id: string) => void
  
  addGoal: (goal: Goal) => void
  updateGoal: (id: string, goal: Partial<Goal>) => void
  deleteGoal: (id: string) => void
  
  addXitiqueGroup: (group: XitiqueGroup) => void
  updateXitiqueGroup: (id: string, group: Partial<XitiqueGroup>) => void
  deleteXitiqueGroup: (id: string) => void
  
  setCurrency: (currency: string) => void
  setTheme: (theme: 'light' | 'dark') => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      goals: mockGoals,
      xitiqueGroups: mockXitiqueGroups,
      currency: 'MZN',
      theme: 'light',
      
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [...state.transactions, transaction],
        })),
      
      updateTransaction: (id, transaction) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...transaction } : t
          ),
        })),
      
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),
      
      addGoal: (goal) =>
        set((state) => ({
          goals: [...state.goals, goal],
        })),
      
      updateGoal: (id, goal) =>
        set((state) => ({
          goals: state.goals.map((g) => (g.id === id ? { ...g, ...goal } : g)),
        })),
      
      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),
      
      addXitiqueGroup: (group) =>
        set((state) => ({
          xitiqueGroups: [...state.xitiqueGroups, group],
        })),
      
      updateXitiqueGroup: (id, group) =>
        set((state) => ({
          xitiqueGroups: state.xitiqueGroups.map((g) =>
            g.id === id ? { ...g, ...group } : g
          ),
        })),
      
      deleteXitiqueGroup: (id) =>
        set((state) => ({
          xitiqueGroups: state.xitiqueGroups.filter((g) => g.id !== id),
        })),
      
      setCurrency: (currency) => set({ currency }),
      
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'poupamoz-storage',
    }
  )
)
