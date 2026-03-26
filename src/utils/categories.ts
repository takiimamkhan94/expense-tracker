import type { TransactionType } from '../types'

export const categoriesByType: Record<TransactionType, string[]> = {
  Expense: [
    'Food',
    'Transport',
    'Bills',
    'Rent',
    'Shopping',
    'Health',
    'Entertainment',
    'Other',
  ],
  Received: ['Salary', 'Bonus', 'Refund', 'Freelance', 'Gift', 'Other'],
}
