import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function ensureDate(date: Date | string | number): Date {
  if (date instanceof Date) return date
  return new Date(date)
}

export function formatCurrency(amount: number, currency: string = 'MZN'): string {
  try {
    // Fallback simples sem Intl
    const absAmount = Math.abs(amount)
    const formatted = absAmount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    const symbol = currency === 'MZN' ? 'MT' : currency
    return `${formatted} ${symbol}`
  } catch (error) {
    console.error('Error formatting currency:', error, amount)
    return `${amount} ${currency}`
  }
}

export function formatDate(date: Date | string | number): string {
  try {
    const dateObj = ensureDate(date)
    // Fallback simples sem Intl
    const day = String(dateObj.getDate()).padStart(2, '0')
    const month = String(dateObj.getMonth() + 1).padStart(2, '0')
    const year = dateObj.getFullYear()
    return `${day}/${month}/${year}`
  } catch (error) {
    console.error('Error formatting date:', error, date)
    return 'Data inválida'
  }
}

export function formatMonthYear(date: Date | string | number): string {
  try {
    const dateObj = ensureDate(date)
    const monthName = getMonthName(dateObj.getMonth())
    const year = dateObj.getFullYear()
    return `${monthName} ${year}`
  } catch (error) {
    console.error('Error formatting month/year:', error, date)
    return 'Data inválida'
  }
}

export function getMonthName(monthIndex: number): string {
  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ]
  return months[monthIndex]
}

export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / previous) * 100
}

export function groupTransactionsByMonth(transactions: any[]): Map<string, any[]> {
  const grouped = new Map<string, any[]>()
  
  transactions.forEach(transaction => {
    const transactionDate = ensureDate(transaction.date)
    const monthKey = formatMonthYear(transactionDate)
    if (!grouped.has(monthKey)) {
      grouped.set(monthKey, [])
    }
    grouped.get(monthKey)!.push(transaction)
  })
  
  return grouped
}
