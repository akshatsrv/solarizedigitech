import type { Metadata } from 'next'
import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'IoT & Digital Engineering Solutions in UAE',
  description:
    'Connect industrial equipment, cranes, environmental sensors, and rugged edge mini PCs for real-time operational monitoring across the UAE.',
  alternates: { canonical: '/solutions/iot' },
}

export default function IoTPage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'iot')!} />
}
