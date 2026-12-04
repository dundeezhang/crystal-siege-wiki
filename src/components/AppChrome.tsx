'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import SearchDialog from './SearchDialog'

interface Chrome {
  navOpen: boolean
  setNavOpen: (open: boolean) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
}

const ChromeCtx = createContext<Chrome | null>(null)

export function useChrome(): Chrome {
  const c = useContext(ChromeCtx)
  if (!c) throw new Error('useChrome outside <AppChrome>')
  return c
}

const typing = (t: EventTarget | null) =>
  t instanceof Element && !!t.closest('input, textarea, select, [contenteditable="true"]')

/**
 * Page-wide client state and shortcuts: the mobile drawer, the search dialog (⌘K / Ctrl K / "/"), Esc,
 * ← / → between changelog pages, and Copy buttons on code blocks.
 */
export default function AppChrome({ children }: { children: ReactNode }) {
  const [navOpen, setNavOpenState] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const setNavOpen = useCallback((open: boolean) => setNavOpenState(open), [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen)
  }, [navOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((o) => !o)
        return
      }
      if (e.key === 'Escape') {
        setNavOpenState(false)
        return
      }
      if (typing(e.target) || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === '/') {
        e.preventDefault()
        setSearchOpen(true)
        return
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const a = document.querySelector<HTMLAnchorElement>(e.key === 'ArrowLeft' ? '.cl-pager a.cl-prev' : '.cl-pager a.cl-next')
        if (a) window.location.href = a.href
      }
    }
    const onClick = (e: MouseEvent) => {
      const b = e.target instanceof Element ? e.target.closest<HTMLButtonElement>('[data-copy-code]') : null
      if (!b) return
      const code = b.parentElement?.querySelector('code')?.innerText ?? ''
      navigator.clipboard?.writeText(code).then(() => {
        b.textContent = 'Copied'
        setTimeout(() => (b.textContent = 'Copy'), 1200)
      })
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const value = useMemo(() => ({ navOpen, setNavOpen, searchOpen, setSearchOpen }), [navOpen, setNavOpen, searchOpen])
  return (
    <ChromeCtx.Provider value={value}>
      {children}
      <div className="scrim" hidden={!navOpen} onClick={() => setNavOpen(false)} />
      <SearchDialog />
    </ChromeCtx.Provider>
  )
}
