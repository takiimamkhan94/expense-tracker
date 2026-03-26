import { CalendarDays, CircleDollarSign, FileText, LayoutGrid, Plus, Repeat2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { TransactionType } from '../types'
import { categoriesByType } from '../utils/categories'
import { today } from '../utils/storage'

type TransactionFormProps = {
  onAddTransaction: (transaction: {
    type: TransactionType
    category: string
    amount: number
    date: string
    note: string
  }) => void
}

function TransactionForm({ onAddTransaction }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('Expense')
  const [category, setCategory] = useState(categoriesByType.Expense[0])
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today)
  const [note, setNote] = useState('')

  const availableCategories = useMemo(() => categoriesByType[type], [type])

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType)
    setCategory(categoriesByType[nextType][0])
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const parsedAmount = Number(amount)

    if (!parsedAmount || parsedAmount <= 0) {
      return
    }

    onAddTransaction({
      type,
      category,
      amount: parsedAmount,
      date,
      note: note.trim(),
    })

    setAmount('')
    setDate(today)
    setNote('')
    setCategory(categoriesByType[type][0])
  }

  return (
    <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_84px_rgba(15,23,42,0.12)] sm:p-7">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700">
          <Plus className="h-3.5 w-3.5" />
          Add transaction
        </div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
          Log income and expenses with a clean flow.
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Keep each monthly entry consistent and readable.
        </p>
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <Repeat2 className="h-4 w-4 text-slate-400" />
            Type
          </span>
          <select
            value={type}
            onChange={(event) =>
              handleTypeChange(event.target.value as TransactionType)
            }
            className="h-13 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition duration-300 focus:border-indigo-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(99,102,241,0.10)]"
          >
            <option value="Expense">Expense</option>
            <option value="Received">Received</option>
          </select>
        </label>

        <label className="grid gap-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <LayoutGrid className="h-4 w-4 text-slate-400" />
            Category
          </span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-13 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition duration-300 focus:border-indigo-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(99,102,241,0.10)]"
          >
            {availableCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2">
            <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <CircleDollarSign className="h-4 w-4 text-slate-400" />
              Amount
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="1200"
              className="h-13 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(99,102,241,0.10)]"
              required
            />
          </label>

          <label className="grid gap-2">
            <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <CalendarDays className="h-4 w-4 text-slate-400" />
              Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-13 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition duration-300 focus:border-indigo-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(99,102,241,0.10)]"
              required
            />
          </label>
        </div>

        <label className="grid gap-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <FileText className="h-4 w-4 text-slate-400" />
            Note (optional)
          </span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={4}
            placeholder="Add a quick note"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(99,102,241,0.10)]"
          />
        </label>

        <button
          type="submit"
          className="mt-2 inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-slate-950 via-indigo-700 to-sky-600 px-5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(79,70,229,0.28)] transition duration-300 hover:scale-[1.02] hover:shadow-[0_24px_50px_rgba(79,70,229,0.34)] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          Add Transaction
        </button>
      </form>
    </section>
  )
}

export default TransactionForm
