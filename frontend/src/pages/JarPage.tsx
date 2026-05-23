import React, { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '@/lib/api'
import type { Jar, Experience, ExpStatus } from '@/types'
import CompleteModal from '@/components/CompleteModal'
import MemoryModal from '@/components/MemoryModal'

type Filter = 'pending' | 'done' | 'all'

export default function JarPage() {
  const { jarId } = useParams<{ jarId: string }>()
  const navigate = useNavigate()
  const [jar, setJar] = useState<Jar | null>(null)
  const [exps, setExps] = useState<Experience[]>([])
  const [filter, setFilter] = useState<Filter>('pending')
  const [loading, setLoading] = useState(true)
  const [addText, setAddText] = useState('')
  const [pulled, setPulled] = useState<Experience | null>(null)
  const [completing, setCompleting] = useState<Experience | null>(null)
  const [viewing, setViewing] = useState<Experience | null>(null)
  const bannerRef = useRef<HTMLDivElement>(null)

  const fetchData = async () => {
    try {
      const [jarRes, expsRes] = await Promise.all([
        api.get(`/jars/${jarId}`),
        api.get(`/jars/${jarId}/experiences`),
      ])
      setJar(jarRes.data)
      setExps(expsRes.data)
    } catch { toast.error('Failed to load jar') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [jarId])

  const addExp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!addText.trim()) return
    try {
      await api.post('/experiences', { text: addText.trim(), jar_id: jarId })
      setAddText('')
      toast.success('Experience added')
      fetchData()
    } catch { toast.error('Failed to add experience') }
  }

  const doPull = async () => {
    try {
      const { data } = await api.post(`/jars/${jarId}/pull`)
      setPulled(data)
      bannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      fetchData()
    } catch (e: any) {
      toast.error(e?.response?.data?.detail || 'No pending experiences')
    }
  }

  const deleteExp = async (id: string) => {
    if (!confirm('Remove this experience?')) return
    try {
      await api.delete(`/experiences/${id}`)
      toast.success('Removed')
      fetchData()
    } catch { toast.error('Failed to delete') }
  }

  const onComplete = async (memory: string, photoUrl?: string) => {
    if (!completing) return
    try {
      await api.patch(`/experiences/${completing.id}/complete`, { memory, photo_url: photoUrl })
      toast.success('✦ Memory saved')
      setCompleting(null)
      setPulled(null)
      fetchData()
    } catch { toast.error('Failed to save') }
  }

  const filtered = exps.filter((e) => {
    if (filter === 'pending') return e.status !== 'done'
    if (filter === 'done') return e.status === 'done'
    return true
  })

  const fmtDate = (iso?: string) => iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem', color: 'var(--text-dim)', fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic' }}>
        Loading…
      </div>
    )
  }

  if (!jar) return null

  const pending = exps.filter(e => e.status !== 'done').length
  const done = exps.filter(e => e.status === 'done').length

  return (
    <div>
      {/* ── HEADER ─────────────────────────────────── */}
      <div
        style={{
          background: 'var(--bg2)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '2rem 2.5rem 1.75rem',
          position: 'relative',
          borderTop: `3px solid ${jar.color}`,
        }}
      >
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '0.65rem', letterSpacing: '0.16em',
            textTransform: 'uppercase', color: 'var(--text-muted)',
            marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: 6,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          ← Back
        </button>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '2.2rem', lineHeight: 1 }}>{jar.emoji}</span>
              <h1
                style={{
                  fontFamily: '"Times New Roman", Times, serif',
                  fontSize: '2rem', fontWeight: 700, color: 'var(--text)',
                }}
              >
                {jar.name}
              </h1>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: 480, lineHeight: 1.8, marginBottom: '1.25rem', fontFamily: '"Times New Roman", Times, serif' }}>
              {jar.description}
            </p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {[{ v: pending, k: 'Pending' }, { v: done, k: 'Done' }].map(({ v, k }) => (
                <div key={k}>
                  <div style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '1.4rem', fontWeight: 700, lineHeight: 1, color: k === 'Done' && v > 0 ? 'var(--gold)' : 'var(--text)' }}>{v}</div>
                  <div style={{ fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: 2, fontFamily: '"Times New Roman", Times, serif' }}>{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ────────────────────────────────── */}
      <div style={{ maxWidth: 840, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>

        {/* Pulled banner */}
        {pulled && (
          <div
            ref={bannerRef}
            className="pulled-glow"
            style={{
              background: 'rgba(212,168,67,0.06)',
              border: '1px solid rgba(212,168,67,0.2)',
              borderRadius: 2,
              padding: '1.25rem 1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem', fontFamily: '"Times New Roman", Times, serif' }}>
              ✦ Pulled for you
            </div>
            <div style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--text)', marginBottom: '0.9rem' }}>
              {pulled.text}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn btn-gold text-xs py-2 px-4" onClick={() => setCompleting(pulled)}>Mark as done</button>
              <button className="btn btn-ghost text-xs py-2 px-3" onClick={() => setPulled(null)}>Dismiss</button>
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 1, overflow: 'hidden' }}>
            {(['pending', 'done', 'all'] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  background: filter === f ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: 'none',
                  borderRight: f !== 'all' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  color: filter === f ? 'var(--text)' : 'var(--text-muted)',
                  fontFamily: '"Times New Roman", Times, serif',
                  fontSize: '0.63rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                  padding: '0.45rem 0.9rem', cursor: 'pointer', transition: 'all 0.15s',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            className="btn"
            onClick={doPull}
            style={{
              background: `linear-gradient(135deg, ${jar.color}dd, ${jar.color})`,
              color: '#fff',
              border: 'none',
              padding: '0.65rem 1.4rem',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              boxShadow: `0 2px 12px ${jar.color}44`,
            }}
          >
            ⚄ Pull one
          </button>
        </div>

        {/* Add experience form */}
        <form onSubmit={addExp} style={{ display: 'flex', gap: 8, marginBottom: '1.5rem' }}>
          <input
            className="input"
            type="text"
            placeholder="Add an experience to this jar…"
            value={addText}
            onChange={(e) => setAddText(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-ghost" style={{ whiteSpace: 'nowrap', fontSize: '0.7rem' }}>
            + Add
          </button>
        </form>

        {/* Experience list */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div className="empty-jar-icon" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🫙</div>
            <div style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
              {filter === 'done' ? 'Nothing completed yet' : 'This jar is empty'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '0.5rem', fontFamily: '"Times New Roman", Times, serif' }}>
              {filter === 'done' ? 'Go do something from this jar!' : 'Add your first experience above.'}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {filtered.map((exp) => (
              <ExpRow
                key={exp.id}
                exp={exp}
                jarColor={jar.color}
                fmtDate={fmtDate}
                onComplete={() => setCompleting(exp)}
                onDelete={() => deleteExp(exp.id)}
                onViewMemory={() => setViewing(exp)}
              />
            ))}
          </div>
        )}
      </div>

      {completing && (
        <CompleteModal
          exp={completing}
          onSave={onComplete}
          onClose={() => setCompleting(null)}
        />
      )}

      {viewing && (
        <MemoryModal
          exp={viewing}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  )
}

function ExpRow({
  exp, jarColor, fmtDate, onComplete, onDelete, onViewMemory,
}: {
  exp: Experience
  jarColor: string
  fmtDate: (s?: string) => string
  onComplete: () => void
  onDelete: () => void
  onViewMemory: () => void
}) {
  const [hov, setHov] = useState(false)
  const isDone = exp.status === 'done'

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? 'rgba(255,255,255,0.03)' : 'var(--bg2)',
        border: `1px solid ${isDone ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: 1,
        overflow: 'hidden',
        transition: 'background 0.15s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.9rem 1.1rem' }}>
        {/* Status dot */}
        <span
          style={{
            width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
            background: isDone ? '#4ade80' : exp.status === 'pulled' ? jarColor : 'transparent',
            border: `1.5px solid ${isDone ? '#4ade80' : exp.status === 'pulled' ? jarColor : 'var(--text-dim)'}`,
          }}
        />

        {/* Text */}
        <span
          style={{
            flex: 1,
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '0.88rem',
            color: isDone ? 'var(--text-dim)' : 'var(--text)',
            textDecoration: isDone ? 'line-through' : 'none',
            lineHeight: 1.5,
          }}
        >
          {exp.text}
        </span>

        <span
          style={{
            fontSize: '0.62rem',
            color: 'var(--text-dim)',
            fontFamily: '"Times New Roman", Times, serif',
            flexShrink: 0,
          }}
        >
          {fmtDate(isDone ? exp.done_at : exp.created_at)}
        </span>

        <div style={{ display: 'flex', gap: 4, flexShrink: 0, opacity: hov ? 1 : 0, transition: 'opacity 0.15s' }}>
          {isDone ? (
            <button
              onClick={onViewMemory}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"Times New Roman", Times, serif', fontSize: '0.68rem', color: 'var(--gold)', letterSpacing: '0.1em', padding: '2px 8px' }}
            >
              📖 Memory
            </button>
          ) : (
            <button
              onClick={onComplete}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"Times New Roman", Times, serif', fontSize: '0.68rem', color: '#4ade80', letterSpacing: '0.1em', padding: '2px 8px' }}
            >
              ✓ Done
            </button>
          )}
          {!isDone && (
            <button
              onClick={onDelete}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"Times New Roman", Times, serif', fontSize: '0.68rem', color: '#f87171', letterSpacing: '0.1em', padding: '2px 8px' }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Memory preview */}
      {isDone && exp.memory && (
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            background: 'rgba(212,168,67,0.03)',
            padding: '0.85rem 1.1rem 0.85rem 2.4rem',
          }}
        >
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '0.3rem', fontFamily: '"Times New Roman", Times, serif' }}>
            Memory
          </div>
          <div
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '0.82rem',
              fontStyle: 'italic',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {exp.memory}
          </div>
        </div>
      )}
    </div>
  )
}
