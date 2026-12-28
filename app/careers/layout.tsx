import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers — Join Our Team',
  description:
    'Explore career opportunities at Solarize Digitech in the UAE. Apply for our Sales Representative opening and grow in AI, IT & AV digital transformation.',
  alternates: { canonical: '/careers' },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children
}
