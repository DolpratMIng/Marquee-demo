import { useState } from 'react'

const links = [
  { label: 'Men', href: '#' },
  { label: 'Women', href: '#' },
  { label: 'Kids', href: '#' },
  { label: 'Accessories', href: '#' },
  { label: 'Sale', href: '#', highlight: true },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">

          {/* ─── Mobile: Hamburger ─── */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden text-white/70 hover:text-white p-1 -ml-1"
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* ─── Logo ─── */}
          <a href="#" className="flex items-center gap-1.5 group">
            <span className="text-xl sm:text-2xl font-bold tracking-tighter text-white group-hover:text-blue-400 transition-colors">
              ✦
            </span>
            <span className="text-[13px] sm:text-sm font-semibold tracking-[0.15em] uppercase text-white/80 hidden sm:block">
              STORE
            </span>
          </a>

          {/* ─── Desktop Nav Links ─── */}
          <nav className="hidden sm:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[13px] font-medium uppercase tracking-[0.1em] transition-colors ${
                  link.highlight
                    ? 'text-red-400 hover:text-red-300'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* ─── Right Icons ─── */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search */}
            <button className="text-white/70 hover:text-white transition-colors" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {/* Wishlist — hidden on mobile */}
            <button className="hidden sm:block text-white/70 hover:text-white transition-colors" aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>

            {/* Cart */}
            <button className="text-white/70 hover:text-white transition-colors relative" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* Sign In — desktop */}
            <a
              href="#"
              className="hidden sm:inline-flex text-[12px] font-medium uppercase tracking-[0.08em] text-white/70 hover:text-white transition-colors border border-white/10 hover:border-white/30 rounded-full px-4 py-1.5"
            >
              Sign In
            </a>
          </div>
        </div>
      </div>

      {/* ─── Mobile Menu ─── */}
      {menuOpen && (
        <div className="sm:hidden bg-[#0a0a0f] border-t border-white/5 px-4 pb-5 pt-3">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-[0.1em] ${
                  link.highlight ? 'text-red-400' : 'text-white/70'
                }`}
              >
                {link.label}
              </a>
            ))}
            <hr className="border-white/5 my-1" />
            <a href="#" className="text-sm text-white/70 hover:text-white">
              Sign In
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
