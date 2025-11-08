import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-fuchsia-500 text-white font-bold">R</span>
          <span className="text-lg font-semibold tracking-tight">React Practice</span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          <NavLink to="/dashboard" className={({isActive}) => `text-sm ${isActive ? 'text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-900'}`}>Dashboard</NavLink>
          <NavLink to="/login" className={({isActive}) => `text-sm ${isActive ? 'text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-900'}`}>Login</NavLink>
          <NavLink to="/signup" className={({isActive}) => `text-sm ${isActive ? 'text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-900'}`}>Sign up</NavLink>
        </nav>
        <div className="md:hidden">
          <span className="text-slate-500 text-sm">Menu</span>
        </div>
      </div>
    </header>
  )
}
