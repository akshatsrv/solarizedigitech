import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Solarize Digitech | AI, IT & AV Consultation UAE',
  description:
    'Contact Solarize Digitech in Sharjah & Dubai, UAE for AI, IoT, Cloud, Enterprise Software, LED Video Walls, Interactive Kiosks, and Digital Signage quotations.',
  alternates: { canonical: '/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
