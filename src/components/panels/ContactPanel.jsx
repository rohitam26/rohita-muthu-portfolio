import { useState } from 'react'
import { CONTACT_LINKS, IDENTITY } from '../../data/universeData.js'

function ChannelIcon({ id }) {
  if (id === 'email') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    )
  }
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42 1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22c-1.57 0-2.55.86-2.98 1.56V8.5H9.81c.04.96 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.49v5.89h3.42v-6.48Z" />
    </svg>
  )
}

export default function ContactPanel() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    if (!navigator.clipboard) return
    navigator.clipboard
      .writeText(IDENTITY.email)
      .then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      })
      .catch(() => {})
  }

  return (
    <div className="dossier-stack">
      <p className="dossier-paragraph">
        Direct communication channels for {IDENTITY.name}.
      </p>

      <div className="channel-ledger">
        {CONTACT_LINKS.map((item) => (
          <div key={item.id} className="channel-row">
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="channel-link"
            >
              <span className="channel-icon">
                <ChannelIcon id={item.id} />
              </span>
              <span className="channel-meta">
                <span className="channel-name">{item.label}</span>
                <span className="channel-value">{item.value}</span>
                <span className="channel-desc">{item.description}</span>
              </span>
              <span className="channel-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            {item.id === 'email' && (
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
