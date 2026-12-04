// Build the GitHub Pages site that now only redirects (old address: https://dhz.app/crystal-siege-wiki/).
// Every old URL (page.html, the home page, unknown paths via 404.html) forwards to the same page on the new site
// (data/site.json "url"), keeping any #section. The Minecraft server's resource pack stays at its old address,
// byte for byte, because Minecraft clients don't follow HTML redirects.
//   node scripts/build-redirects.mjs            -> pages-out/
import fs from 'node:fs'
import path from 'node:path'

const site = JSON.parse(fs.readFileSync('data/site.json', 'utf8'))
const pages = JSON.parse(fs.readFileSync('data/pages.json', 'utf8'))
const changelog = JSON.parse(fs.readFileSync('data/changelog.json', 'utf8'))
const base = String(site.url || '').replace(/\/$/, '')
if (!/^https:\/\//.test(base)) throw new Error('data/site.json needs "url" (the new site, https://...)')

const out = 'pages-out'
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const page = (target, script) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Crystal Siege wiki has moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${esc(target)}">
<meta http-equiv="refresh" content="0; url=${esc(target)}">
<script>${script}</script>
</head><body style="font-family:system-ui,sans-serif;padding:2rem">
<p>The Crystal Siege wiki has moved to <a href="${esc(target)}">${esc(target)}</a>.</p>
</body></html>
`
const go = (target) => `location.replace(${JSON.stringify(target)}+location.hash)`

const perPage = Math.max(1, site.changelogPerPage || 2)
const changelogPages = Math.ceil(changelog.entries.length / perPage)
const slugs = pages.map((p) => p.slug).concat(Array.from({ length: changelogPages - 1 }, (_, i) => `changelog-${i + 2}`))

fs.writeFileSync(path.join(out, 'index.html'), page(`${base}/`, go(`${base}/`)))
for (const slug of slugs) fs.writeFileSync(path.join(out, `${slug}.html`), page(`${base}/${slug}`, go(`${base}/${slug}`)))
// Any other old path: strip the old prefix and ".html", keep the rest.
const fallback = `var p=location.pathname.replace(/^\\/crystal-siege-wiki/,'').replace(/\\.html$/,'').replace(/^\\/index$/,'/');location.replace(${JSON.stringify(base)}+(p||'/')+location.hash)`
fs.writeFileSync(path.join(out, '404.html'), page(`${base}/`, fallback))
fs.copyFileSync('public/crystalsiege-resources.zip', path.join(out, 'crystalsiege-resources.zip'))
fs.writeFileSync(path.join(out, '.nojekyll'), '')
console.log(`pages-out: ${slugs.length + 2} redirect pages -> ${base}, plus crystalsiege-resources.zip`)
