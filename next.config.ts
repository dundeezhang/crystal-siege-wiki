import type { NextConfig } from 'next'

// A fully static site: every page, the search index and the 404 are generated at build time.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default nextConfig
