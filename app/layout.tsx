import type { Metadata } from 'next'
import Script from 'next/script'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import PageTransition from '@/components/PageTransition'
import CtaBand from '@/components/CtaBand'
import Footer from '@/components/Footer'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
})

const SITE_URL = 'https://www.solarizedigitech.com'
const DEFAULT_TITLE = 'Solarize Digitech | AI, IT & AV Solutions in UAE'
const DEFAULT_DESCRIPTION =
  'Solarize Digitech delivers enterprise AI & Data Analytics, Cloud, IoT & Digital Engineering, Digital Signage, LED Video Walls, Interactive Kiosks, and AV/IT integration across Dubai, Sharjah & UAE.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Solarize Digitech',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'Solarize Digitech',
    'AI solutions UAE',
    'IT solutions UAE',
    'AV integration UAE',
    'Digital Signage Dubai',
    'Digital Signage Sharjah',
    'LED Video Walls UAE',
    'Interactive Wayfinding Kiosks UAE',
    'IoT & Digital Engineering UAE',
    'Cloud Solutions UAE',
    'Enterprise ERP CRM UAE',
    'Digital Transformation UAE',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: SITE_URL,
    siteName: 'Solarize Digitech',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/hero-signage.jpg',
        width: 1200,
        height: 630,
        alt: 'Solarize Digitech — AI, IT & AV Solutions in UAE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/hero-signage.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Solarize Digitech LLC',
      alternateName: 'Solarize Digitech',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      email: 'info@solarizedigitech.com',
      telephone: '+971564871647',
      sameAs: [
        'https://share.google/4wBGnlCZ86Gcf7lB9',
        'https://www.instagram.com/solarize.digitech/',
        'https://www.linkedin.com/company/solarizedigitech?originalSubdomain=ae',
        'https://www.facebook.com/profile.php?id=61598176943400',
        'https://www.goodfirms.co/company/solarize-digitech',
        'https://justsearch.ae/business/solarize-digitech-15dbf303',
        'https://enterpriseleague.com/company/solarize-digitech',
        'https://dubaicompanieslist.com/business/solarize-digitech-llc/',
        'https://www.trustpilot.com/review/solarizedigitech.com',
        'https://www.crunchbase.com/organization/solarize-digitech',
      ],
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'Solarize Digitech LLC',
      image: `${SITE_URL}/hero-signage.jpg`,
      url: SITE_URL,
      telephone: '+971564871647',
      email: 'sales@solarizedigitech.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sharjah Media City (Shams), Al Messaned, Al Bataeh',
        addressLocality: 'Sharjah',
        addressCountry: 'AE',
      },
      areaServed: ['United Arab Emirates', 'Dubai', 'Sharjah', 'Abu Dhabi', 'GCC'],
      knowsAbout: [
        'Artificial Intelligence & Data Analytics',
        'IoT & Digital Engineering',
        'Cloud Infrastructure & Migration',
        'Enterprise Software & ERP/CRM Integration',
        'Digital Signage & LED Video Walls',
        'Interactive Wayfinding Kiosks',
        'AV/IT System Integration',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Solarize Digitech',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TRPVXC26"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 pt-[72px]">
          <PageTransition>{children}</PageTransition>
        </main>
        <CtaBand />
        <Footer />
      </body>
    </html>
  )
}
