import { Transaction, Goal, XitiqueGroup } from '@/types'

// Gerar transações dos últimos 6 meses
const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = []
  const today = new Date(2026, 11, 23) // December 23, 2026
  
  // Despesas recorrentes mensais
  for (let monthsAgo = 0; monthsAgo < 6; monthsAgo++) {
    const monthDate = new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1)
    
    // Salário mensal
    transactions.push({
      id: `sal-${monthsAgo}`,
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1),
      description: 'Salário mensal',
      amount: 35000,
      type: 'receita',
      category: 'salario',
      paymentMethod: 'transferencia',
    })
    
    // Renda
    transactions.push({
      id: `renda-${monthsAgo}`,
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 5),
      description: 'Renda mensal',
      amount: -18000,
      type: 'despesa',
      category: 'habitacao',
      paymentMethod: 'transferencia',
    })
    
    // EDM
    transactions.push({
      id: `edm-${monthsAgo}`,
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10),
      description: 'Conta EDM',
      amount: Math.floor(Math.random() * 2000) + 2500,
      type: 'despesa',
      category: 'habitacao',
      paymentMethod: 'mpesa',
    })
    
    // Água
    transactions.push({
      id: `agua-${monthsAgo}`,
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 12),
      description: 'Conta de água',
      amount: Math.floor(Math.random() * 500) + 800,
      type: 'despesa',
      category: 'habitacao',
      paymentMethod: 'mpesa',
    })
    
    // Supermercados (3-4 por mês)
    for (let i = 0; i < 4; i++) {
      transactions.push({
        id: `super-${monthsAgo}-${i}`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), (i + 1) * 7),
        description: i % 2 === 0 ? 'Shoprite' : 'Supermercado',
        amount: Math.floor(Math.random() * 3000) + 2000,
        type: 'despesa',
        category: 'alimentacao',
        paymentMethod: i % 2 === 0 ? 'cartao' : 'dinheiro',
      })
    }
    
    // Comunicação
    transactions.push({
      id: `vodacom-${monthsAgo}`,
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 7),
      description: 'Vodacom - Recarga',
      amount: Math.floor(Math.random() * 500) + 1000,
      type: 'despesa',
      category: 'comunicacao',
      paymentMethod: 'mpesa',
    })
    
    // Transporte Chapa (várias vezes por semana)
    for (let i = 0; i < 20; i++) {
      transactions.push({
        id: `chapa-${monthsAgo}-${i}`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.floor(Math.random() * 28) + 1),
        description: 'Chapa',
        amount: Math.floor(Math.random() * 30) + 40,
        type: 'despesa',
        category: 'transporte',
        paymentMethod: 'dinheiro',
      })
    }
    
    // Despesas variadas
    if (monthsAgo % 2 === 0) {
      transactions.push({
        id: `farmacia-${monthsAgo}`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15),
        description: 'Farmácia',
        amount: Math.floor(Math.random() * 1000) + 500,
        type: 'despesa',
        category: 'saude',
        paymentMethod: 'dinheiro',
      })
    }
    
    if (monthsAgo === 1) {
      transactions.push({
        id: `freelance-${monthsAgo}`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 20),
        description: 'Trabalho freelance',
        amount: 8000,
        type: 'receita',
        category: 'freelance',
        paymentMethod: 'transferencia',
      })
    }
    
    // Lazer
    transactions.push({
      id: `lazer-${monthsAgo}`,
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 22),
      description: 'Cinema/Restaurante',
      amount: Math.floor(Math.random() * 1000) + 800,
      type: 'despesa',
      category: 'lazer',
      paymentMethod: 'cartao',
    })
    
    // Apoio familiar
    if (monthsAgo % 3 === 0) {
      transactions.push({
        id: `familia-${monthsAgo}`,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10),
        description: 'Apoio familiar',
        amount: Math.floor(Math.random() * 2000) + 3000,
        type: 'despesa',
        category: 'familia',
        paymentMethod: 'mpesa',
      })
    }
  }
  
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime())
}

export const mockTransactions = generateMockTransactions()

export const mockGoals: Goal[] = [
  {
    id: '1',
    name: 'Fundo de Emergência',
    targetAmount: 100000,
    currentAmount: 45000,
    deadline: new Date('2027-06-30'),
    category: 'emergencia',
    createdAt: new Date('2026-01-01'),
  },
  {
    id: '2',
    name: 'Viagem às Ilhas Quirimbas',
    targetAmount: 50000,
    currentAmount: 18000,
    deadline: new Date('2027-12-15'),
    category: 'viagem',
    createdAt: new Date('2026-07-01'),
  },
  {
    id: '3',
    name: 'Novo Computador',
    targetAmount: 80000,
    currentAmount: 52000,
    deadline: new Date('2027-03-31'),
    category: 'tecnologia',
    createdAt: new Date('2026-11-01'),
  },
  {
    id: '4',
    name: 'Curso de Programação',
    targetAmount: 15000,
    currentAmount: 15000,
    deadline: new Date('2027-01-31'),
    category: 'educacao',
    createdAt: new Date('2026-09-01'),
  },
]

export const mockXitiqueGroups: XitiqueGroup[] = [
  {
    id: '1',
    name: 'Xitique dos Amigos',
    members: [
      { id: '1', name: 'João Silva', hasReceived: true, receivedDate: new Date('2026-01-15'), roundReceived: 1 },
      { id: '2', name: 'Maria Santos', hasReceived: true, receivedDate: new Date('2026-02-15'), roundReceived: 2 },
      { id: '3', name: 'Pedro Mahomed', hasReceived: true, receivedDate: new Date('2026-03-15'), roundReceived: 3 },
      { id: '4', name: 'Ana Costa', hasReceived: true, receivedDate: new Date('2026-04-15'), roundReceived: 4 },
      { id: '5', name: 'Carlos Mabunda', hasReceived: true, receivedDate: new Date('2026-05-15'), roundReceived: 5 },
      { id: '6', name: 'Você', hasReceived: true, receivedDate: new Date('2026-06-15'), roundReceived: 6 },
      { id: '7', name: 'Sofia Muianga', hasReceived: true, receivedDate: new Date('2026-07-15'), roundReceived: 7 },
      { id: '8', name: 'Manuel Chissano', hasReceived: true, receivedDate: new Date('2026-08-15'), roundReceived: 8 },
      { id: '9', name: 'Isabel Nhantumbo', hasReceived: true, receivedDate: new Date('2026-09-15'), roundReceived: 9 },
      { id: '10', name: 'Ricardo Mondlane', hasReceived: true, receivedDate: new Date('2026-10-15'), roundReceived: 10 },
      { id: '11', name: 'Beatriz Macamo', hasReceived: true, receivedDate: new Date('2026-11-15'), roundReceived: 11 },
      { id: '12', name: 'Fernando Sitoe', hasReceived: false },
    ],
    monthlyAmount: 5000,
    startDate: new Date('2026-01-01'),
    currentRound: 12,
    totalRounds: 12,
  },
  {
    id: '2',
    name: 'Xitique do Trabalho',
    members: [
      { id: '1', name: 'Você', hasReceived: true, receivedDate: new Date('2026-01-10'), roundReceived: 1 },
      { id: '2', name: 'Colega 1', hasReceived: true, receivedDate: new Date('2026-02-10'), roundReceived: 2 },
      { id: '3', name: 'Colega 2', hasReceived: true, receivedDate: new Date('2026-03-10'), roundReceived: 3 },
      { id: '4', name: 'Colega 3', hasReceived: true, receivedDate: new Date('2026-04-10'), roundReceived: 4 },
      { id: '5', name: 'Colega 4', hasReceived: true, receivedDate: new Date('2026-05-10'), roundReceived: 5 },
      { id: '6', name: 'Colega 5', hasReceived: true, receivedDate: new Date('2026-06-10'), roundReceived: 6 },
      { id: '7', name: 'Colega 6', hasReceived: true, receivedDate: new Date('2026-07-10'), roundReceived: 7 },
      { id: '8', name: 'Colega 7', hasReceived: false },
    ],
    monthlyAmount: 3000,
    startDate: new Date('2026-01-01'),
    currentRound: 8,
    totalRounds: 8,
  },
]
