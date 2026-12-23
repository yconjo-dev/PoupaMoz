import { useMemo } from 'react'
import { useStore } from '@/store/useStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { formatCurrency, ensureDate } from '@/lib/utils'
import { CATEGORIES, MINIMUM_WAGE_MZN } from '@/lib/constants'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

export function Analytics() {
  const { transactions, currency } = useStore()

  const analytics = useMemo(() => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    const currentMonthTransactions = transactions.filter((t) => {
      const tDate = ensureDate(t.date)
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear
    })

    // Despesas por categoria
    const expensesByCategory = new Map<string, number>()
    currentMonthTransactions
      .filter((t) => t.type === 'despesa')
      .forEach((t) => {
        const existing = expensesByCategory.get(t.category) || 0
        expensesByCategory.set(t.category, existing + Math.abs(t.amount))
      })

    const categoryData = Array.from(expensesByCategory.entries())
      .map(([category, amount]) => ({
        category,
        label: CATEGORIES[category as keyof typeof CATEGORIES].label,
        amount,
        color: CATEGORIES[category as keyof typeof CATEGORIES].color,
      }))
      .sort((a, b) => b.amount - a.amount)

    // Receitas e despesas
    const totalIncome = currentMonthTransactions
      .filter((t) => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0)

    const totalExpenses = Math.abs(
      currentMonthTransactions
        .filter((t) => t.type === 'despesa')
        .reduce((sum, t) => sum + t.amount, 0)
    )

    // Comparação com salário mínimo
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0
    const minimumWageComparison = (totalExpenses / MINIMUM_WAGE_MZN) * 100

    // Maior despesa
    const largestExpense = currentMonthTransactions
      .filter((t) => t.type === 'despesa')
      .sort((a, b) => a.amount - b.amount)[0]

    // Média de gastos diários
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
    const avgDailyExpense = totalExpenses / daysInMonth

    return {
      categoryData,
      totalIncome,
      totalExpenses,
      savingsRate,
      minimumWageComparison,
      largestExpense,
      avgDailyExpense,
    }
  }, [transactions])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Análise detalhada das suas finanças
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Taxa de Poupança</p>
                <p className="text-2xl font-bold text-primary mt-2">
                  {analytics.savingsRate.toFixed(1)}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Gasto Diário Médio</p>
                <p className="text-2xl font-bold mt-2">
                  {formatCurrency(analytics.avgDailyExpense, currency)}
                </p>
              </div>
              <TrendingDown className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">vs Salário Mínimo</p>
                <p className="text-2xl font-bold mt-2">
                  {analytics.minimumWageComparison.toFixed(0)}%
                </p>
                <p className="text-xs text-gray-500 mt-1">das despesas</p>
              </div>
              <AlertCircle className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Maior Despesa</p>
              {analytics.largestExpense ? (
                <>
                  <p className="text-lg font-bold text-red-600 mt-2">
                    {formatCurrency(Math.abs(analytics.largestExpense.amount), currency)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {analytics.largestExpense.description}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-500 mt-2">Sem despesas</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Despesas por Categoria</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="label"
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value, currency)}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="amount" name="Valor">
                  {analytics.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>💡 Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {analytics.savingsRate < 20 && (
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  ⚠️ Taxa de poupança baixa
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  Tente poupar pelo menos 20% da sua receita mensal para ter uma situação
                  financeira mais saudável.
                </p>
              </div>
            )}
            {analytics.savingsRate >= 20 && (
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm font-medium text-green-800 dark:text-green-200">
                  ✅ Boa taxa de poupança!
                </p>
                <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                  Está a poupar {analytics.savingsRate.toFixed(0)}% da sua receita. Continue
                  assim!
                </p>
              </div>
            )}
            {analytics.categoryData.length > 0 && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                  📊 Maior categoria de gastos
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                  {analytics.categoryData[0].label} representa{' '}
                  {((analytics.categoryData[0].amount / analytics.totalExpenses) * 100).toFixed(0)}%
                  das suas despesas totais.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🎯 Recomendações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p className="text-sm font-medium text-purple-800 dark:text-purple-200">
                Regra 50-30-20
              </p>
              <div className="mt-2 space-y-1 text-sm text-purple-700 dark:text-purple-300">
                <p>• 50% para necessidades básicas</p>
                <p>• 30% para desejos</p>
                <p>• 20% para poupança/investimentos</p>
              </div>
            </div>
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <p className="text-sm font-medium text-indigo-800 dark:text-indigo-200">
                💰 Fundo de Emergência
              </p>
              <p className="text-sm text-indigo-700 dark:text-indigo-300 mt-1">
                Recomendamos ter 3-6 meses de despesas guardadas (
                {formatCurrency(analytics.totalExpenses * 3, currency)} -{' '}
                {formatCurrency(analytics.totalExpenses * 6, currency)}).
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
