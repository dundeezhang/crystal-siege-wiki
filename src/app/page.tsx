import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import { ArrowRight } from '@/components/icons'
import { getHome, getNav, getSite, pageHref } from '@/lib/content'

export const metadata: Metadata = { title: { absolute: 'Crystal Siege' } }

export default function Home() {
  const site = getSite()
  const doc = getHome()
  const facts: [string, React.ReactNode][] = [
    ['Server address', <><code>{site.server}</code> (no port needed; whitelisted)</>],
    ['Minecraft', `${site.minecraft} with NeoForge ${site.neoforge}, Java ${site.java}`],
    ['Client pack', <>{site.clientPack} (<a href="/download">download</a>)</>],
    ['Server build', `${site.serverBuild}, live since ${site.liveSince}`],
  ]
  const cards = getNav().filter((n) => n.slug)
  return (
    <PageShell doc={doc}>
      <div className="prose">
        <ul className="facts">
          {facts.map(([k, v]) => <li key={k}><span className="fact-label">{k}</span><span className="fact-value">{v}</span></li>)}
        </ul>
        <div className="cards">
          {cards.map((c) => (
            <a key={c.slug} className="card" href={pageHref(c.slug)}>
              <span className="card-body"><span className="card-title">{c.label}</span><span className="card-text">{c.description}</span></span>
              <ArrowRight className="card-arrow" />
            </a>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
