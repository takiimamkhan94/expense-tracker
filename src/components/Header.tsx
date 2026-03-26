import { Bell, Command, Plus, RotateCcw } from 'lucide-react'

type HeaderProps = {
  onAddTransactionClick: () => void
  onReset: () => void
}

const navItems = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Charts', href: '#charts', active: false },
  { label: 'Transactions', href: '#transactions', active: false },
  { label: 'Form', href: '#transaction-form', active: false },
]

function Header({ onAddTransactionClick, onReset }: HeaderProps) {
  return (
    <header className="sticky top-4 z-20 rounded-[32px] border border-white/80 bg-white/78 px-5 py-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-6">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-violet-600 text-white shadow-[0_18px_40px_rgba(79,70,229,0.32)]">
              <Command className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                ExpenseFlow
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                A calm, intelligent monthly workspace for tracking salary,
                spending, and cashflow.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start xl:self-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-700 shadow-sm">
              <Bell className="h-4 w-4 text-emerald-600" />
              Synced locally
            </div>
            <button
              type="button"
              onClick={onAddTransactionClick}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-slate-950 via-indigo-700 to-sky-600 px-4 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(79,70,229,0.26)] transition duration-300 hover:scale-[1.02] hover:shadow-[0_22px_46px_rgba(79,70,229,0.34)] active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              Add Transaction
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition duration-300 hover:scale-[1.02] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" />
              Clean Data
            </button>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-sm font-medium">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`rounded-full px-4 py-2 transition duration-300 hover:scale-[1.02] ${
                item.active
                  ? 'bg-slate-950 text-white shadow-[0_12px_30px_rgba(15,23,42,0.16)]'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
