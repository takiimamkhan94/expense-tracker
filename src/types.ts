export type TransactionType = 'Expense' | 'Received'

export type Transaction = {
  id: string
  type: TransactionType
  category: string
  amount: number
  date: string
  note: string
}
