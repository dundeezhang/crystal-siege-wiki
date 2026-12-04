// Serve the static build (out/) like Vercel does: /page -> page.html, unknown paths -> 404.html.
//   npm run build && npm run preview        (PORT=4000 by default)
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('out')
const port = Number(process.env.PORT || 4000)
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.zip': 'application/zip', '.txt': 'text/plain', '.woff2': 'font/woff2', '.ico': 'image/x-icon' }

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const candidates = clean.endsWith('/') ? [path.join(clean, 'index.html')] : [clean, `${clean}.html`, path.join(clean, 'index.html')]
  for (const c of candidates) {
    const file = path.join(root, c)
    if (file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile()) return file
  }
  return null
}

http.createServer((req, res) => {
  const file = resolve(req.url || '/')
  const target = file ?? path.join(root, '404.html')
  res.writeHead(file ? 200 : 404, { 'content-type': types[path.extname(target)] ?? 'application/octet-stream' })
  fs.createReadStream(target).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(`Preview: http://localhost:${port}/`))
