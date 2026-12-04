'use client'

import { useEffect, useState } from 'react'
import { useChrome } from './AppChrome'
import { MenuIcon, SearchIcon } from './icons'

export function MenuButton() {
  const { navOpen, setNavOpen } = useChrome()
  return (
    <button className="icon-button menu-button" type="button" aria-label="Open navigation" aria-controls="sidebar"
      aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>
      <MenuIcon />
    </button>
  )
}

export function SearchTrigger() {
  const { setSearchOpen } = useChrome()
  const [shortcut, setShortcut] = useState('⌘K')
  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setShortcut('Ctrl K')
  }, [])
  return (
    <button className="search-box" type="button" aria-label="Search the wiki" onClick={() => setSearchOpen(true)}>
      <SearchIcon />
      <span className="search-box-label">Search the wiki</span>
      <kbd className="shortcut">{shortcut}</kbd>
    </button>
  )
}
