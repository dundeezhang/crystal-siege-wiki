import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { changelogPages, entryMarkdown, paragraphs, fill, getChangelog, getDocs, getHome, getPages, searchIndex } from '../src/lib/content.ts'

test('every page in data/pages.json has content (or is the changelog)', () => {
  for (const p of getPages()) {
    if (p.slug === 'changelog') continue
    assert.ok(fs.existsSync(`content/${p.slug}.md`), `missing content/${p.slug}.md`)
    assert.ok(p.title && p.group && p.description, `incomplete entry for ${p.slug}`)
  }
})

test('placeholders resolve from data/site.json, including nested ones', () => {
  assert.ok(!fill('{{mrpack}}').includes('{{'))
  assert.match(fill('{{mrpack}}'), /^https:\/\/github\.com\/.+\.mrpack$/)
  for (const d of [getHome(), ...getDocs()]) assert.ok(!d.html.includes('{{'), `unresolved placeholder in ${d.slug}`)
})

test('changelog entries are well formed and newest first', () => {
  const { entries } = getChangelog()
  assert.ok(entries.length > 0)
  for (const e of entries) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(e.id && e.title && e.sections.length, `incomplete entry ${e.id}`)
  }
  const dates = entries.map((e) => e.date)
  assert.deepEqual([...dates].sort().reverse(), dates)
})

// A section's "notes" (or an entry's "summary") written as a plain string instead of a list used to be iterated
// letter by letter, so the changelog showed one character per line. The data must use lists; the renderer copes anyway.
test('changelog summary, notes and items have the right shape', () => {
  const isItem = (it: unknown): boolean =>
    (typeof it === 'string' && it.trim() !== '') ||
    (typeof it === 'object' && it !== null && typeof (it as { text?: unknown }).text === 'string' &&
      Array.isArray((it as { items?: unknown }).items) && (it as { items: unknown[] }).items.every(isItem))
  const isParas = (v: unknown) => v === undefined || (Array.isArray(v) && v.every((p) => typeof p === 'string' && p.trim() !== ''))
  for (const e of getChangelog().entries) {
    assert.ok(isParas(e.summary), `${e.id}: "summary" must be a list of paragraphs`)
    e.sections.forEach((s, k) => {
      assert.ok(isParas(s.notes), `${e.id} section ${k + 1}${s.title ? ` (${s.title})` : ''}: "notes" must be a list of paragraphs, not a string`)
      assert.ok(Array.isArray(s.items) && s.items.every(isItem), `${e.id} section ${k + 1}: "items" must be a list of strings or { text, items }`)
    })
  }
})

test('a notes string stays one paragraph', () => {
  assert.deepEqual(paragraphs('From our simulations.'), ['From our simulations.'])
  const md = entryMarkdown({ id: '9.9.9', title: 'B', date: '2026-12-04', summary: 'Sum up.' as unknown as string[],
    sections: [{ title: 'S', notes: 'Note here.' as unknown as string[], items: ['a'] }] })
  assert.equal(md, '## B (December 4, 2026)\n\nSum up.\n\n### S\n\nNote here.\n\n- a')
})

test('no changelog page has a paragraph of one character', () => {
  for (const d of getDocs().filter((x) => x.slug.startsWith('changelog'))) {
    const tiny = [...d.html.matchAll(/<p>([^<]*)<\/p>/g)].filter((m) => m[1].trim().length <= 1)
    assert.equal(tiny.length, 0, `${d.slug} has ${tiny.length} one-character paragraphs, e.g. ${JSON.stringify(tiny.slice(0, 5).map((m) => m[1]))}`)
  }
})

test('changelog pages hold changelogPerPage entries each', () => {
  const pages = changelogPages()
  assert.equal(pages[0].slug, 'changelog')
  assert.equal(pages[1]?.slug ?? 'changelog-2', 'changelog-2')
  for (const p of pages.slice(0, -1)) assert.equal(p.entries.length, 2)
})

test('entry markdown nests ordered lists under bullets', () => {
  const md = entryMarkdown({ id: '9.9.9', title: 'Server build 9.9.9', date: '2026-12-04', sections: [{ items: ['a', { text: 'b', ordered: true, items: ['c', 'd'] }] }] })
  assert.equal(md, '## Server build 9.9.9 (December 4, 2026)\n\n- a\n- b\n  1. c\n  2. d')
})

test('search index covers every page and has no markup', () => {
  const idx = searchIndex()
  const urls = new Set(idx.map((e) => e.u.split('#')[0]))
  for (const d of getDocs()) assert.ok(urls.has(`/${d.slug}`), `no search entry for ${d.slug}`)
  for (const e of idx) assert.ok(!/<\/?(a|code|span|strong|em|p|li|ul|ol|table|td|th|tr|div|h[1-6]|button)[ >]/i.test(e.x), `markup in search text for ${e.u}`)
})

test('every /downloads/ link in the content points to a file in public/', () => {
  const links = new Set<string>()
  for (const d of [getHome(), ...getDocs()]) for (const m of d.html.matchAll(/href="(\/downloads\/[^"#?]+)"/g)) links.add(m[1])
  assert.ok(links.has('/downloads/crystalsiege-loot-0.14.0.csv'), 'the current 0.14.0 loot sheet is linked')
  assert.ok(links.has('/downloads/crystalsiege-loot-0.13.0-plan.csv') && links.has('/downloads/crystalsiege-loot-0.13.1-plan.csv'), 'planned page links the 0.13.0 and 0.13.1 loot plans')
  assert.ok(links.has('/downloads/crystalsiege-nights-0.17.0.xlsx') && links.has('/downloads/crystalsiege-nights-0.17.0.csv'), 'Chud Nights links the nights sheet')
  assert.ok(links.has('/downloads/crystalsiege-waves-0.17.0.csv'), 'the waves CSV is linked')
  for (const l of links) assert.ok(fs.statSync(`public${decodeURI(l)}`).size > 0, `missing or empty public${l}`)
})

// "overflow-wrap: anywhere" (and "word-break: break-all") shrink an element's min-content width to one letter. Inside an
// auto-layout table that lets a column be squeezed into one character per line, so table cells must undo it.
test('CSS never lets text inside table cells break between any two letters', () => {
  const css = fs.readFileSync('src/app/globals.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }))
  assert.ok(!rules.some((r) => /word-break:\s*break-(all|word)/.test(r.body)), 'word-break: break-all/break-word is not used')
  for (const r of rules.filter((x) => /overflow-wrap:\s*anywhere/.test(x.body))) {
    for (const sel of r.sel.split(',').map((s) => s.trim())) {
      const target = sel.split(/\s+/).pop()!
      const undone = rules.some((u) => /overflow-wrap:\s*(normal|break-word)/.test(u.body) &&
        ['td', 'th'].every((cell) => u.sel.split(',').some((s) => new RegExp(`\\b${cell}\\s+${target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`).test(s.trim()))))
      assert.ok(undone, `"${sel}" sets overflow-wrap: anywhere but no rule resets it for td/th ${target}`)
    }
  }
})

test('every picture a page uses exists, small enough and with its size known', () => {
  const dir = 'public/shots'
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
  const used = new Set<string>()
  for (const d of [getHome(), ...getDocs()]) {
    for (const [, name, rest] of d.html.matchAll(/<img src="\/shots\/([^"]+)"([^>]*)>/g)) {
      used.add(name)
      assert.ok(files.includes(name), `${d.slug}: missing ${dir}/${name}`)
      assert.match(rest, / width="\d+" height="\d+"/, `${d.slug}: no size for ${name}`)
      assert.ok(fs.statSync(`${dir}/${name}`).size <= 250_000, `${name} is over 250 KB`)
    }
  }
})
