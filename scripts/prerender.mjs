// Prerender all routes to static .html files matching the old site's URLs.
import { renderToString } from 'react-dom/server'
import { createElement as h } from 'react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const cities = JSON.parse(fs.readFileSync(path.join(root, 'src/data/cities.json'), 'utf8'))

// 1. SSR bundle
await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: 'dist-ssr',
    rollupOptions: { output: { format: 'es' } },
  },
})
const { render } = await import(path.join(root, 'dist-ssr/entry-server.js'))

// 2. client bundle already built to dist/ by `vite build` (see package.json)
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const css = fs.readdirSync(path.join(dist, 'assets')).filter((f) => f.endsWith('.css'))[0]
const js = fs.readdirSync(path.join(dist, 'assets')).filter((f) => f.endsWith('.js'))[0]

const esc = (s) => (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const ROUTES = [
  { file: 'index.html', page: { type: 'home' }, title: 'Famous Cities: Travel Guides to the World\'s Most Famous Cities', desc: 'Explore famous cities through landmarks, history, culture and architecture — with fun facts, maps and bookable tours.' },
  { file: 'cities.html', page: { type: 'cities' }, title: 'All Cities | Famous Cities', desc: 'Browse every city guide on Famous Cities by region.' },
  { file: 'support.html', page: { type: 'support' }, title: 'Support Famous Cities | Help an Independent Travel Project Grow', desc: 'Support Famous Cities — an independent city-guide project. Learn what donations fund and how to contribute via GoFundMe or Buy Me a Coffee.' },
  { file: 'privacy.html', page: { type: 'privacy' }, title: 'Privacy Policy & Affiliate Disclosure | Famous Cities', desc: 'How Famous Cities handles your information, cookies and affiliate links.' },
  { file: 'speed-tour.html', page: { type: 'speed-tour' }, title: "IShowSpeed's World Tour | Famous Cities", desc: 'Every leg of IShowSpeed\'s IRL world tours, with full travel guides for the cities he streamed from.' },
  { file: 'best-cities-2026.html', page: { type: 'best-cities' }, title: 'Best Cities 2026 | Famous Cities', desc: 'The best cities in the world for 2026, ranked.' },
  { file: 'Best-City-Image-Swap.html', page: { type: 'image-swap' }, title: 'Methodology | Famous Cities', desc: 'How cities are scored: People, Location, Promotion, Prosperity, Programming and Product.' },
]
for (const c of cities) {
  ROUTES.push({
    file: `${c.slug}.html`,
    page: { type: 'city', slug: c.slug },
    title: c.title_tag || `${c.name} | Famous Cities`,
    desc: c.meta_desc || `Travel guide to ${c.name}: fun facts, map, hotels and tours.`,
  })
}

const today = new Date().toISOString().slice(0, 10)
const SITE = 'https://famous-cities.netlify.app'
const urls = []

for (const r of ROUTES) {
  const html = render(r.page)
  const pageJson = JSON.stringify(r.page).replace(/</g, '\\u003c')
  const out = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace('</title>', `</title>\n  <meta name="description" content="${esc(r.desc)}">`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div><script>window.__PAGE__=${pageJson}</script>`)
    .replace('src="/src/main.jsx"', `src="/assets/${js}"`)
    .replace('</head>', `  <link rel="stylesheet" href="/assets/${css}">\n</head>`)
  fs.writeFileSync(path.join(dist, r.file), out)
  urls.push(r.file)
}

// sitemap + robots
const sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for (const u of urls) {
  const prio = u === 'index.html' ? '1.0' : u === 'cities.html' ? '0.9' : u.endsWith('.html') && cities.some((c) => `${c.slug}.html` === u) ? '0.7' : '0.6'
  sm.push(`  <url><loc>${SITE}/${u}</loc><lastmod>${today}</lastmod><priority>${prio}</priority></url>`)
}
sm.push('</urlset>')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sm.join('\n'))
fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n')
console.log(`prerendered ${urls.length} pages`)
