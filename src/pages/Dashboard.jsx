export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-600">UI-only layout to practice wiring your own data and logic.</p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Users" value="2,431" trend="+4.2%" gradient="from-indigo-600 to-fuchsia-500" />
        <Card title="Sessions" value="8,902" trend="+1.1%" gradient="from-emerald-500 to-teal-500" />
        <Card title="Conversions" value="3.5%" trend="+0.3%" gradient="from-amber-500 to-orange-500" />
        <Card title="Revenue" value="$12.3k" trend="+6.9%" gradient="from-sky-500 to-blue-600" />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="text-sm font-semibold">Recent activity</h2>
          <div className="text-xs text-slate-500">Last 24 hours</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-2 font-medium">Name</th>
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium">Date</th>
                <th className="px-4 py-2 font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="px-4 py-3">Example item {i + 1}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">Completed</span></td>
                  <td className="px-4 py-3">2025-11-08</td>
                  <td className="px-4 py-3">$123.45</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function Card({ title, value, trend, gradient }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-600">{title}</div>
          <div className="mt-1 text-2xl font-semibold">{value}</div>
        </div>
        <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white`}>★</div>
      </div>
      <div className="mt-3 text-xs text-emerald-600">{trend} this week</div>
    </div>
  )
}

