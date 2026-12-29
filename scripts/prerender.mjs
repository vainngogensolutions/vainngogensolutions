import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer, loadEnv } from 'vite'

const origin = 'https://vainngogensolutions.com'
const routes = [
  { path: '/', page: 'home' },
  { path: '/about-us', page: 'about' },
  { path: '/services', page: 'services' },
  { path: '/ai-solutions', page: 'ai' },
  { path: '/industries', page: 'industries' },
  { path: '/our-work', page: 'work' },
  { path: '/careers', page: 'careers' },
  { path: '/technology', page: 'technology' },
  { path: '/contact', page: 'contact' },
  { path: '/privacy', page: 'privacy' },
  { path: '/terms', page: 'terms' },
]

const outputDirectory = path.resolve('dist')
const verificationToken = process.env.VITE_GOOGLE_SITE_VERIFICATION
  ?? loadEnv('production', process.cwd(), 'VITE_').VITE_GOOGLE_SITE_VERIFICATION
  ?? ''
const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

function setMeta(html, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${escapedKey}")[^>]*>`, 'gi')
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`
  let replaced = false
  html = html.replace(matcher, () => {
    if (replaced) return ''
    replaced = true
    return tag
  })
  return replaced ? html : html.replace('</head>', `    ${tag}\n  </head>`)
}

function setCanonical(html, url) {
  const matcher = /<link\b(?=[^>]*\brel="canonical")[^>]*>/gi
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`
  let replaced = false
  html = html.replace(matcher, () => {
    if (replaced) return ''
    replaced = true
    return tag
  })
  return replaced ? html : html.replace('</head>', `    ${tag}\n  </head>`)
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
}

function injectSchema(html, graph) {
  const json = JSON.stringify(graph)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
  const withoutExisting = html.replace(
    /<script\b(?=[^>]*\bid="route-schema")[^>]*>[\s\S]*?<\/script>/gi,
    '',
  )
  return withoutExisting.replace(
    '</head>',
    `    <script id="route-schema" type="application/ld+json">${json}</script>\n  </head>`,
  )
}

function withRouteMetadata(template, route, pageSeo, company, buildSeoGraph) {
  const config = pageSeo[route.page]
  const title = route.page === 'home' ? config.title : `${config.title} | ${company.name}`
  const description = config.description
  const image = `${company.domain}${company.logoPath}`
  let html = setTitle(template, title)

  html = setMeta(html, 'name', 'description', description)
  html = setMeta(html, 'name', 'robots', config.robots)
  if (verificationToken) {
    html = setMeta(html, 'name', 'google-site-verification', verificationToken)
  }
  html = setMeta(html, 'property', 'og:type', 'website')
  html = setMeta(html, 'property', 'og:site_name', company.name)
  html = setMeta(html, 'property', 'og:locale', 'en_US')
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  if (config.canonical === false) {
    html = html.replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*>/gi, '')
  } else {
    html = setMeta(html, 'property', 'og:url', `${company.domain}${config.path}`)
  }
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'property', 'og:image:alt', `${company.name} logo`)
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = setMeta(html, 'name', 'twitter:title', title)
  html = setMeta(html, 'name', 'twitter:description', description)
  html = setMeta(html, 'name', 'twitter:image', image)
  html = setMeta(html, 'name', 'twitter:image:alt', `${company.name} logo`)

  if (config.canonical === false) {
    html = html.replace(/<link\b(?=[^>]*\brel="canonical")[^>]*>/gi, '')
  } else {
    html = setCanonical(html, `${company.domain}${config.path}`)
  }

  return route.page === 'not-found' ? html : injectSchema(html, buildSeoGraph(route.page))
}

function assertPageMetadata(html, route, pageSeo, company) {
  const config = pageSeo[route.page]
  const title = route.page === 'home' ? config.title : `${config.title} | ${company.name}`
  const canonicalCount = [...html.matchAll(/<link\b(?=[^>]*\brel="canonical")[^>]*>/gi)].length
  const schemaCount = [...html.matchAll(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>/gi)].length

  assert.doesNotMatch(html, /<meta\b[^>]*\bhttp-equiv\s*=\s*["']?refresh\b/i, `${route.path} does not auto-refresh`)
  const escapedTitle = escapeHtml(title).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  assert.match(html, new RegExp(`<title>${escapedTitle}<\\/title>`))
  assert.match(html, /<meta name="description" content="[^"]+"\s*\/>/)
  assert.match(html, new RegExp(`<meta name="robots" content="${config.robots}"\\s*\\/>`))
  assert.equal(canonicalCount, config.canonical === false ? 0 : 1)
  assert.equal(schemaCount, route.page === 'not-found' ? 0 : 1)

  for (const [attribute, key] of [
    ['name', 'description'],
    ['name', 'robots'],
    ['property', 'og:title'],
    ['property', 'og:description'],
    ['property', 'og:image'],
    ['name', 'twitter:card'],
    ['name', 'twitter:title'],
    ['name', 'twitter:description'],
  ]) {
    const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const count = [...html.matchAll(new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${escapedKey}")[^>]*>`, 'gi'))].length
    assert.equal(count, 1, `${route.path} has one ${key} tag`)
  }

  if (route.page !== 'not-found') {
    assert.match(html, new RegExp(`<link rel="canonical" href="${company.domain}${config.path}"`))
    const jsonLd = html.match(/<script\b(?=[^>]*\btype="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/i)?.[1]
    assert.ok(jsonLd, `${route.path} has structured data`)
    assert.equal(JSON.parse(jsonLd)['@context'], 'https://schema.org')
  }
}

function assertInternalLinks(html, routesToCheck) {
  const knownRoutes = new Set(routesToCheck.map((route) => route.path))
  const anchors = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map((match) => match[1])

  for (const anchor of anchors) {
    const pathOnly = anchor.split(/[?#]/, 1)[0]
    if (!pathOnly.startsWith('/') || pathOnly.startsWith('//')) continue
    assert.ok(
      knownRoutes.has(pathOnly) || pathOnly === '/innogen-logo.svg' || pathOnly === '',
      `broken internal link: ${anchor}`,
    )
  }
}

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })

try {
  const [{ render }, seo, site] = await Promise.all([
    vite.ssrLoadModule('/src/entry-server.tsx'),
    vite.ssrLoadModule('/src/config/seo.js'),
    vite.ssrLoadModule('/src/config/site.js'),
  ])
  const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8')

  for (const route of [...routes, { path: '/__not-found__', page: 'not-found', output: '404.html' }]) {
    const page = renderToString(createElement('div', { id: 'root' }, render(route.path)))
    const destination = route.output
      ? path.join(outputDirectory, route.output)
      : route.path === '/'
        ? path.join(outputDirectory, 'index.html')
        : path.join(outputDirectory, `${route.path.slice(1)}.html`)
    const html = withRouteMetadata(template, route, seo.pageSeo, site.company, seo.buildSeoGraph)
      .replace('<div id="root"></div>', page)

    assert.match(html, /<main\b[^>]*id="main-content"/, `${route.path} renders main content`)
    assertInternalLinks(html, routes)
    assertPageMetadata(html, route, seo.pageSeo, site.company)
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, html)
  }

  const sitemap = await readFile(path.join(outputDirectory, 'sitemap.xml'), 'utf8')
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  assert.deepEqual(
    sitemapUrls.sort(),
    routes.map((route) => `${origin}${route.path === '/' ? '/' : route.path}`).sort(),
  )
  assert.ok(!sitemap.includes('/about</loc>'), 'the duplicate about route is excluded')

  const robots = await readFile(path.join(outputDirectory, 'robots.txt'), 'utf8')
  assert.match(robots, /User-agent:\s*\*/i)
  assert.match(robots, /Allow:\s*\//i)
  assert.match(robots, new RegExp(`Sitemap:\\s*${origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/sitemap\\.xml`))

  console.log(`Prerendered and validated ${routes.length} public routes and the 404 page.`)
} finally {
  await vite.close()
}
