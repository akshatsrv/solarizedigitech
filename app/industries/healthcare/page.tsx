import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export default function HealthcarePage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'healthcare')!} />
}
