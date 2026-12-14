import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { changelogPages, entryMarkdown, fill, getChangelog, getDocs, getHome, getPages, searchIndex } from '../src/lib/content.ts'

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
  assert.ok(links.has('/downloads/crystalsiege-nights-0.16.12.xlsx') && links.has('/downloads/crystalsiege-nights-0.16.12.csv'), 'Chud Nights links the nights sheet')
  for (const l of links) assert.ok(fs.statSync(`public${decodeURI(l)}`).size > 0, `missing or empty public${l}`)
})
