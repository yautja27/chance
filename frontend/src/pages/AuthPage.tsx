import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

interface Props { mode: 'login' | 'register' }

export default function AuthPage({ mode }: Props) {
  const { login, register, isLoading } = useAuthStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    try {
      if (mode === 'register') {
        await register(form.name, form.email, form.password)
        toast.success('Welcome to CHANCE.')
      } else {
        await login(form.email, form.password)
        toast.success('Good to have you back.')
      }
      navigate('/')
    } catch (e: any) {
      setErr(e?.response?.data?.detail || 'Something went wrong.')
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: 'var(--bg)',
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,168,67,0.06) 0%, transparent 70%)',
      }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1
            className="shine-text"
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '3.5rem',
              fontStyle: 'italic',
              fontWeight: 700,
              letterSpacing: '0.12em',
              lineHeight: 1,
              marginBottom: '0.75rem',
            }}
          >
            CHANCE
          </h1>
          <p
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              fontFamily: '"Times New Roman", Times, serif',
            }}
          >
            Your life, by design
          </p>
        </div>

        {/* Card */}
        <div
          className="gloss-card rounded-sm p-8"
          style={{ border: '1px solid rgba(212,168,67,0.12)' }}
        >
          {/* Top gold line */}
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(212,168,67,0.6), transparent)',
            }}
          />

          <h2
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '1rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: '2rem',
            }}
          >
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </h2>

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {mode === 'register' && (
              <div>
                <label className="label">Name</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={set('name')}
                  required
                  autoFocus
                />
              </div>
            )}
            <div>
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={set('email')}
                required
                autoFocus={mode === 'login'}
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
                required
                minLength={6}
              />
            </div>

            {err && (
              <p style={{ fontSize: '0.75rem', color: '#f87171', fontFamily: '"Times New Roman", Times, serif' }}>
                {err}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-gold mt-2 justify-center"
              disabled={isLoading}
            >
              {isLoading ? 'Please wait…' : mode === 'login' ? 'Enter' : 'Begin'}
            </button>
          </form>

          <hr className="divider mt-6 mb-5" />

          <p
            style={{
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
              fontFamily: '"Times New Roman", Times, serif',
            }}
          >
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <Link
              to={mode === 'login' ? '/register' : '/login'}
              style={{ color: 'var(--gold)', textDecoration: 'none' }}
            >
              {mode === 'login' ? 'Create one' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
