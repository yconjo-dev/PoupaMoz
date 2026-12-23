import { useMemo } from 'react'
import { useStore } from '@/store/useStore'
import { StatCard } from '@/components/dashboard/StatCard'
import { MonthlyOverview } from '@/components/dashboard/MonthlyOverview'
import { ExpensesByCategory } from '@/components/dashboard/ExpensesByCategory'
import { RecentTransactions } from '@/components/dashboard/RecentTransactions'
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react'
import { CategoryStats, MonthlyStats } from '@/types'
import { getMonthName, ensureDate } from '@/lib/utils'

export function Dashboard() {
  const { transactions, currency } = useStore()

  const stats = useMemo(() => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    // Transações do mês atual
    const currentMonthTransactions = transactions.filter((t) => {
      const tDate = ensureDate(t.date)
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear
    })

    // Transações do mês anterior
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear
    const lastMonthTransactions = transactions.filter((t) => {
      const tDate = ensureDate(t.date)
      return tDate.getMonth() === lastMonth && tDate.getFullYear() === lastMonthYear
    })

    // Cálculos do mês atual
    const currentIncome = currentMonthTransactions
      .filter((t) => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0)

    const currentExpenses = Math.abs(
      currentMonthTransactions
        .filter((t) => t.type === 'despesa')
        .reduce((sum, t) => sum + t.amount, 0)
    )

    const currentSavings = currentIncome - currentExpenses

    // Cálculos do mês anterior
    const lastIncome = lastMonthTransactions
      .filter((t) => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0)

    const lastExpenses = Math.abs(
      lastMonthTransactions
        .filter((t) => t.type === 'despesa')
        .reduce((sum, t) => sum + t.amount, 0)
    )

    const lastSavings = lastIncome - lastExpenses

    // Calcular tendências
    const incomeTrend = lastIncome > 0 ? ((currentIncome - lastIncome) / lastIncome) * 100 : 0
    const expensesTrend = lastExpenses > 0 ? ((currentExpenses - lastExpenses) / lastExpenses) * 100 : 0
    const savingsTrend = lastSavings > 0 ? ((currentSavings - lastSavings) / lastSavings) * 100 : 0

    return {
      income: currentIncome,
      expenses: currentExpenses,
      savings: currentSavings,
      balance: currentIncome - currentExpenses,
      incomeTrend,
      expensesTrend,
      savingsTrend,
    }
  }, [transactions])

  // Dados mensais para o gráfico (últimos 6 meses)
  const monthlyData: MonthlyStats[] = useMemo(() => {
    const data: MonthlyStats[] = []
    const now = new Date()

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const month = date.getMonth()
      const year = date.getFullYear()

      const monthTransactions = transactions.filter((t) => {
        const tDate = ensureDate(t.date)
        return tDate.getMonth() === month && tDate.getFullYear() === year
      })

      const income = monthTransactions
        .filter((t) => t.type === 'receita')
        .reduce((sum, t) => sum + t.amount, 0)

      const expenses = Math.abs(
        monthTransactions
          .filter((t) => t.type === 'despesa')
          .reduce((sum, t) => sum + t.amount, 0)
      )

      data.push({
        month: getMonthName(month).substring(0, 3),
        income,
        expenses,
        savings: income - expenses,
      })
    }

    return data
  }, [transactions])

  // Despesas por categoria (mês atual)
  const categoryData: CategoryStats[] = useMemo(() => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    const currentMonthExpenses = transactions.filter((t) => {
      const tDate = ensureDate(t.date)
      return (
        t.type === 'despesa' &&
        tDate.getMonth() === currentMonth &&
        tDate.getFullYear() === currentYear
      )
    })

    const categoryMap = new Map<string, { amount: number; count: number }>()

    currentMonthExpenses.forEach((t) => {
      const existing = categoryMap.get(t.category) || { amount: 0, count: 0 }
      categoryMap.set(t.category, {
        amount: existing.amount + Math.abs(t.amount),
        count: existing.count + 1,
      })
    })

    const total = Array.from(categoryMap.values()).reduce((sum, item) => sum + item.amount, 0)

    return Array.from(categoryMap.entries())
      .map(([category, { amount, count }]) => ({
        category: category as any,
        amount,
        percentage: (amount / total) * 100,
        transactions: count,
      }))
      .sort((a, b) => b.amount - a.amount)
  }, [transactions])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Visão geral das suas finanças pessoais
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Receitas do Mês"
          value={stats.income}
          icon={TrendingUp}
          trend={stats.incomeTrend}
          currency={currency}
        />
        <StatCard
          title="Despesas do Mês"
          value={stats.expenses}
          icon={TrendingDown}
          trend={stats.expensesTrend}
          currency={currency}
        />
        <StatCard
          title="Poupança do Mês"
          value={stats.savings}
          icon={PiggyBank}
          trend={stats.savingsTrend}
          currency={currency}
        />
        <StatCard
          title="Saldo Actual"
          value={stats.balance}
          icon={Wallet}
          currency={currency}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyOverview data={monthlyData} />
        <ExpensesByCategory data={categoryData} />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions transactions={transactions} limit={8} />
    </div>
  )
}
