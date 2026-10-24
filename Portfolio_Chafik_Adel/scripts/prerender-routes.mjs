// Après `vite build` : une page HTML par route (dist/<route>/index.html), 404.html et sitemap.xml.
// GitHub Pages n'a pas de réécriture d'URL : chaque route doit exister comme fichier pour
// répondre 200 avec ses propres balises (titre, description, canonical, Open Graph).
// Le contenu reste rendu par React ; seules les balises du <head> changent.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { routes, SITE_URL } from '../src/data/seo.js'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const shell = readFileSync(path.join(dist, 'index.html'), 'utf8')

const escape = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// URL publique : barre oblique finale, comme GitHub Pages sert un dossier
const urlFor = route => SITE_URL + (route === '/' ? '/' : `${route}/`)

// Remplace une balise qui doit apparaître exactement une fois dans le gabarit
const replaceOnce = (html, re, replacement, label) => {
  const count = (html.match(new RegExp(re.source, 'g')) || []).length
  if (count !== 1) throw new Error(`${label} : ${count} occurrence(s) dans dist/index.html, 1 attendue`)
  return html.replace(re, replacement)
}

const render = ({ path: route, title, description }) => {
  const t = escape(title), d = escape(description), u = urlFor(route)
  let html = shell
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, 'title')
  html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${d}"`, 'description')
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${u}"`, 'canonical')
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${u}"`, 'og:url')
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${t}"`, 'og:title')
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${d}"`, 'og:description')
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${t}"`, 'twitter:title')
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${d}"`, 'twitter:description')
  return html
}

for (const route of routes) {
  const dir = route.path === '/' ? dist : path.join(dist, ...route.path.split('/').filter(Boolean))
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'index.html'), render(route))
}

// 404.html : GitHub Pages le sert pour toute URL inconnue ; l'application affiche « Page introuvable »
const home = routes.find(r => r.path === '/')
let notFound = render(home)
notFound = notFound.replace(/<link rel="canonical" href="[^"]*" \/>\s*/, '')
notFound = replaceOnce(notFound, /<meta charset="UTF-8" \/>/, '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />', 'charset')
writeFileSync(path.join(dist, '404.html'), notFound)

// sitemap.xml : toutes les routes indexables, date du build
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url>\n    <loc>${urlFor(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

console.log(`prerender : ${routes.length} pages, 404.html, sitemap.xml (${routes.length} URL)`)
