/**
 * Build-time content loading. Everything editable lives in plain files:
 *   data/site.json       site facts (server address, versions, links); `{{key}}` placeholders resolve from here
 *   data/pages.json      sidebar pages in order: slug, title, group, description (optional navLabel)
 *   data/changelog.json  changelog entries, newest first
 *   content/<slug>.md    page bodies (Markdown, parsed by ./markdown.ts)
 *   public/shots/*.webp  screenshots, used as ![alt](name.webp "Caption")
 */
import fs from 'node:fs'
import path from 'node:path'
import { render, type Heading } from './markdown.ts'

const ROOT = process.cwd()
const read = (...p: string[]) => fs.readFileSync(path.join(ROOT, ...p), 'utf8')

export interface Site {
  name: string
  home: { title: string; description: string }
  server: string
  minecraft: string
  neoforge: string
  java: string
  serverBuild: string
  clientPack: string
  liveSince: string
  repo: string
  mrpack: string
  footer: string
  changelogPerPage: number
}

export interface PageMeta {
  slug: string
  title: string
  navLabel?: string
  group: string
  description: string
}

export type ChangeItem = string | { text: string; ordered?: boolean; items: ChangeItem[] }

export interface ChangeSection {
  title?: string
  notes?: string[] // one paragraph each; a lone string is read as one paragraph (see paragraphs())
  items: ChangeItem[]
}

export interface ChangeEntry {
  id: string
  title: string
  date: string
  summary?: string[]
  sections: ChangeSection[]
}

export interface Changelog {
  intro: string
  entries: ChangeEntry[]
}

export interface Doc {
  slug: string // URL path without the leading slash ('' for home)
  title: string
  label: string // sidebar / breadcrumb label
  group: string
  description: string
  navSlug: string // sidebar entry to highlight
  html: string // rendered body
  headings: Heading[]
  lead?: string // HTML placed before the body (e.g. the changelog pager)
  rail?: { title: string; links: { href: string; label: string; current: boolean }[] }
  searchable: boolean
}

/** Width and height from a WebP file's header (public/shots). */
export function shotSize(name: string): [number, number] | undefined {
  const file = path.join(ROOT, 'public', 'shots', name)
  if (!fs.existsSync(file)) return undefined
  const b = fs.readFileSync(file)
  const kind = b.toString('latin1', 12, 16)
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
  if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
  return undefined
}

let siteCache: Site | null = null

/** Replace `{{key}}` with values from data/site.json (values may themselves contain placeholders). */
export function fill(text: string): string {
  const s = getSite() as unknown as Record<string, unknown>
  let out = text
  for (let i = 0; i < 3 && out.includes('{{'); i++) {
    out = out.replace(/\{\{(\w+)\}\}/g, (m, key: string) => (typeof s[key] === 'string' ? (s[key] as string) : m))
  }
  return out
}

export function getSite(): Site {
  siteCache ??= JSON.parse(read('data', 'site.json')) as Site
  return siteCache
}

export function getPages(): PageMeta[] {
  const pages = JSON.parse(read('data', 'pages.json')) as PageMeta[]
  return pages.map((p) => ({ ...p, title: fill(p.title), description: fill(p.description) }))
}

export function getChangelog(): Changelog {
  return JSON.parse(read('data', 'changelog.json')) as Changelog
}

export const pageHref = (slug: string) => (slug ? `/${slug}` : '/')

// ---------------------------------------------------------------- changelog
const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function itemsMarkdown(items: ChangeItem[], ordered: boolean, indent: string): string {
  return items
    .map((item, n) => {
      const marker = ordered ? `${n + 1}.` : '-'
      if (typeof item === 'string') return `${indent}${marker} ${item}`
      const child = itemsMarkdown(item.items, !!item.ordered, indent + ' '.repeat(marker.length + 1))
      return `${indent}${marker} ${item.text}\n${child}`
    })
    .join('\n')
}

/** Paragraph lists from the JSON. A bare string must stay one paragraph: iterating it with for...of would split it
 *  into one paragraph per character (the "one letter per line" changelog bug). */
export function paragraphs(v: string | string[] | undefined): string[] {
  if (v === undefined) return []
  return typeof v === 'string' ? [v] : v
}

/** One changelog entry as Markdown: "## Title (Month D, YYYY)", summary paragraphs, sections with lists. */
export function entryMarkdown(e: ChangeEntry): string {
  const parts = [`## ${e.title} (${formatDate(e.date)})`]
  for (const p of paragraphs(e.summary)) parts.push(p)
  for (const s of e.sections) {
    if (s.title) parts.push(`### ${s.title}`)
    for (const n of paragraphs(s.notes)) parts.push(n)
    if (s.items.length) parts.push(itemsMarkdown(s.items, false, ''))
  }
  return parts.join('\n\n')
}

export interface ChangelogPage {
  slug: string
  index: number
  total: number
  label: string
  entries: ChangeEntry[]
}

export function changelogPages(): ChangelogPage[] {
  const { entries } = getChangelog()
  const per = Math.max(1, getSite().changelogPerPage || 2)
  const chunks: ChangeEntry[][] = []
  for (let i = 0; i < entries.length; i += per) chunks.push(entries.slice(i, i + per))
  return chunks.map((chunk, i) => ({
    slug: i === 0 ? 'changelog' : `changelog-${i + 1}`,
    index: i,
    total: chunks.length,
    label: chunk.map((e) => e.id).join(' · '),
    entries: chunk,
  }))
}

function changelogDoc(page: ChangelogPage, all: ChangelogPage[]): Doc {
  const { intro } = getChangelog()
  const md = (page.index === 0 ? `${intro}\n\n` : '') + page.entries.map(entryMarkdown).join('\n\n')
  const { html, headings } = render(fill(md))
  const prev = all[page.index - 1]
  const next = all[page.index + 1]
  const word = (w: string) => `<span class="cl-word">${w}</span>`
  const lead =
    '<nav class="cl-pager" aria-label="Changelog pages">' +
    (prev
      ? `<a class="cl-prev button small" href="${pageHref(prev.slug)}" rel="prev">←${word(' Newer')}</a>`
      : `<span class="cl-off button small disabled" aria-hidden="true">←${word(' Newer')}</span>`) +
    `<span class="cl-where">Page ${page.index + 1} of ${page.total} · ${page.label}</span>` +
    (next
      ? `<a class="cl-next button small" href="${pageHref(next.slug)}" rel="next">${word('Older ')}→</a>`
      : `<span class="cl-off button small disabled" aria-hidden="true">${word('Older ')}→</span>`) +
    '</nav>'
  return {
    slug: page.slug,
    title: 'Changelog',
    label: page.index === 0 ? 'Changelog' : `Changelog, page ${page.index + 1}`,
    group: 'Get started',
    description: page.index === 0 ? 'Every client pack and server build change, newest first.' : 'Older versions, newest first.',
    navSlug: 'changelog',
    html,
    headings,
    lead,
    rail: {
      title: 'Pages',
      links: all.map((p) => ({ href: pageHref(p.slug), label: `${p.index + 1}. ${p.label}`, current: p.slug === page.slug })),
    },
    searchable: true,
  }
}

// ---------------------------------------------------------------- documents
export function getDocs(): Doc[] {
  const docs: Doc[] = []
  const cl = changelogPages()
  for (const p of getPages()) {
    if (p.slug === 'changelog') {
      docs.push(...cl.map((c) => changelogDoc(c, cl)))
      continue
    }
    const { html, headings } = render(fill(read('content', `${p.slug}.md`)), shotSize)
    docs.push({
      slug: p.slug, title: p.title, label: p.navLabel ?? p.title, group: p.group, description: p.description,
      navSlug: p.slug, html, headings, searchable: true,
    })
  }
  return docs
}

export function getDoc(slug: string): Doc | undefined {
  return getDocs().find((d) => d.slug === slug)
}

export function getHome(): Doc {
  const site = getSite()
  const { html, headings } = render(fill(read('content', 'home.md')), shotSize)
  return {
    slug: '', title: site.home.title, label: 'Home', group: 'Get started', description: fill(site.home.description),
    navSlug: '', html, headings, searchable: true,
  }
}

/** Sidebar entries: Home first, then data/pages.json in order. */
export function getNav(): { slug: string; label: string; group: string; description: string }[] {
  return [
    { slug: '', label: 'Home', group: 'Get started', description: '' },
    ...getPages().map((p) => ({ slug: p.slug, label: p.navLabel ?? p.title, group: p.group, description: p.description })),
  ]
}

// ---------------------------------------------------------------- search index
export interface SearchEntry {
  t: string // page title
  g: string // group
  h: string // section heading ('' for the page itself)
  u: string // URL
  x: string // text
}

function plain(html: string): string {
  return html
    .replace(/<button[^>]*>.*?<\/button>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .replace(/#/g, ' ')
    .replace(/\s+([.,;:!?)])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchEntries(doc: Doc): SearchEntry[] {
  const parts = doc.html.split(/(<h[23] id="[^"]+">.*?<\/h[23]>)/s)
  const out: SearchEntry[] = []
  let heading = ''
  let id = ''
  let buf: string[] = [doc.description]
  const flush = () => {
    const x = plain(buf.join(' ')).slice(0, 1500)
    if (heading || x) out.push({ t: doc.title, g: doc.group, h: heading, u: pageHref(doc.slug) + (id ? `#${id}` : ''), x })
  }
  for (const part of parts) {
    const m = /^<h[23] id="([^"]+)">(.*)<\/h[23]>$/s.exec(part)
    if (m) {
      flush()
      id = m[1]
      heading = plain(m[2])
      buf = []
    } else buf.push(part)
  }
  flush()
  return out
}

export function searchIndex(): SearchEntry[] {
  return [getHome(), ...getDocs()].filter((d) => d.searchable).flatMap(searchEntries)
}
