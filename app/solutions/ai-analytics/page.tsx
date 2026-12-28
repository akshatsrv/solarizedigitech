import type { Metadata } from 'next'
import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'AI & Data Analytics Solutions in UAE',
  description:
    'Generative AI, predictive ML forecasting, enterprise chatbots, multilingual AI Digital Human avatars, and audience analytics in the UAE.',
  alternates: { canonical: '/solutions/ai-analytics' },
}

export default function AIAnalyticsPage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'ai-analytics')!} />
}
