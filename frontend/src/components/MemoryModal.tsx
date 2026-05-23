import React from 'react'
import type { Experience } from '@/types'

interface Props {
  exp: Experience
  onClose: () => void
}

export default function MemoryModal({ exp, onClose }: Props) {
  const fmt = (iso?: string) =>
    iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 540 }}>
        <div
          style={{
            padding: '1.5rem 1.75rem 1.25rem',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          }}
        >
          <h3
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '1.25rem', fontStyle: 'italic',
            }}
          >
            Memory
          </h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1 }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: '1.75rem' }}>
          <h4
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '1.05rem', fontWeight: 700,
              color: 'var(--text)', marginBottom: '1.25rem', lineHeight: 1.4,
            }}
          >
            {exp.text}
          </h4>

          {exp.photo_url && (
            <img
              src={exp.photo_url}
              alt="Memory"
              style={{
                width: '100%', maxHeight: 240, objectFit: 'cover',
                borderRadius: 1, marginBottom: '1.25rem',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            />
          )}

          <p
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: '0.9rem', fontStyle: 'italic',
              lineHeight: 1.95, color: '#a09890',
              marginBottom: '1.5rem',
            }}
          >
            {exp.memory}
          </p>

          <div
            style={{
              fontSize: '0.62rem', color: 'var(--text-dim)',
              letterSpacing: '0.1em',
              fontFamily: '"Times New Roman", Times, serif',
            }}
          >
            Completed {fmt(exp.done_at)}
          </div>
        </div>
      </div>
    </div>
  )
}
