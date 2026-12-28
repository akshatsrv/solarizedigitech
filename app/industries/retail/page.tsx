import type { Metadata } from 'next'
import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Retail Digital Signage, Electronic Shelf Labels & Kiosks UAE',
  description:
    'POS-synced Electronic Shelf Labels (ESL), transparent LED storefronts, self-ordering kiosks, and AI retail audience analytics in the UAE.',
  alternates: { canonical: '/industries/retail' },
}

export default function RetailPage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'retail')!} />
}
