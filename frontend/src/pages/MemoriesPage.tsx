import React, { useEffect, useState } from 'react'
import api from '@/lib/api'
import toast from 'react-hot-toast'
import type { MemoryEntry } from '@/types'

export default function MemoriesPage() {
  const [memories, setMemories] = useState<MemoryEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/memories')
      .then(({ data }) => setMemories(data))
      .catch(() => toast.error('Failed to load memories'))
      .finally(() => setLoading(false))
  }, [])

  const fmt = (iso?: string) =>
    iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

  return (
    <div>
      {/* ── HERO ──────────────────────────────────── */}
      <section
        style={{
          padding: '4rem 1.5rem 2.5rem',
          borderBottom: '1px solid var(--border)',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '0.6rem', letterSpacing: '0.24em', textTransform: 'uppercase',
            color: 'var(--text-muted)', marginBottom: '1rem',
            fontFamily: '"Times New Roman", Times, serif',
          }}
        >
          Where you've been
        </p>
        <h1
          style={{
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontStyle: 'italic',
            fontWeight: 700,
            color: 'var(--text)',
          }}
        >
          Memory Archive
        </h1>
      </section>

      {/* ── GRID ──────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)', fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic' }}>
            Loading memories…
          </div>
        ) : memories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
            <div style={{ fontSize: '2.5rem', opacity: 0.15, marginBottom: '1rem' }}>📖</div>
            <div style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              No memories yet
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: '"Times New Roman", Times, serif' }}>
              Complete an experience and write its memory — it'll live here forever.
            </div>
          </div>
        ) : (
          <div
            className="stagger"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {memories.map(({ experience: exp, jar }) => (
              <div
                key={exp.id}
                className="gloss-card"
                style={{
                  borderRadius: 2,
                  padding: '1.75rem',
                  borderTop: `3px solid ${jar.color}`,
                  position: 'relative',
                }}
              >
                {/* Big quote mark */}
                <div
                  style={{
                    position: 'absolute', top: '0.75rem', right: '1.25rem',
                    fontFamily: '"Times New Roman", Times, serif',
                    fontSize: '4rem', lineHeight: 1,
                    color: 'rgba(255,255,255,0.04)',
                    pointerEvents: 'none', userSelect: 'none',
                  }}
                >
                  "
                </div>

                {/* Jar label */}
                <div
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontSize: '0.6rem', letterSpacing: '0.14em',
                    textTransform: 'uppercase', color: 'var(--text-dim)',
                    marginBottom: '0.5rem',
                    fontFamily: '"Times New Roman", Times, serif',
                  }}
                >
                  <span>{jar.emoji}</span>
                  <span>{jar.name}</span>
                </div>

                {/* Experience title */}
                <h3
                  style={{
                    fontFamily: '"Times New Roman", Times, serif',
                    fontSize: '1rem', fontWeight: 700,
                    color: 'var(--text)', marginBottom: '1rem', lineHeight: 1.4,
                  }}
                >
                  {exp.text}
                </h3>

                {/* Photo if present */}
                {exp.photo_url && (
                  <img
                    src={exp.photo_url}
                    alt=""
                    style={{
                      width: '100%', height: 160, objectFit: 'cover',
                      borderRadius: 1, marginBottom: '1rem',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  />
                )}

                {/* Memory body */}
                <p
                  style={{
                    fontFamily: '"Times New Roman", Times, serif',
                    fontSize: '0.84rem', fontStyle: 'italic',
                    lineHeight: 1.9, color: '#a09890',
                    marginBottom: '1.25rem',
                  }}
                >
                  {exp.memory}
                </p>

                <div
                  style={{
                    fontSize: '0.62rem', color: 'var(--text-dim)',
                    letterSpacing: '0.08em',
                    fontFamily: '"Times New Roman", Times, serif',
                  }}
                >
                  {fmt(exp.done_at)}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
