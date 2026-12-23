import { Transaction } from '@/types'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { formatCurrency, formatDate } from '@/lib/utils'
import { CATEGORIES } from '@/lib/constants'
import { Badge } from '@/components/ui/Badge'

interface RecentTransactionsProps {
  transactions: Transaction[]
  limit?: number
}

export function RecentTransactions({ transactions, limit = 5 }: RecentTransactionsProps) {
  const recentTransactions = transactions.slice(0, limit)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transações Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTransactions.map((transaction) => {
            const category = CATEGORIES[transaction.category]
            const isIncome = transaction.type === 'receita'
            
            return (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{category.icon}</div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {transaction.description}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(transaction.date)} • {category.label}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      isIncome ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {isIncome ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                  </p>
                  {transaction.paymentMethod && (
                    <Badge variant="outline" className="mt-1 text-xs">
                      {transaction.paymentMethod}
                    </Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
