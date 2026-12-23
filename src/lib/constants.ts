import { TransactionCategory } from '@/types'

export const CATEGORIES: Record<TransactionCategory, { label: string; icon: string; color: string }> = {
  habitacao: { label: 'Habitação', icon: '🏠', color: '#3b82f6' },
  transporte: { label: 'Transporte', icon: '🚗', color: '#8b5cf6' },
  alimentacao: { label: 'Alimentação', icon: '🍽️', color: '#10b981' },
  comunicacao: { label: 'Comunicação', icon: '📱', color: '#f59e0b' },
  saude: { label: 'Saúde', icon: '🏥', color: '#ef4444' },
  educacao: { label: 'Educação', icon: '🎓', color: '#6366f1' },
  familia: { label: 'Família', icon: '👨‍👩‍👧', color: '#ec4899' },
  negocios: { label: 'Negócios', icon: '💼', color: '#14b8a6' },
  eventos: { label: 'Eventos', icon: '🎉', color: '#f97316' },
  lazer: { label: 'Lazer', icon: '🎮', color: '#a855f7' },
  vestuario: { label: 'Vestuário', icon: '👔', color: '#06b6d4' },
  investimento: { label: 'Investimento', icon: '📈', color: '#84cc16' },
  salario: { label: 'Salário', icon: '💰', color: '#22c55e' },
  freelance: { label: 'Freelance', icon: '💻', color: '#3b82f6' },
  outro: { label: 'Outro', icon: '📦', color: '#64748b' },
}

export const EXPENSE_CATEGORIES: TransactionCategory[] = [
  'habitacao',
  'transporte',
  'alimentacao',
  'comunicacao',
  'saude',
  'educacao',
  'familia',
  'negocios',
  'eventos',
  'lazer',
  'vestuario',
  'outro',
]

export const INCOME_CATEGORIES: TransactionCategory[] = [
  'salario',
  'freelance',
  'investimento',
  'outro',
]

export const PAYMENT_METHODS = [
  { value: 'dinheiro', label: 'Dinheiro' },
  { value: 'mpesa', label: 'M-Pesa' },
  { value: 'emola', label: 'e-Mola' },
  { value: 'mkesh', label: 'Mkesh' },
  { value: 'cartao', label: 'Cartão Bancário' },
  { value: 'transferencia', label: 'Transferência Bancária' },
  { value: 'outro', label: 'Outro' },
]

export const CURRENCY_OPTIONS = [
  { value: 'MZN', label: 'Metical (MT)', symbol: 'MT' },
  { value: 'USD', label: 'Dólar Americano ($)', symbol: '$' },
  { value: 'EUR', label: 'Euro (€)', symbol: '€' },
  { value: 'ZAR', label: 'Rand Sul-Africano (R)', symbol: 'R' },
]

export const MOZAMBICAN_PROVIDERS = {
  mobile: ['Vodacom', 'Movitel', 'Tmcel'],
  supermarkets: ['Shoprite', 'Game', 'Supermercado', 'Mercado'],
  transport: ['Chapa', 'TPM', 'My Love', 'Táxi', 'Uber', 'Bolt'],
  utilities: ['EDM', 'Águas', 'CDA'],
}

export const TYPICAL_EXPENSES = {
  renda: { min: 10000, max: 30000, category: 'habitacao' },
  edm: { min: 1500, max: 5000, category: 'habitacao' },
  agua: { min: 500, max: 2000, category: 'habitacao' },
  chapa: { min: 20, max: 100, category: 'transporte' },
  supermercado: { min: 2000, max: 10000, category: 'alimentacao' },
  comunicacao: { min: 500, max: 2500, category: 'comunicacao' },
}

export const MINIMUM_WAGE_MZN = 8000
