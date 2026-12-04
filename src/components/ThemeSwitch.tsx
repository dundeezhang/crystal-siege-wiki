'use client'

import { useEffect, useState } from 'react'

type Pref = 'system' | 'light' | 'dark'
const CHOICES: { pref: Pref; label: string; icon: React.ReactNode }[] = [
  { pref: 'system', label: 'System theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg> },
  { pref: 'light', label: 'Light theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg> },
  { pref: 'dark', label: 'Dark theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg> },
]

/** System / Light / Dark. "System" follows the OS live; the choice is remembered in localStorage. */
export default function ThemeSwitch() {
  const [pref, setPref] = useState<Pref | null>(null)

  useEffect(() => {
    setPref((document.documentElement.dataset.themePref as Pref) || 'system')
  }, [])

  useEffect(() => {
    if (!pref) return
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const apply = () => {
      const root = document.documentElement
      root.dataset.themePref = pref
      root.dataset.theme = pref === 'system' ? (media.matches ? 'light' : 'dark') : pref
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [pref])

  const choose = (p: Pref) => {
    try { localStorage.setItem('cs-theme', p) } catch { /* private mode */ }
    setPref(p)
  }

  return (
    <div className="theme-switch" role="radiogroup" aria-label="Colour theme">
      {CHOICES.map((c) => (
        <button key={c.pref} type="button" role="radio" aria-checked={pref === c.pref} aria-label={c.label} title={c.label.split(' ')[0]}
          onClick={() => choose(c.pref)}>
          {c.icon}
        </button>
      ))}
    </div>
  )
}
