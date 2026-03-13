import { Link, NavLink } from 'react-router-dom'

function AppShell({ cartCount, children, isAuthenticated, onLogout, profile, statusMessage }) {
  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm transition ${
      isActive ? 'bg-white text-slate-950' : 'text-white/75 hover:bg-white/10 hover:text-white'
    }`

  return (
    <div className="relative isolate overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-[linear-gradient(135deg,rgba(217,119,6,0.28),rgba(59,130,246,0.12),rgba(255,255,255,0))]" />
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300 text-sm font-bold text-slate-950">
            NA
          </div>
          <div>
            <p className="font-serif text-xl tracking-wide">Northstar Atelier</p>
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">API Connected</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur lg:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/cart" className={navLinkClass}>
            Cart ({cartCount})
          </NavLink>
          <NavLink to="/checkout" className={navLinkClass}>
            Checkout
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            Orders
          </NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 backdrop-blur transition hover:bg-white/10"
          >
            Bag {cartCount}
          </Link>
          {isAuthenticated ? (
            <button
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              onClick={onLogout}
              type="button"
            >
              {profile.name.split(' ')[0]}
            </button>
          ) : (
            <Link
              to="/auth"
              className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Login
            </Link>
          )}
        </div>
      </header>
      <nav className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-6 pb-2 lg:hidden lg:px-10">
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
        <NavLink to="/cart" className={navLinkClass}>
          Cart ({cartCount})
        </NavLink>
        <NavLink to="/checkout" className={navLinkClass}>
          Checkout
        </NavLink>
        <NavLink to="/profile" className={navLinkClass}>
          Profile
        </NavLink>
        <NavLink to="/orders" className={navLinkClass}>
          Orders
        </NavLink>
      </nav>
      {statusMessage ? (
        <div className="mx-auto w-full max-w-7xl px-6 pt-2 lg:px-10">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
            {statusMessage}
          </div>
        </div>
      ) : null}
      {children}
    </div>
  )
}

export default AppShell
