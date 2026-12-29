import { company } from './site.js'
import { services } from '../data/site.js'

const organizationId = `${company.domain}/#organization`
const websiteId = `${company.domain}/#website`
const logoUrl = `${company.domain}${company.logoPath}`

export const pageSeo = {
  home: {
    title: 'VA Innogen Solutions | IT Services & AI Solutions',
    description:
      'VA Innogen Solutions provides web development, software solutions, AI-powered applications, IT consulting, and technology internship opportunities.',
    path: '/',
    schemaType: 'WebPage',
    robots: 'index, follow',
  },
  about: {
    title: 'About',
    description:
      'Learn how VA Innogen Solutions combines clear thinking, collaborative delivery, and responsible engineering.',
    path: '/about-us',
    schemaType: 'AboutPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ],
  },
  services: {
    title: 'Technology services',
    description:
      'Explore web application development, AI solutions, business automation, digital transformation, and custom software development from VA Innogen Solutions.',
    path: '/services',
    schemaType: 'WebPage',
    schemaKind: 'services',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  ai: {
    title: 'AI solutions',
    description:
      'Explore practical AI chatbots, workflow automation, generative AI integration, and intelligent business solutions.',
    path: '/ai-solutions',
    schemaType: 'WebPage',
    schemaKind: 'ai',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'AI Solutions', path: '/ai-solutions' },
    ],
  },
  industries: {
    title: 'Industries',
    description:
      'Technology solutions shaped for healthcare, education, finance, commerce, real estate, manufacturing, logistics, startups, and enterprise teams.',
    path: '/industries',
    schemaType: 'WebPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
  },
  work: {
    title: 'Our work',
    description:
      'Illustrative project concepts for enterprise web applications, AI assistants, commerce, and business management platforms.',
    path: '/our-work',
    schemaType: 'WebPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/our-work' },
    ],
  },
  careers: {
    title: 'Careers',
    description: 'Learn about careers and future opportunities at VA Innogen Solutions.',
    path: '/careers',
    schemaType: 'WebPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Careers', path: '/careers' },
    ],
  },
  technology: {
    title: 'Technology approach',
    description:
      'A technology-agnostic approach to cloud, data, AI, software, security, and delivery.',
    path: '/technology',
    schemaType: 'WebPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Technology', path: '/technology' },
    ],
  },
  contact: {
    title: 'Contact',
    description:
      'Contact VA Innogen Solutions to discuss your technology challenge, modernization goal, or next project.',
    path: '/contact',
    schemaType: 'ContactPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  privacy: {
    title: 'Privacy',
    description: 'Privacy information for the VA Innogen Solutions website.',
    path: '/privacy',
    schemaType: 'WebPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy', path: '/privacy' },
    ],
  },
  terms: {
    title: 'Terms',
    description: 'Website terms for VA Innogen Solutions.',
    path: '/terms',
    schemaType: 'WebPage',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms', path: '/terms' },
    ],
  },
  'not-found': {
    title: 'Page not found',
    description: 'The requested page could not be found.',
    path: '/404',
    schemaType: 'WebPage',
    canonical: false,
    robots: 'noindex, nofollow',
  },
}

const organizationSchema = {
  '@type': 'Organization',
  '@id': organizationId,
  name: company.name,
  alternateName: company.shortName,
  url: company.domain,
  description: company.description,
  email: company.email,
  logo: logoUrl,
  contactPoint: {
    '@type': 'ContactPoint',
    email: company.email,
    contactType: 'customer support',
    availableLanguage: ['English'],
  },
  knowsAbout: [
    'Web Application Development',
    'AI Solutions',
    'Business Automation',
    'Digital Transformation',
    'Custom Software Development',
  ],
}

const websiteSchema = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: company.domain,
  name: company.name,
  alternateName: company.shortName,
  description: company.description,
  publisher: { '@id': organizationId },
  inLanguage: 'en',
}

const serviceOverrides = {
  'ai-data': {
    name: 'AI Solutions',
    description:
      'Explore practical AI chatbots, workflow automation, generative AI integration, and intelligent business solutions.',
    category: 'Artificial Intelligence',
    path: '/ai-solutions',
  },
  'web-applications': {
    name: 'Web Application Development',
    category: 'Web Development',
  },
  automation: {
    name: 'Business Automation',
    category: 'Business Automation',
  },
  'custom-software': {
    name: 'Custom Software Development',
    category: 'Custom Software',
  },
}

const serviceSchemas = services.map((service) => {
  const override = serviceOverrides[service.slug] || {}
  const path = override.path || '/services'
  const url = `${company.domain}${path}`
  const id = `${url}#service-${service.slug}`

  return {
    '@type': 'Service',
    '@id': id,
    name: override.name || service.title,
    description: override.description || service.summary,
    category: override.category || service.eyebrow,
    url,
    provider: { '@id': organizationId },
    mainEntityOfPage: url,
  }
})

serviceSchemas.push({
  '@type': 'Service',
  '@id': `${company.domain}/services#service-digital-transformation`,
  name: 'Digital Transformation',
  description:
    'From web applications to AI-powered business solutions, VA Innogen Solutions helps organizations transform, automate, and accelerate their digital future.',
  category: 'Digital Transformation',
  url: `${company.domain}/services`,
  provider: { '@id': organizationId },
  mainEntityOfPage: `${company.domain}/services`,
})

const aiServiceSchema = serviceSchemas.find(
  (service) => service['@id'].includes('service-ai-data'),
)

export function getPageSeo(page) {
  const config = pageSeo[page]
  if (!config) throw new Error(`Unknown SEO page: ${page}`)
  return config
}

function buildPageSchema(config) {
  const url = `${company.domain}${config.path}`
  const schema = {
    '@type': config.schemaType,
    '@id': `${url}#webpage`,
    url,
    name: config.title,
    description: config.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    inLanguage: 'en',
  }

  if (config.schemaType === 'ContactPage') {
    schema.mainEntity = { '@id': organizationId }
  }

  if (config.schemaType === 'AboutPage') {
    schema.about = { '@id': organizationId }
  }

  if (config.breadcrumbs?.length) {
    schema.breadcrumb = { '@id': `${url}#breadcrumb` }
  }

  return schema
}

function buildBreadcrumbSchema(config) {
  if (!config.breadcrumbs?.length) return null

  const url = `${company.domain}${config.path}`
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: config.breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${company.domain}${item.path}`,
    })),
  }
}

function buildServiceListSchema(config) {
  const url = `${company.domain}${config.path}`
  const itemList = {
    '@type': 'ItemList',
    '@id': `${url}#service-list`,
    name: 'VA Innogen Solutions services',
    itemListElement: serviceSchemas.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: { '@id': service['@id'] },
    })),
  }

  return itemList
}

export function buildSeoGraph(page, extraSchema) {
  const config = getPageSeo(page)
  const pageSchema = buildPageSchema(config)
  const graph = [organizationSchema, websiteSchema, pageSchema]

  const breadcrumbSchema = buildBreadcrumbSchema(config)
  if (breadcrumbSchema) graph.push(breadcrumbSchema)

  if (config.schemaKind === 'services') {
    pageSchema.mainEntity = { '@id': `${company.domain}${config.path}#service-list` }
    graph.push(buildServiceListSchema(config), ...serviceSchemas)
  }

  if (config.schemaKind === 'ai' && aiServiceSchema) {
    pageSchema.mainEntity = { '@id': aiServiceSchema['@id'] }
    graph.push(aiServiceSchema)
  }

  if (extraSchema) graph.push(extraSchema)

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
