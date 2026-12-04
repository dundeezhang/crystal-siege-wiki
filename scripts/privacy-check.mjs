// Fail the build if private details (player names, hosts, paths) appear in public content or output.
// The pattern itself is private, so it is NOT stored in this repo: set FORBIDDEN_REGEX (a case-insensitive
// regular expression) as a Vercel environment variable / GitHub Actions secret. Without it the check is skipped
// with a warning (local development), unless REQUIRE_PRIVACY_CHECK=1.
//   node scripts/privacy-check.mjs content data out
import fs from 'node:fs'
import path from 'node:path'

const pattern = process.env.FORBIDDEN_REGEX
if (!pattern) {
  const msg = 'privacy-check: FORBIDDEN_REGEX is not set; skipping.'
  if (process.env.REQUIRE_PRIVACY_CHECK === '1') { console.error(msg); process.exit(1) }
  console.warn(msg)
  process.exit(0)
}
const re = new RegExp(pattern, 'i')
const TEXT = new Set(['.md', '.json', '.html', '.txt', '.js', '.css', '.ts', '.tsx', '.mjs', '.svg', '.xml'])
const hits = []

function walk(p) {
  if (!fs.existsSync(p)) return
  const st = fs.statSync(p)
  if (st.isDirectory()) {
    for (const name of fs.readdirSync(p)) if (name !== 'node_modules' && name !== '.git') walk(path.join(p, name))
  } else if (TEXT.has(path.extname(p))) {
    const m = re.exec(fs.readFileSync(p, 'utf8'))
    if (m) hits.push(p)   // the matched text itself is not printed: build logs can be public
  }
}

for (const dir of process.argv.slice(2)) walk(dir)
if (hits.length) {
  console.error(`privacy-check: private details found in ${hits.length} file(s):\n  ${hits.join('\n  ')}`)
  process.exit(1)
}
console.log('privacy-check: clean')
