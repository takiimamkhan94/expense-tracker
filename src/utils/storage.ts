export const STORAGE_KEYS = {
  salary: 'expense-tracker-salary',
  transactions: 'expense-tracker-transactions',
} as const

export const today = new Date().toISOString().split('T')[0]
