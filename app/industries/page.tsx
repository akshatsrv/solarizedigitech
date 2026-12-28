import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { INDUSTRIES, EXTRA_VERTICALS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Industries — Healthcare, Hospitality, Retail, Corporate & Manufacturing UAE',
  description:
    'Tailored AI, IoT, Digital Signage, Interactive Kiosks, and AV/IT solutions for Manufacturing, Healthcare, Retail, Hospitality, Corporate, Airports, F&B & Real Estate in the UAE.',
  alternates: { canonical: '/industries' },
}

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Industries</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>INDUSTRIES &amp; VERTICALS</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Built for real environments.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            We tailor connected platforms, PADS4 digital signage, AI avatars, monitoring and display systems to the workflows of each sector.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site space-y-12">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.slug}
              href={industry.href}
              className="group grid grid-cols-1 lg:grid-cols-[440px_1fr] border border-line bg-white/40 hover:bg-brand-tint/30 transition-colors overflow-hidden"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[260px] bg-obsidian overflow-hidden">
                <Image
                  src={industry.image}
                  alt={industry.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-deep font-medium mb-3">
                  {industry.index} / {industry.name}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-obsidian group-hover:text-brand-deep transition-colors mb-3">
                  {industry.bannerTitle}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed mb-6 max-w-xl">
                  {industry.bannerDescription}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep">
                  <span>{industry.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Additional Specialized Verticals */}
      <section className="bg-sand py-16 md:py-24 border-t border-line">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>SPECIALIZED VERTICALS</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-obsidian mb-10">
            Airports, F&amp;B, Real Estate, Auto, Education &amp; Fitness.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXTRA_VERTICALS.map((v) => (
              <div
                key={v.index}
                className="p-7 border border-obsidian/15 bg-paper/70 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-brand-deep font-medium block mb-3">
                    {v.index}
                  </span>
                  <h3 className="text-xl font-bold text-obsidian mb-3">{v.name}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-6">{v.summary}</p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline self-start"
                >
                  <span>Discuss this vertical</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
