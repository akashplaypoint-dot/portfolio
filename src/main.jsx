import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Mobile / slow-connection visitors get the fast simple portfolio
// immediately and never download the heavy 3D bundle or its ~9MB of
// texture preloads. Desktop (or ?3d=1) loads the full 3D experience.
const params = new URLSearchParams(window.location.search)
const force3d = params.get('3d') === '1'
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '')
  || window.matchMedia('(max-width: 820px)').matches
const conn = navigator.connection || {}
const slowNet = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')

const PROJECTS = [
  ['Xgram', 'Third-party Telegram Android client with Reels, Music and Demo Mode', 'https://github.com/akashplaypoint-dot/xgram'],
  ['Akash Search', 'Telegram search bot with indexed public content', 'https://github.com/akashplaypoint-dot/akash-search'],
  ['Temp Mail Bot', 'Temporary email and OTP notification bot', 'https://github.com/akashplaypoint-dot/temp-mail-telegram-bot'],
  ['Galaxy War Bot', 'Telegram payment bot', 'https://github.com/akashplaypoint-dot/galaxy-war-payment-bot'],
  ['Skytube Web', 'Web video browsing experiment', 'https://github.com/akashplaypoint-dot/skytube-web'],
  ['COMMENTORY BD', 'AI content on YouTube, Facebook and Telegram', 'https://t.me/akashexpress'],
]

function SimpleLanding() {
  return (
    <div style={{ position: 'fixed', inset: 0, overflowY: 'auto', background: 'linear-gradient(160deg,#171233,#2b1b69 55%,#0e7490)', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', padding: '32px 20px 48px' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <h1 style={{ fontSize: 40, margin: '8px 0 4px', letterSpacing: 1 }}>AKASH EXPRESS</h1>
        <p style={{ opacity: 0.92, lineHeight: 1.6 }}>Founder &amp; Full-Stack Developer building Android apps, web platforms, APIs and Telegram bots. Open-source enthusiast and AI &amp; technology explorer from Bangladesh.</p>
        <h2 style={{ marginTop: 28 }}>Projects</h2>
        {PROJECTS.map(([name, desc, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" style={{ display: 'block', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 14, padding: '14px 16px', marginBottom: 12, color: '#fff', textDecoration: 'none' }}>
            <strong>{name}</strong>
            <div style={{ opacity: 0.85, fontSize: 14, marginTop: 4 }}>{desc}</div>
          </a>
        ))}
        <h2 style={{ marginTop: 28 }}>Contact</h2>
        <p style={{ lineHeight: 2 }}>
          <a style={{ color: '#67e8f9' }} href="https://github.com/akashplaypoint-dot">GitHub</a>{' · '}
          <a style={{ color: '#67e8f9' }} href="https://t.me/akashexpress">Telegram @akashexpress</a>{' · '}
          <a style={{ color: '#67e8f9' }} href="mailto:akashplaypoint@gmail.com">akashplaypoint@gmail.com</a>
        </p>
        <a href="?3d=1" style={{ display: 'inline-block', marginTop: 16, background: '#fff', color: '#2b1b69', borderRadius: 999, padding: '12px 22px', fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>Try the 3D version</a>
        <p style={{ opacity: 0.7, fontSize: 13, marginTop: 10 }}>3D version is heavy — best on WiFi / desktop.</p>
      </div>
    </div>
  )
}

const root = createRoot(document.getElementById('root'))

if ((isMobile || slowNet) && !force3d) {
  root.render(<StrictMode><SimpleLanding /></StrictMode>)
} else {
  import('./App.jsx').then(({ default: App }) => {
    root.render(<StrictMode><App /></StrictMode>)
  }).catch((err) => {
    console.error('Failed to load 3D app, showing simple version:', err)
    root.render(<StrictMode><SimpleLanding /></StrictMode>)
  })
}
