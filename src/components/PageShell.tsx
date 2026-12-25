import type { ReactNode } from 'react'
import { getNav, getSite, pageHref, type Doc } from '@/lib/content'
import AppChrome from './AppChrome'
import Sidebar from './Sidebar'
import StickyTables from './StickyTables'
import { MobileToc, Rail } from './Toc'
import { MenuButton, SearchTrigger } from './TopbarControls'
import { BrandMark } from './icons'

/**
 * Every page: the frame-coloured sidebar, then the rounded content panel with a fixed header (breadcrumb,
 * centered search, Releases + Download) over its own scroll area holding the article and "On this page".
 */
export default function PageShell({ doc, children }: { doc: Doc; children?: ReactNode }) {
  const site = getSite()
  const nav = getNav().map((n) => ({ href: pageHref(n.slug), label: n.label, group: n.group, active: n.slug === doc.navSlug }))
  const crumbs = doc.slug === ''
    ? <>Home</>
    : <>{doc.group}<span className="sep">/</span><b>{doc.label}</b></>

  return (
    <AppChrome>
      <a className="skip-link" href="#content">Skip to content</a>
      <Sidebar items={nav} siteName={site.name} />
      <div className="shell" id="shell">
        <header className="topbar">
          <div className="topbar-left">
            <MenuButton />
            <a className="brand topbar-brand" href="/"><BrandMark /><span>{site.name}</span></a>
            <p className="crumbs">{crumbs}</p>
          </div>
          <SearchTrigger />
          <div className="topbar-right">
            <a className="button small" href={`${site.repo}/releases`}>Releases</a>
            <a className="button small primary" href="/download">Download</a>
          </div>
        </header>
        <div className="scroller" id="scroller">
          <div className="layout">
            <main className="article" id="content">
              <header className="article-header">
                <h1>{doc.title}</h1>
                {/* A page that opens with its own first sentence needs no second one above it. */}
                {doc.description && !doc.html.startsWith('<p>') && <p className="lede">{doc.description}</p>}
              </header>
              <MobileToc headings={doc.headings} />
              {doc.lead && <div dangerouslySetInnerHTML={{ __html: doc.lead }} />}
              {children}
              <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
              <footer className="site-footer">{site.footer}</footer>
            </main>
            <Rail headings={doc.headings} extra={doc.rail} />
          </div>
        </div>
      </div>
      {/* keyed per page so it measures the new page's tables if navigation ever goes client-side */}
      <StickyTables key={doc.slug} />
    </AppChrome>
  )
}
