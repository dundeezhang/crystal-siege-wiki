import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inline, render, splitCells } from '../src/lib/markdown.ts'

test('inline formatting, links and escaping', () => {
  assert.equal(inline('**a** and *b* and `<c>`'), '<strong>a</strong> and <em>b</em> and <code>&lt;c&gt;</code>')
  assert.equal(inline('[Download](download.md#updating)'), '<a href="/download#updating">Download</a>')
  assert.equal(inline('[home](./)'), '<a href="/">home</a>')
  assert.match(inline('see https://example.com/x.'), /<a href="https:\/\/example.com\/x">/)
  assert.equal(inline('a < b & c'), 'a &lt; b &amp; c')
})

test('button links and a row of buttons', () => {
  const { html } = render('[Get it](https://x.test/a){button primary} [More](https://x.test/b){button}')
  assert.equal(html, '<div class="buttons"><a class="button primary" href="https://x.test/a">Get it</a> <a class="button" href="https://x.test/b">More</a></div>')
})

test('nested lists', () => {
  const { html } = render('- **Loop:**\n  1. Day\n  2. Night\n     - extra\n- End')
  assert.equal(html, '<ul><li><strong>Loop:</strong><ol><li>Day</li><li>Night<ul><li>extra</li></ul></li></ol></li><li>End</li></ul>')
})

test('tables: code-aware cells, empty header, wide tables', () => {
  assert.deepEqual(splitCells('| `/wave list|status` | yes |'), ['`/wave list|status`', 'yes'])
  const { html } = render('| | |\n|---|---|\n| `/wave list|status` | yes |')
  assert.ok(!html.includes('<thead>'))
  assert.ok(html.includes('<td><code>/wave list|status</code></td><td>yes</td>'))
  assert.ok(render('| a | b | c | d |\n|---|---|---|---|\n| 1 | 2 | 3 | 4 |').html.includes('<table class="wide">'))
})

test('heading ids and the on-this-page list', () => {
  const { html, headings } = render('## 1. Quick start\n\ntext\n\n### Tips\n\n## Tips')
  assert.deepEqual(headings, [
    { level: 2, id: '1-quick-start', text: '1. Quick start' },
    { level: 3, id: 'tips', text: 'Tips' },
    { level: 2, id: 'tips-1', text: 'Tips' },
  ])
  assert.ok(html.includes('<h2 id="1-quick-start">'))
})

test('code blocks and callouts', () => {
  const { html } = render('```\n/cs spawn <mob>\n```\n\n> **Tip:** read this')
  assert.ok(html.includes('<code>/cs spawn &lt;mob&gt;</code></pre>'))
  assert.ok(html.includes('data-copy-code'))
  assert.ok(html.includes('class="callout callout-tip"'))
})

test('pictures: one alone, several side by side', () => {
  const one = render('Text.\n\n![A wall](wall.webp "A **wall**")', () => [1280, 720]).html
  assert.ok(one.includes('<figure class="shot"><a href="/shots/wall.webp"><img src="/shots/wall.webp" alt="A wall" width="1280" height="720" loading="lazy" decoding="async"></a><figcaption>A <strong>wall</strong></figcaption></figure>'))
  assert.ok(render('![A menu](menu.webp)', () => [714, 732]).html.includes('<figure class="shot small">'))
  assert.match(render('![A](a.webp)\n![B](b.webp)').html, /^<div class="shots"><figure.*<figure.*<\/div>$/)
})
