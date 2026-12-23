import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Goal } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Select } from '@/components/ui/Select'

const goalSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  targetAmount: z.string().min(1, 'Valor é obrigatório'),
  currentAmount: z.string().optional(),
  deadline: z.string().min(1, 'Data é obrigatória'),
  category: z.string().min(1, 'Categoria é obrigatória'),
})

type GoalFormData = z.infer<typeof goalSchema>

interface GoalFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Goal, 'id' | 'createdAt'>) => void
  goal?: Goal
  mode: 'create' | 'edit'
}

const GOAL_CATEGORIES = [
  { value: 'emergencia', label: 'Fundo de Emergência' },
  { value: 'viagem', label: 'Viagem' },
  { value: 'tecnologia', label: 'Tecnologia' },
  { value: 'educacao', label: 'Educação' },
  { value: 'casa', label: 'Casa/Imóvel' },
  { value: 'veiculo', label: 'Veículo' },
  { value: 'casamento', label: 'Casamento' },
  { value: 'outro', label: 'Outro' },
]

export function GoalForm({ isOpen, onClose, onSubmit, goal, mode }: GoalFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<GoalFormData>({
    resolver: zodResolver(goalSchema),
    defaultValues: goal
      ? {
          name: goal.name,
          targetAmount: goal.targetAmount.toString(),
          currentAmount: goal.currentAmount.toString(),
          deadline: new Date(goal.deadline).toISOString().split('T')[0],
          category: goal.category,
        }
      : {
          currentAmount: '0',
        },
  })

  const handleFormSubmit = (data: GoalFormData) => {
    onSubmit({
      name: data.name,
      targetAmount: parseFloat(data.targetAmount),
      currentAmount: parseFloat(data.currentAmount || '0'),
      deadline: new Date(data.deadline),
      category: data.category,
    })

    reset()
    onClose()
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={mode === 'create' ? 'Nova Meta' : 'Editar Meta'}
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={handleClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit(handleFormSubmit)}>
            {mode === 'create' ? 'Adicionar' : 'Salvar'}
          </Button>
        </>
      }
    >
      <form className="space-y-4">
        {/* Nome */}
        <div>
          <Label htmlFor="name">Nome da Meta *</Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="Ex: Viagem às Ilhas Quirimbas"
            className="mt-1"
          />
          {errors.name && (
            <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Categoria */}
        <div>
          <Label htmlFor="category">Categoria *</Label>
          <Select id="category" {...register('category')} className="mt-1">
            <option value="">Selecione uma categoria</option>
            {GOAL_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </Select>
          {errors.category && (
            <p className="text-sm text-red-600 mt-1">{errors.category.message}</p>
          )}
        </div>

        {/* Valores */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="targetAmount">Valor Meta (MT) *</Label>
            <Input
              id="targetAmount"
              type="number"
              step="0.01"
              {...register('targetAmount')}
              placeholder="0.00"
              className="mt-1"
            />
            {errors.targetAmount && (
              <p className="text-sm text-red-600 mt-1">{errors.targetAmount.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="currentAmount">Valor Actual (MT)</Label>
            <Input
              id="currentAmount"
              type="number"
              step="0.01"
              {...register('currentAmount')}
              placeholder="0.00"
              className="mt-1"
            />
          </div>
        </div>

        {/* Data Limite */}
        <div>
          <Label htmlFor="deadline">Data Limite *</Label>
          <Input
            id="deadline"
            type="date"
            {...register('deadline')}
            className="mt-1"
            min={new Date().toISOString().split('T')[0]}
          />
          {errors.deadline && (
            <p className="text-sm text-red-600 mt-1">{errors.deadline.message}</p>
          )}
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 <strong>Dica:</strong> Defina metas realistas e acompanhe seu progresso
            regularmente para manter-se motivado!
          </p>
        </div>
      </form>
    </Modal>
  )
}
