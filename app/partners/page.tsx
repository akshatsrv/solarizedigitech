import type { Metadata } from 'next'
import Link from 'next/link'
import { PARTNERS, CLIENTS } from '@/lib/site-data'
import PartnerFormSection from '@/components/PartnerFormSection'

export const metadata: Metadata = {
  title: 'Technology Partners & UAE Clients',
  description:
    'Strategic technology alliances and UAE enterprise clients served by Solarize DigiTech across AI, cloud, digital signage, LED displays, and IoT.',
  alternates: { canonical: '/partners' },
}

export default function PartnersPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Partners</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>STRATEGIC ALLIANCES &amp; CLIENTS</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Built with trusted global technology partners.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            We combine PADS4 enterprise signage, ECS LIVA edge computing, MileStrong LEDs, RC Stars and Netoptouch kiosks with commercial displays and AI platforms across the UAE.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-dark mb-8">
            <span className="kicker-dot" />
            <span>TECHNOLOGY PARTNERS</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line mb-6">
            {PARTNERS.map((partner, idx) => (
              <div
                key={partner.name}
                className="p-7 border-r border-b border-line bg-white/40 hover:bg-brand-tint/35 transition-colors flex flex-col justify-between min-h-[210px]"
              >
                <span className="font-mono text-[11px] text-brand-deep mb-4 block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-obsidian mb-1.5">{partner.name}</h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-deep mb-3">
                    {partner.category}
                  </p>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <PartnerFormSection />

          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>UAE CUSTOMER BASE</span>
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-obsidian mb-8">
            Organizations we have delivered for.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="px-5 py-5 border border-line bg-sand/50 flex flex-col justify-between"
              >
                <span className="text-sm font-bold text-obsidian mb-1">{client.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
