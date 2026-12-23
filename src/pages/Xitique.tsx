import { useStore } from '@/store/useStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Plus, Users, CheckCircle, Circle } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

export function Xitique() {
  const { xitiqueGroups, currency } = useStore()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Gestão de Xitique
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Acompanhe os seus grupos de poupança rotativos
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Grupo
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Grupos Activos</p>
            <p className="text-2xl font-bold mt-2">{xitiqueGroups.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Contribuição Mensal</p>
            <p className="text-2xl font-bold text-primary mt-2">
              {formatCurrency(
                xitiqueGroups.reduce((sum, g) => sum + g.monthlyAmount, 0),
                currency
              )}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total de Membros</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">
              {xitiqueGroups.reduce((sum, g) => sum + g.members.length, 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Xitique Groups */}
      <div className="space-y-6">
        {xitiqueGroups.map((group) => {
          const totalAmount = group.monthlyAmount * group.members.length
          const progress = (group.currentRound / group.totalRounds) * 100
          const membersReceived = group.members.filter((m) => m.hasReceived).length

          return (
            <Card key={group.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>{group.name}</CardTitle>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {group.members.length} membros • {formatCurrency(group.monthlyAmount, currency)}/mês
                      </p>
                    </div>
                  </div>
                  <Badge variant={progress === 100 ? 'success' : 'default'}>
                    Ronda {group.currentRound}/{group.totalRounds}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Progress */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        Progresso do Ciclo
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {membersReceived} de {group.members.length} receberam
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Info Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Valor Total/Ronda</p>
                      <p className="text-lg font-bold text-primary mt-1">
                        {formatCurrency(totalAmount, currency)}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Início</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mt-1">
                        {formatDate(group.startDate)}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Total Acumulado</p>
                      <p className="text-lg font-bold text-green-600 mt-1">
                        {formatCurrency(totalAmount * group.currentRound, currency)}
                      </p>
                    </div>
                  </div>

                  {/* Members List */}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                      Membros
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {group.members.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            {member.hasReceived ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <Circle className="h-5 w-5 text-gray-400" />
                            )}
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {member.name}
                              </p>
                              {member.hasReceived && member.receivedDate && (
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  Recebeu em {formatDate(member.receivedDate)}
                                </p>
                              )}
                            </div>
                          </div>
                          {member.hasReceived && (
                            <Badge variant="success" className="text-xs">
                              Ronda {member.roundReceived}
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {xitiqueGroups.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Nenhum grupo de xitique
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Crie um grupo para começar a gerir os seus xitiqu es
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Criar Primeiro Grupo
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
