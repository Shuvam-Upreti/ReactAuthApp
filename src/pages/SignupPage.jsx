export default function SignupPage() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-2 py-10 md:grid-cols-2">
      <div className="order-2 md:order-1">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="mb-1 text-2xl font-semibold">Create an account</h1>
          <p className="mb-6 text-sm text-slate-600">Start your journey with a clean and modern template.</p>

          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Name</label>
              <input type="text" placeholder="Your name" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input type="email" placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Password</label>
              <input type="password" placeholder="••••••••" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Confirm password</label>
              <input type="password" placeholder="••••••••" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500" />
            </div>
            <button type="button" className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-4 py-2.5 text-white shadow transition hover:from-indigo-700 hover:to-fuchsia-600">Create account</button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account? <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-700">Sign in</a>
          </p>
        </div>
      </div>

      <div className="order-1 md:order-2">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 p-1">
            <div className="rounded-2xl bg-white p-8">
              <h2 className="mb-3 text-xl font-semibold text-slate-900">Beautiful by default</h2>
              <p className="text-sm text-slate-600">This page includes modern spacing, radius, and gradients. Add your logic later as you practice.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
