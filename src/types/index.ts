export type TransactionType = 'receita' | 'despesa'

export type TransactionCategory =
  | 'habitacao'
  | 'transporte'
  | 'alimentacao'
  | 'comunicacao'
  | 'saude'
  | 'educacao'
  | 'familia'
  | 'negocios'
  | 'eventos'
  | 'lazer'
  | 'vestuario'
  | 'investimento'
  | 'salario'
  | 'freelance'
  | 'outro'

export interface Transaction {
  id: string
  date: Date
  description: string
  amount: number
  type: TransactionType
  category: TransactionCategory
  paymentMethod?: string
  notes?: string
}

export interface Goal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline: Date
  category: string
  createdAt: Date
}

export interface XitiqueGroup {
  id: string
  name: string
  members: XitiqueMember[]
  monthlyAmount: number
  startDate: Date
  currentRound: number
  totalRounds: number
}

export interface XitiqueMember {
  id: string
  name: string
  hasReceived: boolean
  receivedDate?: Date
  roundReceived?: number
}

export interface BudgetCategory {
  category: TransactionCategory
  budgeted: number
  spent: number
}

export interface MonthlyStats {
  month: string
  income: number
  expenses: number
  savings: number
}

export interface CategoryStats {
  category: TransactionCategory
  amount: number
  percentage: number
  transactions: number
}
