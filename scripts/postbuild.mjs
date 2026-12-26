/**
 * GitHub Pages does not rewrite unknown paths to index.html. Copying the built
 * index.html to 404.html lets the SPA boot for deep links such as /projects or
 * /academic and lets React Router render the right page.
 *
 * This script also writes sitemap.xml for the main site from the static routes
 * and the slug-based content collections. AircondLounge summary detail pages
 * are intentionally excluded because they are marked noindex,follow.
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SITE_URL = 'https://suresh199920.github.io'

function copy404(distDir) {
  const indexFile = resolve(distDir, 'index.html')
  const fallbackFile = resolve(distDir, '404.html')

  if (!existsSync(indexFile)) {
    console.error(`postbuild: ${distDir}/index.html was not found. Run the build first.`)
    process.exit(1)
  }

  copyFileSync(indexFile, fallbackFile)
  console.log(`postbuild: copied ${distDir}/index.html to ${distDir}/404.html for SPA deep links.`)
}

function readSlugs(sourceFile) {
  const file = resolve('src/data', sourceFile)
  if (!existsSync(file)) return []
  const source = readFileSync(file, 'utf8')
  const matches = source.matchAll(/^\s*slug:\s*'([^']+)'/gm)
  return [...matches].map((match) => match[1])
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function writeSitemap(distDir) {
  const staticPaths = [
    '/',
    '/professional',
    '/academic',
    '/academic/portfolio',
    '/social',
    '/social/portfolio',
    '/social/gallery',
    '/projects',
    '/knowledge-hub',
    '/knowledge-hub/types-of-actuators-in-hvac',
    '/knowledge-hub/aircondlounge',
    '/knowledge-hub/aircondlounge/about',
    '/contact',
  ]

  const knowledgeSlugs = readSlugs('knowledge.ts')
  const researchSlugs = readSlugs('research.ts')
  const blogSlugs = readSlugs('social.ts')

  const paths = [
    ...staticPaths,
    ...knowledgeSlugs.map((slug) => `/knowledge-hub/${slug}`),
    ...researchSlugs.map((slug) => `/academic/research/${slug}`),
    ...blogSlugs.map((slug) => `/social/blog/${slug}`),
  ]

  const uniquePaths = [...new Set(paths)]
  const urls = uniquePaths
    .map((path) => {
      const loc = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  writeFileSync(resolve(distDir, 'sitemap.xml'), xml, 'utf8')
  console.log(`postbuild: wrote ${distDir}/sitemap.xml with ${uniquePaths.length} URLs.`)
}

copy404(resolve('dist'))
writeSitemap(resolve('dist'))

// The social-mode bundle is optional (CI only builds the main app).
if (existsSync(resolve('dist-social', 'index.html'))) {
  copy404(resolve('dist-social'))
} else {
  console.log('postbuild: dist-social not built — skipped 404.html copy for social bundle.')
}

console.log('postbuild: done.')
