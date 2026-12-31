import type { MetadataRoute } from 'next'
import { isNewsletterEnabled, siteConfig } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteConfig.url}/ai-education`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${siteConfig.url}/automations`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${siteConfig.url}/business-audit`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteConfig.url}/marketing-research`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${siteConfig.url}/book`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteConfig.url}/pricing`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteConfig.url}/website-tune-up`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteConfig.url}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${siteConfig.url}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ]

  if (isNewsletterEnabled()) {
    pages.splice(8, 0, {
      url: `${siteConfig.url}/newsletter`,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }

  return pages
}
