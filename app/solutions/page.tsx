import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SOLUTIONS, EXTRA_SOLUTIONS, DELIVERY_TIERS } from '@/lib/site-data'
import SystemMapSection from '@/components/SystemMapSection'

export const metadata: Metadata = {
  title: 'AI, IoT, Cloud, Enterprise & Digital Signage Solutions UAE',
  description:
    'End-to-end AI & Data Analytics, IoT & Digital Engineering, Cloud, Enterprise ERP/CRM, Digital Signage, Hybrid Workplace, and Unified Communications in the UAE.',
  alternates: { canonical: '/solutions' },
}

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Solutions</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>SOLUTIONS</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            One connected stack. Every space covered.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            From IoT sensors, cloud and AI to LED walls, smart offices, IPTV and ongoing maintenance—engineered by one coordinated team.
          </p>
        </div>
      </section>

      <SystemMapSection />

      {/* Core 5 Capabilities */}
      <section className="bg-sand py-16 md:py-24 border-t border-line">
        <div className="container-site">
          <p className="kicker-dark mb-6">
            <span className="kicker-dot" />
            <span>CORE CAPABILITIES</span>
          </p>
          <div className="border-y border-obsidian/15 divide-y divide-obsidian/15">
            {SOLUTIONS.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group grid grid-cols-1 md:grid-cols-[110px_280px_1fr_auto] items-baseline gap-4 py-8 hover:bg-brand-tint/40 px-4 -mx-4 transition-colors"
              >
                <span className="font-mono text-xs text-brand-deep font-medium">
                  {item.index} / {item.stage}
                </span>
                <h2 className="text-xl font-bold text-obsidian group-hover:text-brand-deep transition-colors">
                  {item.name}
                </h2>
                <p className="text-sm text-muted leading-relaxed">{item.shortDescription}</p>
                <ArrowRight className="w-4 h-4 text-obsidian group-hover:text-brand-deep group-hover:translate-x-1 transition-all justify-self-end" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded AV/IT Integration Solutions */}
      <section className="bg-paper py-16 md:py-24 border-t border-line">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>SPECIALIZED INTEGRATION</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-obsidian mb-10">
            Workplace, media &amp; ongoing services.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXTRA_SOLUTIONS.map((item) => (
              <div
                key={item.index}
                className="p-8 border border-line bg-white/40 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-brand-deep font-medium block mb-3">
                    {item.index}
                  </span>
                  <h3 className="text-2xl font-bold text-obsidian mb-3">{item.name}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-5">{item.tagline}</p>
                  <ul className="space-y-2 mb-6 text-sm text-obsidian">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 bg-brand flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline self-start"
                >
                  <span>Consult us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Delivery & Maintenance Tiers */}
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-light mb-4">
            <span className="kicker-dot" />
            <span>END-TO-END DELIVERY</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10">
            Consultation through maintenance.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
            {DELIVERY_TIERS.map((tier) => (
              <div key={tier.index} className="p-7 border-r border-b border-white/15">
                <span className="font-mono text-xs text-brand block mb-4">{tier.index}</span>
                <h3 className="text-xl font-bold text-white mb-2">{tier.title}</h3>
                <p className="text-sm text-muted-dark leading-relaxed">{tier.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
