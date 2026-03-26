import { ArrowDownCircle, ArrowUpCircle, BadgeIndianRupee, WalletCards } from 'lucide-react'
import { formatCurrency } from '../utils/format'

type SummaryCardsProps = {
  balance: number
  totalExpenses: number
  totalReceived: number
  salary: number
  transactionCount: number
}

const summaryItems = (
  salary: number,
  totalExpenses: number,
  totalReceived: number,
  transactionCount: number,
) => [
  {
    label: 'Salary',
    value: salary,
    accent: 'text-indigo-700',
    tone: 'bg-indigo-50',
    icon: BadgeIndianRupee,
  },
  {
    label: 'Total Received',
    value: totalReceived,
    accent: 'text-emerald-700',
    tone: 'bg-emerald-50',
    icon: ArrowDownCircle,
  },
  {
    label: 'Total Expenses',
    value: totalExpenses,
    accent: 'text-rose-700',
    tone: 'bg-rose-50',
    icon: ArrowUpCircle,
  },
  {
    label: 'Transactions',
    value: transactionCount,
    accent: 'text-sky-700',
    tone: 'bg-sky-50',
    icon: WalletCards,
  },
]

function SummaryCards({
  balance,
  totalExpenses,
  totalReceived,
  salary,
  transactionCount,
}: SummaryCardsProps) {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <article className="relative overflow-hidden rounded-[36px] border border-white/80 bg-white/90 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_84px_rgba(15,23,42,0.12)] sm:p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.14),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_32%)]" />
        <div className="relative flex h-full flex-col justify-between gap-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-indigo-600">
                Hero summary
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                {formatCurrency(balance)}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                Remaining balance after combining salary, received amounts, and
                total expenses this month.
              </p>
            </div>

            <div className="rounded-[24px] border border-indigo-100 bg-indigo-50/90 px-4 py-4 text-left shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-500">
                Monthly health
              </p>
              <p className="mt-2 text-sm font-medium text-slate-700">
                {totalExpenses <= salary + totalReceived
                  ? 'Spending is within your current available funds.'
                  : 'Expenses are ahead of available funds.'}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] bg-slate-950 px-5 py-4 text-white">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                Available now
              </p>
              <p className="mt-2 text-xl font-semibold">
                {formatCurrency(balance)}
              </p>
            </div>
            <div className="rounded-[24px] bg-emerald-50 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-emerald-600">
                Money in
              </p>
              <p className="mt-2 text-xl font-semibold text-emerald-800">
                {formatCurrency(totalReceived)}
              </p>
            </div>
            <div className="rounded-[24px] bg-rose-50 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-rose-600">
                Money out
              </p>
              <p className="mt-2 text-xl font-semibold text-rose-800">
                {formatCurrency(totalExpenses)}
              </p>
            </div>
          </div>
        </div>
      </article>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
        {summaryItems(salary, totalExpenses, totalReceived, transactionCount).map(
          (item) => (
            <article
              key={item.label}
              className="rounded-[28px] border border-white/80 bg-white/90 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_72px_rgba(15,23,42,0.12)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.accent} ${item.tone}`}
                  >
                    {item.label}
                  </div>
                  <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
                    {item.label === 'Transactions'
                      ? item.value
                      : formatCurrency(item.value)}
                  </p>
                </div>
                <div className={`rounded-2xl p-3 ${item.tone}`}>
                  <item.icon className={`h-5 w-5 ${item.accent}`} />
                </div>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  )
}

export default SummaryCards
