import { Landmark, Wallet } from 'lucide-react'
import { formatCurrency } from '../utils/format'

type SalaryCardProps = {
  balance: number
  salary: number
  totalExpenses: number
  totalReceived: number
  onSalaryChange: (value: number) => void
}

function SalaryCard({
  balance,
  salary,
  totalExpenses,
  totalReceived,
  onSalaryChange,
}: SalaryCardProps) {
  const totalInflow = salary + totalReceived
  const progressPercent =
    totalInflow > 0 ? Math.min((totalExpenses / totalInflow) * 100, 100) : 0

  return (
    <section
      id="overview"
      className="group relative overflow-hidden rounded-[36px] border border-indigo-300/20 bg-gradient-to-br from-[#0f172a] via-[#312e81] to-[#2563eb] p-6 text-white shadow-[0_30px_100px_rgba(49,46,129,0.42)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_36px_120px_rgba(49,46,129,0.48)] sm:p-7"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(125,211,252,0.22),transparent_30%)]" />
      <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_40%)]" />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sky-100">
            <Wallet className="h-3.5 w-3.5" />
            Main balance
          </div>
          <h2 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
            {formatCurrency(balance)}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-sky-100/85 sm:text-base">
            {totalExpenses <= totalInflow
              ? 'You are pacing within your current monthly cashflow. Keep adding entries to maintain a clear picture.'
              : 'Spending has moved ahead of your available inflow. A quick review could help rebalance the month.'}
          </p>

          <div className="mt-6 max-w-xl">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.22em] text-sky-100/80">
              <span>Expense ratio</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-300 to-violet-200 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-3 grid gap-3 text-sm text-sky-100/85 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sky-100/60">
                  Salary base
                </p>
                <p className="mt-1 font-semibold text-white">
                  {formatCurrency(salary)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sky-100/60">
                  Additional income
                </p>
                <p className="mt-1 font-semibold text-white">
                  {formatCurrency(totalReceived)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sky-100/60">
                  Expenses logged
                </p>
                <p className="mt-1 font-semibold text-white">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full rounded-[28px] border border-white/15 bg-white/10 p-4 backdrop-blur sm:max-w-sm">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-sky-100">
            <Landmark className="h-4 w-4" />
            Update monthly salary
          </div>
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-sky-100/80">
              In-hand salary
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={salary || ''}
              onChange={(event) =>
                onSalaryChange(Number(event.target.value) || 0)
              }
              placeholder="50000"
              className="h-13 w-full rounded-2xl border border-white/15 bg-white/95 px-4 text-base text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-sky-300 focus:bg-white focus:shadow-[0_0_0_4px_rgba(125,211,252,0.18)]"
            />
          </label>
        </div>
      </div>
    </section>
  )
}

export default SalaryCard
