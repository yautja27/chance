import React, { useState, useRef } from 'react'
import type { Experience } from '@/types'
import api from '@/lib/api'
import toast from 'react-hot-toast'

interface Props {
  exp: Experience
  onSave: (memory: string, photoUrl?: string) => void
  onClose: () => void
}

export default function CompleteModal({ exp, onSave, onClose }: Props) {
  const [memory, setMemory] = useState('')
  const [photoUrl, setPhotoUrl] = useState<string | undefined>()
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const words = memory.trim() === '' ? 0 : memory.trim().split(/\s+/).length
  const ok = words >= 50

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const { data } = await api.post('/upload/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setPhotoUrl(data.url)
      toast.success('Photo uploaded')
    } catch {
      toast.error('Photo upload failed')
    } finally { setUploading(false) }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ok) return
    onSave(memory.trim(), photoUrl)
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 560 }}>
        <div
          style={{
            padding: '1.5rem 1.75rem 1.25rem',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: '"Times New Roman", Times, serif',
                fontSize: '1.25rem', fontStyle: 'italic', marginBottom: '0.25rem',
              }}
            >
              You did it ✦
            </h3>
            <p
              style={{
                fontSize: '0.7rem', color: 'var(--text-muted)',
                fontFamily: '"Times New Roman", Times, serif', letterSpacing: '0.04em',
              }}
            >
              Write its memory. Minimum 50 words.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1 }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={submit} style={{ padding: '1.75rem' }}>
          {/* Experience label */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="label">Experience</label>
            <div
              style={{
                fontFamily: '"Times New Roman", Times, serif',
                fontSize: '0.92rem', fontStyle: 'italic',
                padding: '0.75rem 1rem',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 1, color: 'var(--text)',
              }}
            >
              {exp.text}
            </div>
          </div>

          {/* Memory textarea */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="label">Your memory</label>
            <textarea
              className="input textarea"
              value={memory}
              onChange={(e) => setMemory(e.target.value)}
              placeholder="Describe what happened, how you felt, who was there, what surprised you…"
              autoFocus
            />
            <div
              style={{
                textAlign: 'right',
                fontSize: '0.62rem',
                marginTop: '0.35rem',
                fontFamily: '"Times New Roman", Times, serif',
                letterSpacing: '0.06em',
              }}
              className={ok ? 'wc-ok' : 'wc-fail'}
            >
              {words} / 50 words minimum
            </div>
          </div>

          {/* Photo upload */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label className="label">Photo (optional)</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhoto}
            />
            {photoUrl ? (
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <img
                  src={photoUrl}
                  alt="Memory"
                  style={{
                    width: '100%', maxHeight: 200, objectFit: 'cover',
                    borderRadius: 1, border: '1px solid rgba(255,255,255,0.08)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setPhotoUrl(undefined)}
                  style={{
                    position: 'absolute', top: 6, right: 6,
                    background: 'rgba(0,0,0,0.7)', border: 'none',
                    color: '#fff', fontSize: '0.7rem', cursor: 'pointer',
                    padding: '2px 6px', borderRadius: 2,
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="btn btn-ghost"
                style={{ width: '100%', justifyContent: 'center', borderStyle: 'dashed', fontSize: '0.7rem' }}
              >
                {uploading ? 'Uploading…' : '+ Add a photo'}
              </button>
            )}
          </div>

          <div
            style={{
              display: 'flex', justifyContent: 'flex-end', gap: 8,
              paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <button type="button" className="btn btn-ghost text-xs" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-gold text-xs" disabled={!ok}>
              Save memory
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
