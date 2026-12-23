import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Plus, Target, Pencil, Trash2 } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Goal } from '@/types'
import { GoalForm } from '@/components/forms/GoalForm'
import { Dialog } from '@/components/ui/Dialog'

export function Goals() {
  const { goals, currency, addGoal, updateGoal, deleteGoal } = useStore()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState<Goal | undefined>()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const sortedGoals = [...goals].sort((a, b) => {
    const aProgress = (a.currentAmount / a.targetAmount) * 100
    const bProgress = (b.currentAmount / b.targetAmount) * 100
    return bProgress - aProgress
  })

  const handleAddGoal = (data: Omit<Goal, 'id' | 'createdAt'>) => {
    addGoal({
      ...data,
      id: `goal-${Date.now()}`,
      createdAt: new Date(),
    })
  }

  const handleEditGoal = (data: Omit<Goal, 'id' | 'createdAt'>) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, data)
      setEditingGoal(undefined)
    }
  }

  const handleDeleteGoal = () => {
    if (deletingId) {
      deleteGoal(deletingId)
      setDeletingId(null)
    }
  }

  const handleOpenEdit = (goal: Goal) => {
    setEditingGoal(goal)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingGoal(undefined)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Metas de Poupança
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Acompanhe o progresso das suas metas financeiras
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Meta
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total de Metas</p>
            <p className="text-2xl font-bold mt-2">{goals.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Metas Concluídas</p>
            <p className="text-2xl font-bold text-green-600 mt-2">
              {goals.filter((g) => g.currentAmount >= g.targetAmount).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Poupado</p>
            <p className="text-2xl font-bold text-primary mt-2">
              {formatCurrency(
                goals.reduce((sum, g) => sum + g.currentAmount, 0),
                currency
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedGoals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100
          const isCompleted = progress >= 100
          const remaining = goal.targetAmount - goal.currentAmount

          return (
            <Card key={goal.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Target className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.name}</CardTitle>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Meta até {formatDate(goal.deadline)}
                      </p>
                    </div>
                  </div>
                  {isCompleted && <Badge variant="success">Concluída</Badge>}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {progress.toFixed(0)}% concluído
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {formatCurrency(goal.currentAmount, currency)} de{' '}
                        {formatCurrency(goal.targetAmount, currency)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          isCompleted ? 'bg-green-500' : 'bg-primary'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Faltam</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {isCompleted ? '🎉 Meta atingida!' : formatCurrency(remaining, currency)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleOpenEdit(goal)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setDeletingId(goal.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {goals.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Nenhuma meta criada
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Comece a definir metas para organizar melhor as suas poupanças
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Criar Primeira Meta
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Formulário de Meta */}
      <GoalForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={editingGoal ? handleEditGoal : handleAddGoal}
        goal={editingGoal}
        mode={editingGoal ? 'edit' : 'create'}
      />

      {/* Dialog de Confirmação */}
      <Dialog
        isOpen={deletingId !== null}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteGoal}
        title="Deletar Meta"
        description="Tem certeza que deseja deletar esta meta? Esta ação não pode ser desfeita."
        confirmText="Deletar"
        cancelText="Cancelar"
      />
    </div>
  )
}
