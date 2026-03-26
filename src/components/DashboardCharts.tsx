import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Transaction } from '../types'
import { formatCurrency } from '../utils/format'

type DashboardChartsProps = {
  salary: number
  totalExpenses: number
  totalReceived: number
  transactions: Transaction[]
}

const PIE_COLORS = ['#4f46e5', '#0ea5e9', '#14b8a6', '#8b5cf6', '#f43f5e', '#f59e0b']

const formatTooltipValue = (
  value: string | number | ReadonlyArray<string | number> | undefined,
) => {
  const normalizedValue =
    typeof value === 'number'
      ? value
      : Array.isArray(value)
        ? Number(value[0]) || 0
        : Number(value) || 0

  return formatCurrency(normalizedValue)
}

function DashboardCharts({
  salary,
  totalExpenses,
  totalReceived,
  transactions,
}: DashboardChartsProps) {
  const barData = [
    { name: 'Salary', value: salary, fill: '#818cf8' },
    { name: 'Received', value: totalReceived, fill: '#22c55e' },
    { name: 'Expenses', value: totalExpenses, fill: '#fb7185' },
  ]

  const expenseBreakdown = Object.entries(
    transactions
      .filter((transaction) => transaction.type === 'Expense')
      .reduce<Record<string, number>>((accumulator, transaction) => {
        accumulator[transaction.category] =
          (accumulator[transaction.category] ?? 0) + transaction.amount
        return accumulator
      }, {}),
  ).map(([name, value]) => ({ name, value }))

  return (
    <section id="charts" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <article className="rounded-[32px] border border-white/80 bg-white/85 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_84px_rgba(15,23,42,0.12)] sm:p-6">
        <div className="mb-5">
          <p className="text-sm font-semibold text-slate-500">
            Cashflow overview
          </p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
            Income vs spending
          </h3>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barCategoryGap={28}>
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(226, 232, 240, 0.35)' }}
                formatter={formatTooltipValue}
                contentStyle={{
                  borderRadius: '18px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 20px 60px rgba(15, 23, 42, 0.12)',
                }}
              />
              <Bar dataKey="value" radius={[14, 14, 6, 6]}>
                {barData.map((item) => (
                  <Cell key={item.name} fill={item.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="rounded-[32px] border border-white/80 bg-white/85 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_84px_rgba(15,23,42,0.12)] sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-500">
              Expense mix
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
              Category breakdown
            </h3>
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {expenseBreakdown.length || 0} categories
          </div>
        </div>

        {expenseBreakdown.length === 0 ? (
          <div className="flex h-72 items-center justify-center rounded-[24px] border border-dashed border-slate-200 bg-slate-50 text-center text-sm text-slate-500">
            Add expense entries to see the breakdown chart.
          </div>
        ) : (
          <div className="grid items-center gap-4 sm:grid-cols-[0.95fr_1.05fr]">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={92}
                    paddingAngle={4}
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={formatTooltipValue}
                    contentStyle={{
                      borderRadius: '18px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 20px 60px rgba(15, 23, 42, 0.12)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {expenseBreakdown.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3 transition duration-300 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: PIE_COLORS[index % PIE_COLORS.length],
                      }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">Expense category</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatCurrency(item.value)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  )
}

export default DashboardCharts
