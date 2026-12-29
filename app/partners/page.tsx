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
            We combine enterprise signage CMS, edge computing, LED displays, interactive kiosks, AI vision and cloud infrastructure across the UAE.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-dark mb-8">
            <span className="kicker-dot" />
            <span>TECHNOLOGY PARTNERS</span>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-line mb-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="p-6 border-r border-b border-line bg-white/40 hover:bg-brand-tint/35 transition-colors flex flex-col items-center justify-center text-center"
              >
                <div className="w-full aspect-[2/1] flex items-center justify-center mb-3">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="text-sm font-semibold text-obsidian">{partner.name}</h2>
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
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="p-5 border border-line bg-sand/50 flex flex-col items-center justify-center text-center"
              >
                <div className="w-full aspect-[2/1] flex items-center justify-center mb-3">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-obsidian">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
