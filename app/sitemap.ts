import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const BASE_URL = 'https://www.solarizedigitech.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/solutions', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/solutions/iot', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/solutions/cloud', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/solutions/ai-analytics', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/solutions/enterprise', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/solutions/digital-signage', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/industries', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/industries/manufacturing', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/industries/healthcare', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/industries/retail', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/industries/hospitality', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/industries/corporate', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/products', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/work', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/partners', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/careers', priority: 0.75, changeFrequency: 'weekly' },
    { path: '/insights', priority: 0.75, changeFrequency: 'weekly' },
    { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'monthly' },
  ]

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
