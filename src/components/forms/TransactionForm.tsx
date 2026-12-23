import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Transaction, TransactionType, TransactionCategory } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Select } from '@/components/ui/Select'
import { CATEGORIES, PAYMENT_METHODS, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/lib/constants'

const transactionSchema = z.object({
  description: z.string().min(3, 'Descrição deve ter pelo menos 3 caracteres'),
  amount: z.string().min(1, 'Valor é obrigatório'),
  type: z.enum(['receita', 'despesa']),
  category: z.string().min(1, 'Categoria é obrigatória'),
  date: z.string().min(1, 'Data é obrigatória'),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
})

type TransactionFormData = z.infer<typeof transactionSchema>

interface TransactionFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Transaction, 'id'>) => void
  transaction?: Transaction
  mode: 'create' | 'edit'
}

export function TransactionForm({ isOpen, onClose, onSubmit, transaction, mode }: TransactionFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: transaction
      ? {
          description: transaction.description,
          amount: Math.abs(transaction.amount).toString(),
          type: transaction.type,
          category: transaction.category,
          date: new Date(transaction.date).toISOString().split('T')[0],
          paymentMethod: transaction.paymentMethod || '',
          notes: transaction.notes || '',
        }
      : {
          type: 'despesa',
          date: new Date().toISOString().split('T')[0],
        },
  })

  const transactionType = watch('type')

  const handleFormSubmit = (data: TransactionFormData) => {
    const amount = parseFloat(data.amount)
    const finalAmount = data.type === 'despesa' ? -Math.abs(amount) : Math.abs(amount)

    onSubmit({
      description: data.description,
      amount: finalAmount,
      type: data.type as TransactionType,
      category: data.category as TransactionCategory,
      date: new Date(data.date),
      paymentMethod: data.paymentMethod,
      notes: data.notes,
    })

    reset()
    onClose()
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const availableCategories = transactionType === 'despesa' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={mode === 'create' ? 'Nova Transação' : 'Editar Transação'}
      size="lg"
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
        {/* Tipo */}
        <div>
          <Label htmlFor="type">Tipo *</Label>
          <Select id="type" {...register('type')} className="mt-1">
            <option value="despesa">Despesa</option>
            <option value="receita">Receita</option>
          </Select>
          {errors.type && (
            <p className="text-sm text-red-600 mt-1">{errors.type.message}</p>
          )}
        </div>

        {/* Descrição */}
        <div>
          <Label htmlFor="description">Descrição *</Label>
          <Input
            id="description"
            {...register('description')}
            placeholder="Ex: Supermercado Shoprite"
            className="mt-1"
          />
          {errors.description && (
            <p className="text-sm text-red-600 mt-1">{errors.description.message}</p>
          )}
        </div>

        {/* Valor e Data */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="amount">Valor (MT) *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              {...register('amount')}
              placeholder="0.00"
              className="mt-1"
            />
            {errors.amount && (
              <p className="text-sm text-red-600 mt-1">{errors.amount.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="date">Data *</Label>
            <Input id="date" type="date" {...register('date')} className="mt-1" />
            {errors.date && (
              <p className="text-sm text-red-600 mt-1">{errors.date.message}</p>
            )}
          </div>
        </div>

        {/* Categoria */}
        <div>
          <Label htmlFor="category">Categoria *</Label>
          <Select id="category" {...register('category')} className="mt-1">
            <option value="">Selecione uma categoria</option>
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORIES[cat].icon} {CATEGORIES[cat].label}
              </option>
            ))}
          </Select>
          {errors.category && (
            <p className="text-sm text-red-600 mt-1">{errors.category.message}</p>
          )}
        </div>

        {/* Método de Pagamento */}
        <div>
          <Label htmlFor="paymentMethod">Método de Pagamento</Label>
          <Select id="paymentMethod" {...register('paymentMethod')} className="mt-1">
            <option value="">Selecione um método</option>
            {PAYMENT_METHODS.map((method) => (
              <option key={method.value} value={method.value}>
                {method.label}
              </option>
            ))}
          </Select>
        </div>

        {/* Notas */}
        <div>
          <Label htmlFor="notes">Notas</Label>
          <textarea
            id="notes"
            {...register('notes')}
            rows={3}
            placeholder="Observações adicionais..."
            className="mt-1 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </form>
    </Modal>
  )
}
