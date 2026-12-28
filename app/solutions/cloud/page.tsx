import type { Metadata } from 'next'
import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Cloud Solutions & Migration Services in UAE',
  description:
    'Scalable cloud architecture, serverless APIs, hybrid cloud migrations, and LAN/WAN enterprise infrastructure across Dubai, Sharjah & UAE.',
  alternates: { canonical: '/solutions/cloud' },
}

export default function CloudPage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'cloud')!} />
}
