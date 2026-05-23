import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '@/lib/api'
import type { Jar, JarCreate } from '@/types'
import JarModal from '@/components/JarModal'
import { useAuthStore } from '@/store/authStore'

const EMOJIS = ['🫙', '🌊', '🏔️', '🎸', '✈️', '🍜', '🎭', '📸', '🏄', '🌺', '🎯', '🔥', '💫', '🌙', '⚡', '🦋', '🎪', '🧗', '🚵', '🌏', '🎨', '📚', '🍷', '🎲', '🏕️', '🤿', '🪂', '🎠']
const COLORS = ['#c0392b', '#2980b9', '#27ae60', '#8e44ad', '#d35400', '#16a085', '#d4a843', '#e91e63', '#00bcd4', '#795548']

export default function HomePage() {
  const user = useAuthStore((s) => s.user)
  const navigate = useNavigate()
  const [jars, setJars] = useState<Jar[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editJar, setEditJar] = useState<Jar | null>(null)

  const fetchJars = async () => {
    try {
      const { data } = await api.get('/jars')
      setJars(data)
    } catch { toast.error('Failed to load jars') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchJars() }, [])

  const totalPending = jars.reduce((a, j) => a + (j.pending_count ?? 0), 0)
  const totalDone = jars.reduce((a, j) => a + (j.done_count ?? 0), 0)

  const handleSave = async (payload: JarCreate) => {
    try {
      if (editJar) {
        await api.patch(`/jars/${editJar.id}`, payload)
        toast.success('Jar updated')
      } else {
        await api.post('/jars', payload)
        toast.success('Jar created')
      }
      setModalOpen(false)
      setEditJar(null)
      fetchJars()
    } catch { toast.error('Failed to save jar') }
  }

  const handleDelete = async (jar: Jar) => {
    if (!confirm(`Delete "${jar.name}" and all its experiences? This cannot be undone.`)) return
    try {
      await api.delete(`/jars/${jar.id}`)
      toast.success('Jar deleted')
      fetchJars()
    } catch { toast.error('Failed to delete jar') }
  }

  return (
    <div>
      {/* ── HERO ────────────────────────────────────── */}
      <section
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '6rem 1.5rem 4.5rem',
          borderBottom: '1px solid var(--border)',
          textAlign: 'left',
        }}
      >
        <p
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '1.25rem',
            fontFamily: '"Times New Roman", Times, serif',
          }}
        >
          Welcome back, {user?.name}
        </p>
        <h1
          style={{
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: 'clamp(4.5rem, 12vw, 6.5rem)',
            fontWeight: 700,
            fontStyle: 'italic',
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            marginBottom: '2rem',
            color: 'var(--gold)',
          }}
        >
          CHANCE
        </h1>
        <p
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            maxWidth: 420,
            margin: '0 0 3rem',
            lineHeight: 1.8,
            letterSpacing: '0.04em',
            fontFamily: '"Times New Roman", Times, serif',
          }}
        >
          Your chance to change the story<br />

        </p>

        {/* Stats */}
        <div
          style={{
            display: 'inline-flex',
            border: '1px solid var(--border-gold)',
            borderRadius: 1,
            overflow: 'hidden',
            maxWidth: 420,
            width: '100%',
          }}
        >
          {[
            { num: jars.length, label: 'Jars' },
            { num: totalPending, label: 'Pending' },
            { num: totalDone, label: 'Done' },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: '1.1rem 1rem',
                borderRight: i < 2 ? '1px solid var(--border-gold)' : 'none',
                background: 'rgba(197, 168, 128, 0.02)',
              }}
            >
              <div
                style={{
                  fontFamily: '"Times New Roman", Times, serif',
                  fontSize: '1.9rem',
                  fontWeight: 700,
                  color: i === 2 ? 'var(--gold)' : 'var(--text)',
                  lineHeight: 1,
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginTop: 4,
                  fontFamily: '"Times New Roman", Times, serif',
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── JARS GRID ───────────────────────────────── */}
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: '1.75rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <h2
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '1.4rem',
              fontStyle: 'italic',
              color: 'var(--text)',
            }}
          >
            Your jars
          </h2>
          <button className="btn btn-ghost text-xs" onClick={() => { setEditJar(null); setModalOpen(true) }}>
            + New jar
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)', fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic' }}>
            Loading your jars…
          </div>
        ) : (
          <div
            className="stagger"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {jars.map((jar) => (
              <JarCard
                key={jar.id}
                jar={jar}
                onClick={() => navigate(`/jar/${jar.id}`)}
                onEdit={(e) => { e.stopPropagation(); setEditJar(jar); setModalOpen(true) }}
                onDelete={(e) => { e.stopPropagation(); handleDelete(jar) }}
              />
            ))}

            {/* Add new jar card */}
            <button
              onClick={() => { setEditJar(null); setModalOpen(true) }}
              style={{
                background: 'transparent',
                border: '1px dashed rgba(255,255,255,0.12)',
                borderRadius: 2,
                minHeight: 200,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                color: 'var(--text-dim)',
                transition: 'all 0.2s',
                fontFamily: '"Times New Roman", Times, serif',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,168,67,0.3)'
                e.currentTarget.style.color = 'var(--text-muted)'
                e.currentTarget.style.background = 'rgba(212,168,67,0.03)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                e.currentTarget.style.color = 'var(--text-dim)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              <span style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '1.8rem', lineHeight: 1 }}>+</span>
              <span style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>New jar</span>
            </button>
          </div>
        )}
      </section>

      {modalOpen && (
        <JarModal
          jar={editJar}
          emojis={EMOJIS}
          colors={COLORS}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditJar(null) }}
        />
      )}
    </div>
  )
}

// ── Jar Card ──────────────────────────────────────────
function JarCard({
  jar,
  onClick,
  onEdit,
  onDelete,
}: {
  jar: Jar
  onClick: () => void
  onEdit: (e: React.MouseEvent) => void
  onDelete: (e: React.MouseEvent) => void
}) {
  const [hov, setHov] = useState(false)

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="gloss-card"
      style={{
        borderRadius: 2,
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
        transform: hov ? 'translateY(-4px)' : 'none',
        boxShadow: hov
          ? `0 12px 40px rgba(0,0,0,0.7), 0 0 0 1px ${jar.color}33, 0 1px 0 rgba(255,255,255,0.07) inset`
          : '0 4px 20px rgba(0,0,0,0.5)',
        borderTopColor: hov ? jar.color : 'rgba(255,255,255,0.07)',
        position: 'relative',
      }}
    >
      {/* Color top bar */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 3,
          background: jar.color,
          opacity: hov ? 1 : 0.7,
          transition: 'opacity 0.2s',
        }}
      />

      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <span style={{ fontSize: '2rem', lineHeight: 1 }}>{jar.emoji}</span>
          <span
            style={{
              fontSize: '0.58rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-dim)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '2px 8px',
              borderRadius: 1,
              fontFamily: '"Times New Roman", Times, serif',
            }}
          >
            {jar.pending_count} pending
          </span>
        </div>

        <h3
          style={{
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '1.15rem',
            fontWeight: 700,
            color: 'var(--text)',
            marginBottom: '0.35rem',
          }}
        >
          {jar.name}
        </h3>
        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            lineHeight: 1.7,
            marginBottom: '1.25rem',
            fontFamily: '"Times New Roman", Times, serif',
          }}
        >
          {jar.description}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-dim)',
                fontFamily: '"Times New Roman", Times, serif',
              }}
            >
              Completed
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: '"Times New Roman", Times, serif',
                fontSize: '1.1rem',
                fontWeight: 700,
                color: jar.done_count > 0 ? 'var(--gold)' : 'var(--text-muted)',
              }}
            >
              {jar.done_count}
            </span>
          </div>

          {hov && (
            <div style={{ display: 'flex', gap: 4 }}>
              <button
                className="btn btn-ghost text-xs px-2 py-1"
                onClick={onEdit}
                style={{ fontSize: '0.65rem', letterSpacing: '0.1em' }}
              >
                Edit
              </button>
              <button
                className="btn btn-danger text-xs px-2 py-1"
                onClick={onDelete}
                style={{ fontSize: '0.65rem', letterSpacing: '0.1em' }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
