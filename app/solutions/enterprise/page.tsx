import type { Metadata } from 'next'
import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Enterprise ERP, CRM & Custom Software Solutions in UAE',
  description:
    'Custom Manufacturing ERP, AI inventory platforms, CRM automation, BMS/HIS/PMS/QMS integration, and smart building workflows in the UAE.',
  alternates: { canonical: '/solutions/enterprise' },
}

export default function EnterprisePage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'enterprise')!} />
}
