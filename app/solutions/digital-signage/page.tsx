import type { Metadata } from 'next'
import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Digital Signage, LED Video Walls & Interactive Kiosks UAE',
  description:
    'Enterprise CMS software, indoor & outdoor IP65 LED video walls, 55" interactive wayfinding kiosks, Electronic Shelf Labels (ESL), and Managed Content Services in the UAE.',
  alternates: { canonical: '/solutions/digital-signage' },
}

export default function DigitalSignagePage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'digital-signage')!} />
}
