import type { Metadata } from 'next'
import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Hospitality Digital Signage, IPTV & AI Concierge UAE',
  description:
    'Hotel lobby LED walls, BMS elevator signage, digital menu boards, FIDS flight displays, IPTV, and 24/7 AI Digital Human concierge in the UAE.',
  alternates: { canonical: '/industries/hospitality' },
}

export default function HospitalityPage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'hospitality')!} />
}
