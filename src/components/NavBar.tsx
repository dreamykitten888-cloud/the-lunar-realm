'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/thoughts', label: 'Thoughts' },
  { href: '/research', label: 'Research' },
  { href: '/moodboard', label: 'Moodboard' },
]

export function NavBar() {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10">
      {/* Brand - left side (mfm.space style) */}
      <Link
        href="/"
        className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium tracking-wide
                   bg-[var(--accent)]/20 backdrop-blur-md border border-[var(--accent)]/30
                   text-[var(--text-primary)] hover:bg-[var(--accent)]/30 transition-all duration-300"
      >
        <span className="text-base">&#9790;</span>
        <span className="uppercase text-xs tracking-[0.15em] font-semibold">The Lunar Realm</span>
      </Link>

      {/* Nav links - right side (mfm.space style) */}
      <div className="flex items-center gap-1 rounded-full px-3 py-2
                      bg-[var(--text-primary)]/10 backdrop-blur-md border border-[var(--accent)]/20">
        {navLinks.map(link => {
          const isActive = pathname === link.href ||
            (link.href !== '/' && pathname.startsWith(link.href))

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.04em]
                         transition-all duration-300
                         ${isActive
                           ? 'bg-[var(--accent)]/30 text-[var(--text-primary)]'
                           : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent)]/15'
                         }`}
            >
              {link.label}
            </Link>
          )
        })}

        {/* Day/Night toggle */}
        <button
          onClick={toggleTheme}
          className="ml-1 w-8 h-8 rounded-full flex items-center justify-center
                     text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                     hover:bg-[var(--accent)]/20 transition-all duration-300
                     theme-toggle-btn"
          aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} mode`}
        >
          {theme === 'day' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  )
}
