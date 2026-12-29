import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ — Digital Transformation, AI, LED & Kiosks UAE',
  description:
    'Frequently asked questions about Solarize DigiTech AI, IoT, Cloud, Enterprise ERP/CRM, Digital Signage, LED displays, and interactive kiosks in the UAE.',
  alternates: { canonical: '/faq' },
}

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children
}
