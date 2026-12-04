'use client'

import { useEffect, useRef, useState } from 'react'
import { Chevron, ListIcon } from './icons'

export interface TocHeading { level: number; id: string; text: string }
export interface RailLinks { title: string; links: { href: string; label: string; current: boolean }[] }

/**
 * The id of the section being read in the content panel's scroll area (#scroller).
 * "Scrolled to the very end" picks the last section, but only when the area really scrolls and has been
 * scrolled, so a short page (or one measured before layout settles) never highlights the last section at the top.
 */
function useActiveHeading(headings: TocHeading[], offset: number): string | null {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null)
  useEffect(() => {
    const scroller = document.getElementById('scroller')
    if (!scroller || !headings.length) return
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e)
    let queued = false
    const spy = () => {
      queued = false
      const line = scroller.getBoundingClientRect().top + offset
      const scrollable = scroller.scrollHeight > scroller.clientHeight + 4
      let cur = els[0]
      if (scrollable && scroller.scrollTop > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4) cur = els[els.length - 1]
      else for (const el of els) { if (el.getBoundingClientRect().top <= line) cur = el; else break }
      if (cur) setActive(cur.id)
    }
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(spy) } }
    spy()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', spy)
    window.addEventListener('pageshow', spy)
    const ro = new ResizeObserver(spy)
    ro.observe(scroller)
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', spy)
      window.removeEventListener('pageshow', spy)
      ro.disconnect()
    }
  }, [headings, offset])
  return active
}

function TocList({ headings, active, onPick }: { headings: TocHeading[]; active: string | null; onPick?: () => void }) {
  return (
    <ul className="toc-list">
      {headings.map((h) => (
        <li key={h.id} className={`toc-h${h.level}`}>
          <a href={`#${h.id}`} className={h.id === active ? 'active' : undefined} onClick={onPick}>{h.text}</a>
        </li>
      ))}
    </ul>
  )
}

/** "On this page" beside the article (shown by a container query when the panel is wide enough). */
export function Rail({ headings, extra }: { headings: TocHeading[]; extra?: RailLinks }) {
  const active = useActiveHeading(headings, 24)
  const toc = headings.length >= 2
  if (!toc && !extra) return null
  return (
    <aside className="rail" aria-label="Page navigation">
      {extra && (
        <nav className="rail-section" aria-label={extra.title}>
          <p className="rail-title">{extra.title}</p>
          <ul className="toc-list">
            {extra.links.map((l) => (
              <li key={l.href}><a href={l.href} aria-current={l.current ? 'page' : undefined}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
      {toc && (
        <nav className="rail-section" aria-label="On this page">
          <p className="rail-title"><ListIcon />On this page</p>
          <TocList headings={headings} active={active} />
        </nav>
      )}
    </aside>
  )
}

/** The same list as a sticky dropdown under the header when the rail doesn't fit. */
export function MobileToc({ headings }: { headings: TocHeading[] }) {
  const active = useActiveHeading(headings, 60)
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const close = (e: MouseEvent) => {
      const d = ref.current
      if (d?.open && e.target instanceof Node && !d.contains(e.target)) d.open = false
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])
  if (headings.length < 2) return null
  const current = headings.find((h) => h.id === active)?.text ?? headings[0].text
  return (
    <details className="toc-mobile" ref={ref}>
      <summary><ListIcon /><span>On this page</span><span className="toc-current">{current}</span><Chevron /></summary>
      <TocList headings={headings} active={active} onPick={() => { if (ref.current) ref.current.open = false }} />
    </details>
  )
}
