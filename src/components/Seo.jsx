import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const siteUrl = 'https://legalmastery.co.za'
const socialImage = `${siteUrl}/brand-logo.png`

const pageMetadata = {
  '/': {
    title: 'LLB Law Tutoring | Azile Mhlophe',
    description: 'Get structured LLB law tutoring, exam preparation and postgraduate academic support from Azile Mhlophe’s School of Legal Mastery. Enquire about your modules.',
  },
  '/about': {
    title: 'About Azile Mhlophe | School of Legal Mastery',
    description: 'Meet Azile Mhlophe and learn how the School of Legal Mastery simplifies complex legal concepts for undergraduate and postgraduate law students.',
  },
  '/services': {
    title: 'LLB Tutoring & Academic Support | School of Legal Mastery',
    description: 'Explore LLB tutorials, exam preparation, assignment guidance and postgraduate legal research support tailored to your modules and study goals.',
  },
  '/modules': {
    title: 'LLB Law Modules | School of Legal Mastery',
    description: 'Ask about tutoring in constitutional, administrative, contract, property, labour and other law modules. Availability varies by programme and study level.',
  },
  '/pricing': {
    title: 'Law Tutoring Fees | School of Legal Mastery',
    description: 'Tutoring from R150/hour; assignment guidance R300–R400 each; monthly tutoring from R550; postgraduate research guidance from R1,200.',
  },
  '/register': {
    title: 'Enquire About Law Tutoring | School of Legal Mastery',
    description: 'Enquire about LLB law tutoring, exam preparation, assignment guidance or postgraduate research support with Azile Mhlophe’s School of Legal Mastery.',
  },
  '/contact': {
    title: 'Contact Azile Mhlophe | School of Legal Mastery',
    description: 'Contact Azile Mhlophe’s School of Legal Mastery by email or WhatsApp to ask about law tutoring, modules and academic support services.',
  },
}

const notFoundMetadata = {
  title: 'Page Not Found | School of Legal Mastery',
  description: 'The page you requested could not be found.',
  noIndex: true,
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.setAttribute('content', content)
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.append(element)
  }
  element.setAttribute('href', href)
}

export default function Seo() {
  const { pathname } = useLocation()
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  const metadata = pageMetadata[normalizedPath] || notFoundMetadata
  const canonicalUrl = `${siteUrl}${normalizedPath}`

  useEffect(() => {
    document.title = metadata.title
    setMeta('name', 'description', metadata.description)
    setMeta('name', 'robots', metadata.noIndex ? 'noindex,follow' : 'index,follow')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', "Azile Mhlophe's School of Legal Mastery")
    setMeta('property', 'og:title', metadata.title)
    setMeta('property', 'og:description', metadata.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', socialImage)
    setMeta('property', 'og:image:alt', "Azile Mhlophe's School of Legal Mastery logo")
    setMeta('property', 'og:locale', 'en_ZA')
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', metadata.title)
    setMeta('name', 'twitter:description', metadata.description)
    setMeta('name', 'twitter:image', socialImage)
    setCanonical(canonicalUrl)
  }, [canonicalUrl, metadata])

  return null
}
