import type { Metadata } from 'next'
import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Corporate Smart Workplace, AV/IT & AI Automation UAE',
  description:
    'Smart building elevator signage, meeting room booking panels, wireless presentation, corporate KPI dashboards, and AI CRM workflows in the UAE.',
  alternates: { canonical: '/industries/corporate' },
}

export default function CorporatePage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'corporate')!} />
}
