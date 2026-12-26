import { createHash } from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * The production build ships a strict `script-src 'self'` CSP (see index.html).
 * In `vite dev`, @vitejs/plugin-react injects a small inline React Refresh
 * preamble that the static build never contains. Add its hash to the CSP meta
 * during dev only, so local development and the local admin studio keep working
 * without weakening the production policy.
 */
function devCspInlineScripts(): Plugin {
  return {
    name: 'dev-csp-inline-scripts',
    apply: 'serve',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const hashes: string[] = []
        const scriptPattern = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi
        for (const match of html.matchAll(scriptPattern)) {
          const attrs = match[1] ?? ''
          const body = match[2] ?? ''
          if (/application\/(?:ld\+)?json/i.test(attrs)) continue
          if (!body.trim()) continue
          hashes.push(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
        }
        if (!hashes.length) return html
        return html.replace(
          /(\bcontent="[^"]*script-src 'self')([^"]*")/i,
          (_, prefix: string, suffix: string) => `${prefix} ${hashes.join(' ')}${suffix}`,
        )
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devCspInlineScripts()],
})
