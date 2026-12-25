# Crystal Siege wiki

Player wiki for the Crystal Siege playtest pack. A static Next.js site hosted on Vercel; every push to `main`
deploys to https://wiki.mc.dhz.app. The old address (`dhz.app/crystal-siege-wiki`, GitHub Pages) now only redirects here and keeps serving the
server resource pack.

## Editing content

Everything you'd want to change is plain text:

| File | What it holds |
|---|---|
| `content/<page>.md` | Page text in Markdown. `## Heading` / `### Heading` build the "On this page" list. |
| `public/shots/*.webp` | Screenshots (up to 250 KB). `![What it shows](name.webp "Caption")` alone on a line; two or three lines in a row stand side by side. |
| `content/home.md` | The "About this wiki" text on the home page. |
| `data/pages.json` | The sidebar: page order, titles, groups and one-line descriptions. A new page = a new entry + a `content/<slug>.md` file. |
| `data/site.json` | Server address, Minecraft/pack/build versions, links. Use them anywhere as `{{clientPack}}`, `{{server}}`, `{{mrpack}}`, … |
| `data/changelog.json` | The changelog, newest first. Each entry: `id`, `title`, `date` (YYYY-MM-DD), optional `summary` paragraphs, and `sections` with an optional `title`, optional `notes` and `items` (Markdown strings; an object `{ "text", "items", "ordered"? }` nests a list). Pages of `changelogPerPage` entries are made automatically. |

Markdown supported by the parser (`src/lib/markdown.ts`): headings, paragraphs, nested bullet and numbered lists,
tables, `code`, fenced code blocks, **bold**, *italic*, links, `> **Tip:**` / `Note` / `Warning` callouts, and
buttons: `[Download]({{mrpack}}){button primary}`. Link to another page with `[text](download.md)` or `[text](download.md#updating)`.

## Running it

```bash
npm ci --ignore-scripts
npm run dev        # http://localhost:3000, live reload
npm test           # parser and content checks
npm run build      # static site in out/
npm run preview    # serve out/ at http://localhost:4000
```

Requires Node 22.18+. Dependencies are pinned in `package-lock.json`.

## Checks

`npm test` validates the content (every page has a file, placeholders resolve, changelog dates are ordered, the
search index covers every page). `scripts/privacy-check.mjs` fails the build if private details appear in the
content or output; its pattern lives in the `FORBIDDEN_REGEX` environment variable (Vercel) / secret (GitHub
Actions), not in this public repo.
