import PageShell from '@/components/PageShell'
import { render } from '@/lib/markdown'

export default function NotFound() {
  const { html } = render("Try the search (**⌘K**) or go back to the [home page](./).")
  return (
    <PageShell doc={{ slug: '404', title: 'Page not found', label: 'Page not found', group: 'Get started', description: "That page doesn't exist (any more).",
      navSlug: '', html, headings: [], searchable: false }} />
  )
}
