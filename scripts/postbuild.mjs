/**
 * GitHub Pages does not rewrite unknown paths to index.html. Copying the built
 * index.html to 404.html lets the SPA boot for deep links such as /projects or
 * /academic and lets React Router render the right page.
 *
 * This script copies index.html to 404.html in both dist/ and dist-social/.
 */
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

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

copy404(resolve('dist'))

// The social-mode bundle is optional (CI only builds the main app).
if (existsSync(resolve('dist-social', 'index.html'))) {
  copy404(resolve('dist-social'))
} else {
  console.log('postbuild: dist-social not built — skipped 404.html copy for social bundle.')
}

console.log('postbuild: done.')
