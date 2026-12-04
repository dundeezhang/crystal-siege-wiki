import { searchIndex } from '@/lib/content'

export const dynamic = 'force-static'

/** The search index, generated at build time from every page's own text (one entry per page and section). */
export function GET() {
  return Response.json(searchIndex())
}
