import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export default function CloudPage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'cloud')!} />
}
