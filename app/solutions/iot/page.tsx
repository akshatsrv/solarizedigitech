import SolutionPageTemplate from '@/components/SolutionPageTemplate'
import { SOLUTIONS } from '@/lib/site-data'

export default function IoTPage() {
  return <SolutionPageTemplate solution={SOLUTIONS.find((s) => s.slug === 'iot')!} />
}
