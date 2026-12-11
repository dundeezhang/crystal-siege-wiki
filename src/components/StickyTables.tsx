'use client'

import { useEffect } from 'react'

/**
 * Keeps every table's header row on screen while the rest of the table scrolls through the content panel.
 * A table that fits across gets plain CSS sticky: its wrapper is marked "fits" and stops being a scroll box, so the
 * header cells stick to the panel's scroll area. A table that scrolls sideways (wide tables on phones) needs its
 * wrapper to stay a scroll box, which would trap CSS sticky, so it's marked "scrolls" and its header cells are moved
 * down on scroll instead (--head-shift). Either way the header stops just under the panel's top edge (the top bar
 * sits above the scroll area), or under the "On this page" dropdown when that's shown (--table-head-top).
 * Without JavaScript the tables simply scroll as before.
 */
export default function StickyTables() {
  useEffect(() => {
    const scroller = document.getElementById('scroller')
    if (!scroller) return
    const tables = Array.from(scroller.querySelectorAll<HTMLTableElement>('.prose .table-wrap > table'))
      .filter((t) => t.tHead && t.parentElement)
    if (!tables.length) return
    const toc = scroller.querySelector<HTMLElement>('.toc-mobile')
    let top = 0
    let queued = false

    const shift = () => {
      queued = false
      const line = scroller.getBoundingClientRect().top + top
      for (const t of tables) {
        const wrap = t.parentElement!
        if (!wrap.classList.contains('scrolls')) continue
        const r = t.getBoundingClientRect()
        const max = Math.max(r.height - t.tHead!.offsetHeight, 0)
        wrap.style.setProperty('--head-shift', `${Math.round(Math.min(Math.max(line - r.top, 0), max))}px`)
      }
    }
    const measure = () => {
      const summary = toc?.querySelector('summary')
      top = toc && summary && getComputedStyle(toc).display !== 'none'
        ? summary.offsetHeight + (toc.offsetHeight - toc.clientHeight)   // the dropdown's closed height, with its border
        : 0
      scroller.style.setProperty('--table-head-top', `${top}px`)
      for (const t of tables) {
        const wrap = t.parentElement!
        const fits = t.getBoundingClientRect().width <= wrap.getBoundingClientRect().width + 0.5   // nothing pokes out of the card
        wrap.classList.toggle('fits', fits)
        wrap.classList.toggle('scrolls', !fits)
        if (fits) wrap.style.removeProperty('--head-shift')
      }
      shift()
    }
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(shift) } }

    measure()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pageshow', measure)
    const ro = new ResizeObserver(measure)
    ro.observe(scroller)
    for (const t of tables) ro.observe(t)
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('pageshow', measure)
      ro.disconnect()
      for (const t of tables) {
        t.parentElement?.classList.remove('fits', 'scrolls')
        t.parentElement?.style.removeProperty('--head-shift')
      }
      scroller.style.removeProperty('--table-head-top')
    }
  }, [])
  return null
}
