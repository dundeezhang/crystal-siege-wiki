import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Crystal Siege', template: '%s · Crystal Siege' },
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = { colorScheme: 'dark light' }

// Applied before first paint so the stored or system theme never flashes the other one.
const themeScript = `(function(){var p='system';try{p=localStorage.getItem('cs-theme')||'system'}catch(e){}
if(['system','light','dark'].indexOf(p)<0)p='system';var d=document.documentElement;d.dataset.themePref=p;
d.dataset.theme=p==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):p})();`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
