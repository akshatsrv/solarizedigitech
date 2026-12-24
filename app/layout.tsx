import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const dmSans = localFont({
  variable: '--font-dm-sans',
  src: '../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
})

const playfair = localFont({
  variable: '--font-playfair',
  src: '../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2',
  weight: '400 900',
  adjustFontFallback: 'Times New Roman',
})

export const metadata: Metadata = {
  title: 'Solarize Digitech - Digital Transformation & Technology Solutions',
  description: 'Leading provider of AI, Cloud, IoT, and Enterprise Solutions. Transforming businesses through innovative digital technology.',
  keywords: 'AI, Machine Learning, Cloud Solutions, IoT, Digital Engineering, Enterprise Software, Digital Transformation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
