import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteConfig } from './src/data/siteConfig.js'

// Hosting in a sub-folder (GitHub Pages project site)? The deploy workflow
// sets VITE_BASE, e.g. /my-repo/. For Vercel or a user site it stays '/'.
const BASE = process.env.VITE_BASE || '/'

const PAGES = ['', '/about', '/skills', '/projects', '/case-studies', '/experience', '/education', '/testimonials', '/blog', '/personal', '/contact', '/privacy']

// Keeps personal details in ONE file (src/data/siteConfig.js): fills the
// <head> tags, generates robots.txt + sitemap.xml, and copies index.html to
// 404.html so refreshing a page works on GitHub Pages.
function siteConfigPlugin() {
  const base = siteConfig.siteUrl.replace(/\/$/, '')
  let outDir = 'dist'
  return {
    name: 'site-config',
    configResolved(cfg) {
      outDir = cfg.build.outDir
    },
    closeBundle() {
      const index = join(outDir, 'index.html')
      if (existsSync(index)) copyFileSync(index, join(outDir, '404.html'))
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replaceAll('__TITLE__', `${siteConfig.tabName} — ${siteConfig.role}`)
          .replaceAll('__DESCRIPTION__', siteConfig.description)
          .replaceAll('__KEYWORDS__', siteConfig.keywords)
          .replaceAll('__NAME__', siteConfig.tabName)
          .replaceAll('__SITE_URL__', base)
      },
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n` })
      const urls = PAGES.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [react(), siteConfigPlugin()],
  define: {
    __ON_VERCEL__: JSON.stringify(!!process.env.VERCEL),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})