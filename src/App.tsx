import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import DashboardCharts from './components/DashboardCharts'
import SalaryCard from './components/SalaryCard'
import SummaryCards from './components/SummaryCards'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import type { Transaction, TransactionType } from './types'
import { STORAGE_KEYS, today } from './utils/storage'

function App() {
  const [salary, setSalary] = useState<number>(() => {
    const savedSalary = window.localStorage.getItem(STORAGE_KEYS.salary)
    return savedSalary ? Number(savedSalary) || 0 : 0
  })

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedTransactions = window.localStorage.getItem(
      STORAGE_KEYS.transactions,
    )

    if (!savedTransactions) {
      return []
    }

    try {
      const parsedTransactions = JSON.parse(savedTransactions) as Transaction[]
      return Array.isArray(parsedTransactions) ? parsedTransactions : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.salary, String(salary))
  }, [salary])

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.transactions,
      JSON.stringify(transactions),
    )
  }, [transactions])

  const totals = useMemo(() => {
    return transactions.reduce(
      (accumulator, transaction) => {
        if (transaction.type === 'Expense') {
          accumulator.totalExpenses += transaction.amount
        } else {
          accumulator.totalReceived += transaction.amount
        }

        return accumulator
      },
      { totalExpenses: 0, totalReceived: 0 },
    )
  }, [transactions])

  const balance = salary + totals.totalReceived - totals.totalExpenses

  const handleAddTransaction = (transaction: {
    type: TransactionType
    category: string
    amount: number
    date: string
    note: string
  }) => {
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      ...transaction,
      date: transaction.date || today,
    }

    setTransactions((currentTransactions) => [
      newTransaction,
      ...currentTransactions,
    ])
  }

  const handleReset = () => {
    const hasConfirmedReset = window.confirm(
      'Clear the saved salary and all transactions?',
    )

    if (!hasConfirmedReset) {
      return
    }

    setSalary(0)
    setTransactions([])
    window.localStorage.removeItem(STORAGE_KEYS.salary)
    window.localStorage.removeItem(STORAGE_KEYS.transactions)
  }

  const scrollToForm = () => {
    document
      .getElementById('transaction-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen overflow-hidden bg-transparent px-4 py-4 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 lg:gap-10">
        <Header onAddTransactionClick={scrollToForm} onReset={handleReset} />

        <main className="grid gap-6 xl:grid-cols-[1.35fr_0.78fr]">
          <section className="space-y-6 lg:space-y-8">
            <SalaryCard
              balance={balance}
              salary={salary}
              totalExpenses={totals.totalExpenses}
              totalReceived={totals.totalReceived}
              onSalaryChange={setSalary}
            />
            <SummaryCards
              balance={balance}
              salary={salary}
              totalExpenses={totals.totalExpenses}
              totalReceived={totals.totalReceived}
              transactionCount={transactions.length}
            />
            <DashboardCharts
              salary={salary}
              transactions={transactions}
              totalExpenses={totals.totalExpenses}
              totalReceived={totals.totalReceived}
            />
            <div id="transactions">
              <TransactionList transactions={transactions} />
            </div>
          </section>

          <aside
            id="transaction-form"
            className="space-y-6 xl:sticky xl:top-6 xl:self-start"
          >
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </aside>
        </main>

        <section className="grid gap-4 rounded-[32px] border border-white/70 bg-white/70 p-5 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:grid-cols-3 sm:p-6">
          <div className="rounded-[24px] border border-sky-100 bg-sky-50/80 p-5">
            <p className="text-sm font-semibold text-sky-700">Live balance</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Every salary update and transaction change is reflected instantly.
            </p>
          </div>
          <div className="rounded-[24px] border border-emerald-100 bg-emerald-50/80 p-5">
            <p className="text-sm font-semibold text-emerald-700">
              Local storage
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Your salary and monthly activity stay saved in this browser.
            </p>
          </div>
          <div className="rounded-[24px] border border-violet-100 bg-violet-50/80 p-5">
            <p className="text-sm font-semibold text-violet-700">
              Beginner friendly
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Simple categories, clean forms, and a clutter-free dashboard.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
