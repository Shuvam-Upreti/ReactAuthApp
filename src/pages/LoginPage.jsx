export default function LoginPage() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-2 py-10 md:grid-cols-2">
      <div className="order-2 md:order-1">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="mb-1 text-2xl font-semibold">Welcome back</h1>
          <p className="mb-6 text-sm text-slate-600">Sign in to continue to your dashboard.</p>

          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input type="email" placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-indigo-500" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Password</label>
              <input type="password" placeholder="••••••••" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                Remember me
              </label>
              <button type="button" className="text-indigo-600 hover:text-indigo-700">Forgot password?</button>
            </div>
            <button type="button" className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-4 py-2.5 text-white shadow transition hover:from-indigo-700 hover:to-fuchsia-600">Sign in</button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New here? <a href="/signup" className="font-medium text-indigo-600 hover:text-indigo-700">Create an account</a>
          </p>
        </div>
      </div>

      <div className="order-1 md:order-2">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-500 p-1">
            <div className="rounded-2xl bg-white p-8">
              <h2 className="mb-3 text-xl font-semibold text-slate-900">Modern UI Starter</h2>
              <p className="text-sm text-slate-600">This is a UI-only page. Replace inputs and layout as you practice building your own auth flow.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
