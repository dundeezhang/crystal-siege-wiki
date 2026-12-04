'use client'

import { useCallback, useRef, useState, type CSSProperties } from 'react'
import { useChrome } from './AppChrome'
import ThemeSwitch from './ThemeSwitch'
import { BrandMark } from './icons'

export interface NavItem { href: string; label: string; group: string; active: boolean }

type PillMode = 'idle' | 'fade' | 'slide'

/**
 * The sidebar: brand, grouped page links and the theme switch.
 * One shared hover pill moves behind the links: it fades/scales in on the first hovered link, slides between
 * links after that, fades out when the pointer leaves the list, presses in while clicking, and steps aside for
 * the current page (which keeps its own fill).
 */
export default function Sidebar({ items, siteName }: { items: NavItem[]; siteName: string }) {
  const { setNavOpen } = useChrome()
  const [rect, setRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const [mode, setMode] = useState<PillMode>('idle')
  const [pressing, setPressing] = useState(false)
  const last = useRef<{ x: number; y: number; w: number; h: number } | null>(null)

  const hover = useCallback((el: HTMLElement, active: boolean) => {
    if (active) { setMode('idle'); setRect(null); return }
    const r = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }
    setMode((m) => (m === 'idle' ? 'fade' : 'slide'))
    setRect(r)
  }, [])

  if (rect) last.current = rect
  const shown = rect ?? last.current
  const pillStyle: CSSProperties | undefined = shown
    ? { width: shown.w, height: shown.h, translate: `${shown.x}px ${shown.y}px` }
    : undefined

  const groups: { name: string; items: NavItem[] }[] = []
  for (const it of items) {
    const g = groups[groups.length - 1]
    if (g && g.name === it.group) g.items.push(it)
    else groups.push({ name: it.group, items: [it] })
  }

  return (
    <aside className="sidebar" id="sidebar" aria-label="Site">
      <div className="sidebar-head">
        <a className="brand" href="/"><BrandMark /><span>{siteName}</span></a>
      </div>
      <nav
        className={`nav has-pill${pressing ? ' pressing' : ''}`}
        aria-label="Pages"
        onPointerLeave={() => { setMode('idle'); setRect(null); setPressing(false) }}
        onPointerDown={() => setPressing(true)}
        onPointerUp={() => setPressing(false)}
        onPointerCancel={() => setPressing(false)}
      >
        <div aria-hidden className={`nav-pill${rect ? ' show' : ''}${mode === 'slide' ? ' slide' : ''}`} style={pillStyle} />
        {groups.map((g) => (
          <div key={g.name} role="group" aria-label={g.name}>
            <p className="nav-group">{g.name}</p>
            {g.items.map((it) => (
              <a
                key={it.href}
                href={it.href}
                className={`nav-link${it.active ? ' active' : ''}`}
                aria-current={it.active ? 'page' : undefined}
                onPointerEnter={(e) => hover(e.currentTarget, it.active)}
                onClick={() => setNavOpen(false)}
              >
                {it.label}
              </a>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-foot"><ThemeSwitch /></div>
    </aside>
  )
}
