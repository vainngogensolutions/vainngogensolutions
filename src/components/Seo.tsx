import { useEffect } from 'react'
import { buildSeoGraph, getPageSeo } from '../config/seo'
import { company } from '../config/site'

type Schema = Record<string, unknown>

type SeoProps = {
  page: string
  schema?: Schema
}

function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = value
}

function setCanonical(url: string) {
  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
}

function serializeJsonLd(value: unknown) {
  return (JSON.stringify(value) ?? '')
    .replace(/</g, '\\u003C')
    .replace(/>/g, '\\u003E')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

export default function Seo({ page, schema }: SeoProps) {
  useEffect(() => {
    const config = getPageSeo(page)
    const fullTitle = page === 'home' ? config.title : `${config.title} | ${company.name}`
    const canonicalUrl = `${company.domain}${config.path}`
    const imageUrl = `${company.domain}${company.logoPath}`

    document.title = fullTitle

    setMeta('name', 'description', config.description)
    setMeta('name', 'robots', config.robots)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', company.name)
    setMeta('property', 'og:locale', 'en_US')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', config.description)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:image:alt', `${company.name} logo`)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', config.description)
    setMeta('name', 'twitter:image', imageUrl)
    setMeta('name', 'twitter:image:alt', `${company.name} logo`)
    if (page === 'not-found') {
      document.head.querySelector('link[rel="canonical"]')?.remove()
      document.head.querySelector('meta[property="og:url"]')?.remove()
    } else {
      setMeta('property', 'og:url', canonicalUrl)
      setCanonical(canonicalUrl)
    }

    let schemaElement = document.head.querySelector<HTMLScriptElement>(
      'script#route-schema',
    )
    if (!schemaElement) {
      schemaElement = document.createElement('script')
      schemaElement.id = 'route-schema'
      schemaElement.type = 'application/ld+json'
      document.head.appendChild(schemaElement)
    }
    if (page === 'not-found') {
      schemaElement.remove()
      return
    }

    schemaElement.textContent = serializeJsonLd(buildSeoGraph(page, schema))
  }, [page, schema])

  return null
}
