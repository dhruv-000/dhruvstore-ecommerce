import { useState } from 'react'
import { FiHeart, FiMenu, FiMoon, FiShoppingBag, FiShoppingCart, FiSun, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const navLinkClass = ({ isActive }) =>
  [
    'rounded-full px-3 py-2 text-sm font-semibold transition',
    isActive
      ? 'bg-[var(--surface-soft)] text-[var(--text)]'
      : 'text-[var(--muted)] hover:text-[var(--text)]',
  ].join(' ')

function CountBadge({ count }) {
  if (!count) {
    return null
  }

  return (
    <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[var(--accent)] px-1.5 text-center text-[11px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { cartCount, wishlistCount, darkMode, openCart, toggleDarkMode } = useCart()

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="glass-panel rounded-2xl px-4 py-3 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-full px-2 py-1 text-[var(--text)] transition hover:text-[var(--accent)]"
              onClick={closeMobileMenu}
            >
              <span className="rounded-full bg-[var(--surface-soft)] p-2 text-[var(--accent)]">
                <FiShoppingBag />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em]">
                  Dhruv Store
                </span>
                <span className="text-xs font-semibold text-[var(--muted)]">by Dhruv Gosavi</span>
              </span>
            </Link>

            <div className="hidden items-center gap-2 md:flex">
              <NavLink to="/" className={navLinkClass}>
                Shop
              </NavLink>
              <NavLink to="/cart" className={navLinkClass}>
                Cart
              </NavLink>
              <NavLink to="/wishlist" className={navLinkClass}>
                Wishlist
              </NavLink>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="rounded-full border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
                aria-label="Toggle theme"
              >
                {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>

              <NavLink
                to="/wishlist"
                className="relative rounded-full border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
                aria-label="Open wishlist"
                onClick={closeMobileMenu}
              >
                <FiHeart size={18} />
                <CountBadge count={wishlistCount} />
              </NavLink>

              <button
                type="button"
                onClick={openCart}
                className="relative rounded-full border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
                aria-label="Open cart drawer"
              >
                <FiShoppingCart size={18} />
                <CountBadge count={cartCount} />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((currentValue) => !currentValue)}
                className="rounded-full border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)] md:hidden"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="mt-3 grid gap-1 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 md:hidden">
              <NavLink to="/" className={navLinkClass} onClick={closeMobileMenu}>
                Shop
              </NavLink>
              <NavLink to="/cart" className={navLinkClass} onClick={closeMobileMenu}>
                Cart
              </NavLink>
              <NavLink to="/wishlist" className={navLinkClass} onClick={closeMobileMenu}>
                Wishlist
              </NavLink>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
