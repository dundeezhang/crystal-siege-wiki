/**
 * The wiki's Markdown parser: exactly the subset the content uses.
 *
 * Blocks: ATX headings (kramdown-style ids, so old #anchors keep working), paragraphs, nested bullet/ordered
 * lists, GFM tables (pipes inside `code` don't split cells; tables with 4+ columns get class "wide"), fenced
 * code (with a copy button), blockquotes (`> **Note:**` / Tip / Warning / Info become callouts), horizontal
 * rules, raw HTML blocks (a line starting with `<`) and pictures: `![alt](name.webp "Caption")` alone on a line shows
 * `public/shots/name.webp`; two or three such lines in a row stand side by side.
 * Inline: `code`, **bold**, *italic*, [links](target) and bare http(s) URLs. `page.md` links become `/page`.
 * `[label](url){button primary}` renders a button; a paragraph of only buttons becomes a button row.
 * Text is HTML-escaped. Kramdown attribute lines (`{: ...}`) are ignored.
 */

export interface Heading {
  level: number
  id: string
  text: string
}

export interface Rendered {
  html: string
  headings: Heading[]
}

const LIST_RE = /^( *)([-*+]|\d+[.)])\s+(.*)$/
const HEADING_RE = /^(#{1,6})\s+(.*?)\s*#*\s*$/
const SHOT_RE = /^!\[([^\]]+)\]\(([\w-]+\.webp)(?: "([^"]*)")?\)$/
const TABLE_SEP_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/
const CALLOUTS: Record<string, string> = { note: 'Note', tip: 'Tip', warning: 'Warning', info: 'Info' }
const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

export function escapeHtml(s: string, quote = true): string {
  return s.replace(quote ? /[&<>"]/g : /[&<>]/g, (c) => ENTITIES[c])
}

export function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
}

/** Width and height of a picture in public/shots, so the page doesn't jump while it loads. */
export type ShotSize = (name: string) => [number, number] | undefined

/** Heading id: lowercase words joined by hyphens (kramdown-style). */
export function slugify(text: string): string {
  const t = stripTags(text).toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').trim().replace(/\s+/g, '-')
  return t || 'section'
}

/** Relative `page.md` links point at the page's clean URL. */
export function linkTarget(url: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('#') || url.startsWith('/')) return url
  const m = /^(?:\.\/)?([\w-]+)\.md(#.*)?$/.exec(url)
  if (m) return (m[1] === 'home' || m[1] === 'index' ? '/' : `/${m[1]}`) + (m[2] ?? '')
  if (url === './' || url === '.') return '/'
  return url
}

const indentOf = (line: string) => line.length - line.trimStart().length

function dedent(lines: string[]): string[] {
  const widths = lines.filter((l) => l.trim()).map(indentOf)
  const cut = widths.length ? Math.min(...widths) : 0
  return lines.map((l) => (l.trim() ? l.slice(cut) : ''))
}

/** Render inline Markdown to HTML. */
export function inline(text: string): string {
  const slots: string[] = []
  const keep = (fragment: string) => `\u0000${slots.push(fragment) - 1}\u0000`

  text = text.replace(/(`+)(.+?)\1/g, (_, __, code: string) => keep(`<code>${escapeHtml(code.trim(), false)}</code>`))
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)(\{button(?: ([\w -]+))?\})?/g, (_, label: string, url: string, btn?: string, variant?: string) => {
    const href = escapeHtml(linkTarget(url.trim()))
    if (btn) {
      const cls = ['button', ...(variant ?? '').split(/\s+/).filter(Boolean)].join(' ')
      return keep(`<a class="${escapeHtml(cls)}" href="${href}">${inline(label)}</a>`)
    }
    return keep(`<a href="${href}">${inline(label)}</a>`)
  })
  text = text.replace(/(?<![\w/"=])(https?:\/\/[^\s<>()]+[^\s<>().,;:!?])/g, (_, url: string) =>
    keep(`<a href="${escapeHtml(url)}">${escapeHtml(url, false)}</a>`))

  text = escapeHtml(text, false)
  text = text.replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/(?<![*\w])\*(?=[^\s*])(.+?)(?<=[^\s*])\*(?![*\w])/g, '<em>$1</em>')
  while (text.includes('\u0000')) text = text.replace(/\u0000(\d+)\u0000/g, (_, n: string) => slots[Number(n)])
  return text
}

/** Split a table row on pipes that are not inside `code`. */
export function splitCells(row: string): string[] {
  row = row.trim()
  if (row.startsWith('|')) row = row.slice(1)
  if (row.endsWith('|') && !row.endsWith('\\|')) row = row.slice(0, -1)
  const cells: string[] = []
  let cur = ''
  let ticks = false
  for (let i = 0; i < row.length; i++) {
    const ch = row[i]
    if (ch === '`') ticks = !ticks
    if (ch === '|' && !ticks && (i === 0 || row[i - 1] !== '\\')) {
      cells.push(cur)
      cur = ''
    } else cur += ch
  }
  cells.push(cur)
  return cells.map((c) => c.trim().replace(/\\\|/g, '|'))
}

class Parser {
  headings: Heading[] = []
  private size: ShotSize
  private ids = new Map<string, number>()

  constructor(size: ShotSize) {
    this.size = size
  }

  private id(text: string): string {
    const base = slugify(inline(text))
    const n = this.ids.get(base) ?? 0
    this.ids.set(base, n + 1)
    return n === 0 ? base : `${base}-${n}`
  }

  private startsBlock(lines: string[], i: number): boolean {
    const line = lines[i]
    const s = line.trim()
    return HEADING_RE.test(s) || SHOT_RE.test(s) || s.startsWith('```') || s.startsWith('>') || LIST_RE.test(line) ||
      (s.startsWith('<') && /^<[A-Za-z/!]/.test(s)) ||
      (s.startsWith('|') && i + 1 < lines.length && TABLE_SEP_RE.test(lines[i + 1])) ||
      /^(-{3,}|\*{3,})$/.test(s)
  }

  blocks(lines: string[]): string {
    const out: string[] = []
    let i = 0
    while (i < lines.length) {
      const line = lines[i]
      const s = line.trim()
      if (!s || (s.startsWith('{:') && s.endsWith('}'))) {
        i++
      } else if (s.startsWith('```')) {
        const lang = s.slice(3).trim()
        let j = i + 1
        while (j < lines.length && !lines[j].trim().startsWith('```')) j++
        const code = escapeHtml(dedent(lines.slice(i + 1, j)).join('\n'), false)
        const cls = lang ? ` class="language-${escapeHtml(lang)}"` : ''
        out.push(`<pre><button type="button" class="button small copy-button" data-copy-code>Copy</button><code${cls}>${code}</code></pre>`)
        i = j + 1
      } else if (HEADING_RE.test(s)) {
        const m = HEADING_RE.exec(s)!
        const level = m[1].length
        const content = inline(m[2])
        const hid = this.id(m[2])
        if (level === 2 || level === 3) this.headings.push({ level, id: hid, text: stripTags(content) })
        out.push(`<h${level} id="${hid}"><a class="anchor" href="#${hid}" aria-hidden="true" tabindex="-1">#</a>${content}</h${level}>`)
        i++
      } else if (SHOT_RE.test(s)) {
        let j = i
        while (j < lines.length && SHOT_RE.test(lines[j].trim())) j++
        const shots = lines.slice(i, j).map((l) => this.shot(l.trim()))
        out.push(shots.length > 1 ? `<div class="shots">${shots.join('')}</div>` : shots[0])
        i = j
      } else if (s.startsWith('<') && /^<[A-Za-z/!]/.test(s)) {
        let j = i
        while (j < lines.length && lines[j].trim()) j++
        out.push(lines.slice(i, j).join('\n'))
        i = j
      } else if (s.startsWith('|') && i + 1 < lines.length && TABLE_SEP_RE.test(lines[i + 1])) {
        let j = i + 2
        while (j < lines.length && lines[j].trim().startsWith('|')) j++
        out.push(this.table(lines[i], lines[i + 1], lines.slice(i + 2, j)))
        i = j
      } else if (s.startsWith('>')) {
        let j = i
        while (j < lines.length && lines[j].trim().startsWith('>')) j++
        out.push(this.quote(lines.slice(i, j).map((l) => l.replace(/^\s*> ?/, ''))))
        i = j
      } else if (LIST_RE.test(line)) {
        const [html, next] = this.list(lines, i)
        out.push(html)
        i = next
      } else if (/^(-{3,}|\*{3,})$/.test(s)) {
        out.push('<hr>')
        i++
      } else {
        let j = i + 1
        while (j < lines.length && lines[j].trim() && !this.startsBlock(lines, j)) j++
        const html = inline(lines.slice(i, j).map((l) => l.trim()).join(' '))
        const onlyButtons = html.replace(/<a class="button[^"]*" href="[^"]*">.*?<\/a>/g, '').trim() === '' && html.includes('class="button')
        out.push(onlyButtons ? `<div class="buttons">${html}</div>` : `<p>${html}</p>`)
        i = j
      }
    }
    return out.join('\n')
  }

  private shot(line: string): string {
    const [, alt, name, caption] = SHOT_RE.exec(line)!
    const wh = this.size(name)
    const dims = wh ? ` width="${wh[0]}" height="${wh[1]}"` : ''
    const img = `<img src="/shots/${name}" alt="${escapeHtml(alt)}"${dims} loading="lazy" decoding="async">`
    // a menu or a tooltip: small on its own, not blown up to the page's width
    const small = wh && Number(wh[0]) < 1000 ? ' small' : ''
    return `<figure class="shot${small}"><a href="/shots/${name}">${img}</a>${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`
  }

  private table(head: string, sep: string, rows: string[]): string {
    const aligns = splitCells(sep).map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : ''))
    const cell = (tag: string, text: string, k: number) => {
      const a = aligns[k] ?? ''
      return `<${tag}${a ? ` style="text-align:${a}"` : ''}>${inline(text)}</${tag}>`
    }
    const hcells = splitCells(head)
    const thead = hcells.some(Boolean) ? `<thead><tr>${hcells.map((c, k) => cell('th', c, k)).join('')}</tr></thead>` : ''
    const body = rows.map((r) => `<tr>${splitCells(r).map((c, k) => cell('td', c, k)).join('')}</tr>`).join('')
    const wide = hcells.length >= 4 ? ' class="wide"' : ''
    return `<div class="table-wrap"><table${wide}>${thead}<tbody>${body}</tbody></table></div>`
  }

  private quote(lines: string[]): string {
    const first = lines.find((l) => l.trim()) ?? ''
    const m = /^\*\*(Note|Tip|Warning|Info):?\*\*:?\s*/i.exec(first)
    if (m) {
      const kind = m[1].toLowerCase()
      const idx = lines.indexOf(first)
      const rest = [...lines.slice(0, idx), first.slice(m[0].length), ...lines.slice(idx + 1)]
      return `<div class="callout callout-${kind}"><p class="callout-title">${CALLOUTS[kind]}</p>${this.blocks(rest)}</div>`
    }
    return `<blockquote>${this.blocks(lines)}</blockquote>`
  }

  private list(lines: string[], i: number): [string, number] {
    const m0 = LIST_RE.exec(lines[i])!
    const base = m0[1].length
    const ordered = /^\d/.test(m0[2])
    const start = ordered ? parseInt(m0[2], 10) : 1
    const items: string[][] = []
    while (i < lines.length) {
      const m = LIST_RE.exec(lines[i])
      if (!m || m[1].length !== base || /^\d/.test(m[2]) !== ordered) break
      const body = [m[3]]
      i++
      while (i < lines.length) {
        if (!lines[i].trim()) {
          let j = i
          while (j < lines.length && !lines[j].trim()) j++
          if (j < lines.length && indentOf(lines[j]) > base) {
            for (let k = i; k < j; k++) body.push('')
            i = j
            continue
          }
          break
        }
        if (indentOf(lines[i]) > base) {
          body.push(lines[i])
          i++
          continue
        }
        break
      }
      items.push(body)
    }
    const out = items.map((body) => {
      const first = [body[0]]
      const rest = dedent(body.slice(1))
      let k = 0
      while (k < rest.length && rest[k].trim() && !LIST_RE.test(rest[k]) && !this.startsBlock(rest, k)) {
        first.push(rest[k].trim())
        k++
      }
      const tail = rest.slice(k)
      const nested = tail.some((l) => l.trim()) ? this.blocks(tail) : ''
      return `<li>${inline(first.join(' '))}${nested}</li>`
    })
    const tag = ordered ? 'ol' : 'ul'
    const attr = ordered && start !== 1 ? ` start="${start}"` : ''
    return [`<${tag}${attr}>${out.join('')}</${tag}>`, i]
  }
}

/** Parse Markdown into HTML plus the h2/h3 headings (for "On this page"). */
export function render(markdown: string, size: ShotSize = () => undefined): Rendered {
  const p = new Parser(size)
  const html = p.blocks(markdown.replace(/\r\n/g, '\n').replace(/\t/g, '    ').split('\n'))
  return { html, headings: p.headings }
}
