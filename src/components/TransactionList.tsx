import { ArrowDownLeft, ArrowUpRight, CalendarDays, LayoutGrid, NotebookPen } from 'lucide-react'
import type { Transaction } from '../types'
import { formatCurrency, formatDisplayDate } from '../utils/format'

type TransactionListProps = {
  transactions: Transaction[]
}

function TransactionList({ transactions }: TransactionListProps) {
  const sortedTransactions = [...transactions].sort((left, right) =>
    right.date.localeCompare(left.date),
  )

  return (
    <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_84px_rgba(15,23,42,0.12)] sm:p-7">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Transactions</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            Monthly activity
          </h2>
        </div>
        <p className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-500">
          {transactions.length} {transactions.length === 1 ? 'entry' : 'entries'}
        </p>
      </div>

      {sortedTransactions.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-slate-200 bg-slate-50 px-5 py-14 text-center text-sm text-slate-500">
          No transactions yet. Add your first expense or received amount to get
          started.
        </div>
      ) : (
        <div className="space-y-3">
          {sortedTransactions.map((transaction) => {
            const isExpense = transaction.type === 'Expense'

            return (
              <article
                key={transaction.id}
                className="grid gap-4 rounded-[26px] border border-slate-200/80 bg-gradient-to-r from-white to-slate-50/90 p-4 transition duration-300 hover:translate-x-1 hover:border-slate-300 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] md:grid-cols-[1.3fr_0.9fr_0.9fr_0.85fr]"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                        isExpense
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {isExpense ? (
                        <ArrowUpRight className="h-5 w-5" />
                      ) : (
                        <ArrowDownLeft className="h-5 w-5" />
                      )}
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isExpense
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {transaction.type}
                    </span>
                    <span className="text-sm font-medium text-slate-700">
                      {transaction.category}
                    </span>
                  </div>

                  {transaction.note ? (
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                      <NotebookPen className="h-4 w-4 shrink-0 text-slate-400" />
                      <p className="truncate">{transaction.note}</p>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-slate-400">No note added</p>
                  )}
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Amount
                  </p>
                  <p
                    className={`mt-2 text-base font-semibold ${
                      isExpense ? 'text-rose-700' : 'text-emerald-700'
                    }`}
                  >
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Date
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-700">
                    {formatDisplayDate(transaction.date)}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Category
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-700">
                    {transaction.category}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default TransactionList
