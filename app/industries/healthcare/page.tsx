import type { Metadata } from 'next'
import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Healthcare Digital Signage, Wayfinding & AI Solutions UAE',
  description:
    'Hospital & clinic digital signage, QMS/HIS-integrated wayfinding kiosks, digital donor walls, and predictive healthcare AI chatbots in the UAE.',
  alternates: { canonical: '/industries/healthcare' },
}

export default function HealthcarePage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'healthcare')!} />
}
