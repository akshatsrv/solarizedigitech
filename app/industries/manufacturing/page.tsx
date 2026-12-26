import IndustryPageTemplate from '@/components/IndustryPageTemplate'
import { INDUSTRIES } from '@/lib/site-data'

export default function ManufacturingPage() {
  return <IndustryPageTemplate industry={INDUSTRIES.find((i) => i.slug === 'manufacturing')!} />
}
