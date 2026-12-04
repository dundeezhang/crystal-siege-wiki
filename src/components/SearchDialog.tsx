'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useChrome } from './AppChrome'

interface Entry { t: string; g: string; h: string; u: string; x: string }

let indexPromise: Promise<Entry[]> | null = null
const loadIndex = () => (indexPromise ??= fetch('/search.json').then((r) => r.json() as Promise<Entry[]>))

function search(index: Entry[], q: string): Entry[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  const scored: { e: Entry; score: number }[] = []
  for (const e of index) {
    const t = e.t.toLowerCase(), h = e.h.toLowerCase(), x = e.x.toLowerCase()
    let score = 0
    let all = true
    for (const w of terms) {
      let s = 0
      if (h.includes(w)) s += h.startsWith(w) ? 8 : 5
      if (t.includes(w)) s += 3
      if (x.includes(w)) s += 1
      if (!s) { all = false; break }
      score += s
    }
    if (all) scored.push({ e, score: score + (e.h ? 0 : 1) })
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, 12).map((s) => s.e)
}

function snippet(x: string, terms: string[]): string {
  const lx = x.toLowerCase()
  let at = -1
  for (const w of terms) { const p = lx.indexOf(w); if (p >= 0 && (at < 0 || p < at)) at = p }
  if (at < 0) return x.length > 140 ? `${x.slice(0, 140)}…` : x
  const s = Math.max(0, at - 50), e = Math.min(x.length, at + 110)
  return (s ? '…' : '') + x.slice(s, e) + (e < x.length ? '…' : '')
}

function Highlight({ text, terms }: { text: string; terms: string[] }): ReactNode {
  const words = terms.filter((w) => w.length >= 2).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  if (!words.length) return text
  const parts = text.split(new RegExp(`(${words.join('|')})`, 'gi'))
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))
}

/** Command-palette search: fades/scales in, ↑ ↓ to move, ↵ to open, Esc or a click outside to close. */
export default function SearchDialog() {
  const { searchOpen, setSearchOpen } = useChrome()
  const [mounted, setMounted] = useState(false)   // in the DOM
  const [shown, setShown] = useState(false)       // animated in
  const [index, setIndex] = useState<Entry[] | null>(null)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const lastFocus = useRef<Element | null>(null)

  useEffect(() => {
    if (searchOpen) {
      lastFocus.current = document.activeElement
      setQ('')
      setSel(0)
      setMounted(true)
      const raf = requestAnimationFrame(() => setShown(true))
      loadIndex().then(setIndex)
      return () => cancelAnimationFrame(raf)
    }
    setShown(false)
    const t = setTimeout(() => setMounted(false), 160)
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus()
    return () => clearTimeout(t)
  }, [searchOpen])

  useEffect(() => { if (mounted && searchOpen) input.current?.focus() }, [mounted, searchOpen])

  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q])
  const results = useMemo(() => (index ? search(index, q) : []), [index, q])

  useEffect(() => {
    list.current?.querySelector('a.selected')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  if (!mounted) return null

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' && results.length) { e.preventDefault(); setSel((s) => (s + 1) % results.length) }
    else if (e.key === 'ArrowUp' && results.length) { e.preventDefault(); setSel((s) => (s - 1 + results.length) % results.length) }
    else if (e.key === 'Enter' && results[sel]) { e.preventDefault(); setSearchOpen(false); window.location.href = results[sel].u }
    else if (e.key === 'Escape') { e.preventDefault(); setSearchOpen(false) }
  }

  let body: ReactNode
  if (!q.trim()) body = <li className="search-empty">Type to search every page and section.</li>
  else if (!index) body = <li className="search-empty">Loading…</li>
  else if (!results.length) body = <li className="search-empty">No results for “{q}”.</li>
  else body = results.map((e, i) => (
    <li key={e.u + i}>
      <a href={e.u} className={i === sel ? 'selected' : undefined} onMouseMove={() => setSel(i)} onClick={() => setSearchOpen(false)}>
        <span className="r-page">{e.h ? e.t : e.g || 'Page'}</span>
        <span className="r-title"><Highlight text={e.h || e.t} terms={terms} /></span>
        <span className="r-text"><Highlight text={snippet(e.x, terms)} terms={terms} /></span>
      </a>
    </li>
  ))

  return (
    <div className={`search-modal${shown ? ' open' : ' closing'}`} onMouseDown={(e) => { if (e.target === e.currentTarget) setSearchOpen(false) }}>
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the wiki">
        <div className="search-panel">
          <div className="search-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input ref={input} type="search" placeholder="Search the wiki…" autoComplete="off" spellCheck={false} aria-label="Search"
              value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }} onKeyDown={onKeyDown} />
            <kbd>Esc</kbd>
          </div>
          <ul ref={list} className="search-results" role="listbox">{body}</ul>
        </div>
        <p className="search-hint"><kbd>↑</kbd><kbd>↓</kbd> to move · <kbd>↵</kbd> to open · <kbd>Esc</kbd> to close</p>
      </div>
    </div>
  )
}
