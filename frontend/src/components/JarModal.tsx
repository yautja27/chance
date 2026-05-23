import React, { useState, useEffect } from 'react'
import type { Jar, JarCreate } from '@/types'

interface Props {
  jar: Jar | null
  emojis: string[]
  colors: string[]
  onSave: (payload: JarCreate) => void
  onClose: () => void
}

export default function JarModal({ jar, emojis, colors, onSave, onClose }: Props) {
  const [name, setName] = useState(jar?.name ?? '')
  const [desc, setDesc] = useState(jar?.description ?? '')
  const [emoji, setEmoji] = useState(jar?.emoji ?? '🫙')
  const [color, setColor] = useState(jar?.color ?? '#c0392b')

  useEffect(() => {
    if (jar) { setName(jar.name); setDesc(jar.description); setEmoji(jar.emoji); setColor(jar.color) }
  }, [jar])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onSave({ name: name.trim(), description: desc.trim(), emoji, color })
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div
          style={{
            padding: '1.5rem 1.75rem 1.25rem',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}
        >
          <h3
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '1.25rem', fontStyle: 'italic',
            }}
          >
            {jar ? 'Edit jar' : 'New jar'}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={submit} style={{ padding: '1.75rem' }}>
          <div style={{ marginBottom: '1.2rem' }}>
            <label className="label">Jar name</label>
            <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Free Spirit" maxLength={40} required autoFocus />
          </div>

          <div style={{ marginBottom: '1.2rem' }}>
            <label className="label">Description</label>
            <input className="input" type="text" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What kind of experiences go here?" maxLength={120} />
          </div>

          <div style={{ marginBottom: '1.2rem' }}>
            <label className="label">Icon</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4, marginTop: 6 }}>
              {emojis.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setEmoji(em)}
                  style={{
                    background: em === emoji ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${em === emoji ? 'rgba(255,255,255,0.25)' : 'transparent'}`,
                    borderRadius: 2, fontSize: '1.1rem', cursor: 'pointer',
                    padding: '4px', textAlign: 'center', lineHeight: '1.4',
                    transition: 'all 0.1s',
                  }}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label className="label">Colour accent</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: c, border: `2px solid ${c === color ? '#fff' : 'transparent'}`,
                    cursor: 'pointer', transition: 'transform 0.1s',
                    transform: c === color ? 'scale(1.2)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex', justifyContent: 'flex-end', gap: 8,
              paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <button type="button" className="btn btn-ghost text-xs" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-gold text-xs">
              {jar ? 'Save changes' : 'Create jar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
