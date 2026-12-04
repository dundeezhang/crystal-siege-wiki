import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageShell from '@/components/PageShell'
import { getDoc, getDocs } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return getDocs().map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = getDoc((await params).slug)
  return doc ? { title: doc.label, description: doc.description } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getDoc((await params).slug)
  if (!doc) notFound()
  return <PageShell doc={doc} />
}
