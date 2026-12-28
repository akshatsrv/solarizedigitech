import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PRODUCTS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Digital Kiosks, LED Video Walls, ESL & IoT Hardware UAE',
  description:
    'Interactive wayfinding kiosks, hospitality check-in kiosks, AI avatar kiosks, Electronic Shelf Labels (ESL), indoor/outdoor LED walls, and industrial IoT gateways in the UAE.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Products</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>HARDWARE &amp; SPECIALTY PRODUCTS</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Displays, kiosks and connected hardware.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            Every product is supplied with scoping, installation, content integration and ongoing technical support across the UAE.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <article
                key={product.index}
                className="group border border-line bg-white/40 flex flex-col overflow-hidden hover:border-brand-deep transition-colors"
              >
                <div className="relative aspect-[16/10] w-full bg-obsidian overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-deep font-medium mb-2.5">
                    {product.index} / {product.category}
                  </p>
                  <h2 className="text-xl font-bold text-obsidian mb-3">{product.name}</h2>
                  <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline"
                  >
                    <span>Request a quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
