import type { Metadata } from 'next'
import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Manufacturing & Industrial IoT, ERP & KPI Displays UAE',
  description:
    'Real-time production KPI LED dashboards, industrial mini PCs, Manufacturing ERP, and predictive maintenance analytics across UAE factories and ports.',
  alternates: { canonical: '/industries/manufacturing' },
}

export default function ManufacturingPage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'manufacturing')!} />
}
