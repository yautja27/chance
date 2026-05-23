import React, { useEffect, useRef } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export default function Layout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const bodyRef = useRef<HTMLDivElement>(null)

  // Scroll-reactive gloss effect
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY
          const max = document.body.scrollHeight - window.innerHeight
          const progress = max > 0 ? y / max : 0
          // Update a CSS variable so pseudo-elements can react
          document.documentElement.style.setProperty('--scroll-y', String(y))
          document.documentElement.style.setProperty('--scroll-p', String(progress.toFixed(3)))
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex flex-col" ref={bodyRef}>
      {/* ── NAV ──────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-40 flex items-center justify-between px-6 md:px-10"
        style={{
          height: 56,
          background: 'rgba(5,5,6,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 1px 0 rgba(255,255,255,0.04) inset',
        }}
      >
        {/* Brand */}
        <NavLink to="/" className="no-underline">
          <span
            className="shine-text"
            style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '1.35rem', fontStyle: 'italic', fontWeight: 700, letterSpacing: '0.1em' }}
          >
            CHANCE
          </span>
        </NavLink>

        {/* Nav links */}
        <div className="flex items-center gap-0">
          {[
            { to: '/', label: 'Jars' },
            { to: '/memories', label: 'Memories' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `btn btn-ghost border-0 border-b-2 rounded-none px-4 h-14 flex items-center text-xs tracking-widest uppercase transition-all ${
                  isActive
                    ? 'text-[var(--gold)] border-b-[var(--gold)]'
                    : 'text-[var(--text-muted)] border-b-transparent hover:text-[var(--text)]'
                }`
              }
              style={{ fontFamily: '"Times New Roman", Times, serif' }}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* User */}
        <div className="flex items-center gap-3">
          <span
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              fontFamily: '"Times New Roman", Times, serif',
            }}
          >
            {user?.name}
          </span>
          <button className="btn btn-ghost text-xs px-3 py-2" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </nav>

      {/* ── CONTENT ──────────────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer
        className="text-center py-8"
        style={{
          fontSize: '0.6rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-dim)',
          borderTop: '1px solid var(--border)',
          fontFamily: '"Times New Roman", Times, serif',
        }}
      >
        Chance — Your life, by design
      </footer>
    </div>
  )
}
