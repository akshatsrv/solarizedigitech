import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PARTNERS, CLIENTS } from '@/lib/site-data'

export default function PartnersClientsSection() {
  return (
    <section className="bg-sand py-20 md:py-24 border-y border-line">
      <div className="container-site">
        {/* Partners */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="kicker-dark mb-4">
              <span className="kicker-dot" />
              <span>TECHNOLOGY PARTNERS</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-obsidian">
              Strategic alliances we build with.
            </h2>
          </div>
          <Link href="/partners" className="btn-ghost-light self-start sm:self-auto">
            <span>All partners &amp; clients</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-obsidian/15 mb-4">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="p-6 border-r border-b border-obsidian/15 bg-paper/40 hover:bg-brand-tint/40 transition-colors"
            >
              <p className="text-base font-bold text-obsidian mb-1">{partner.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {partner.category}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-14">
          <Link
            href="/partners#partner-form"
            className="text-sm font-medium text-brand-deep underline underline-offset-4 hover:text-obsidian transition-colors"
          >
            Want to be a partner?
          </Link>
        </div>

        {/* Clients */}
        <div className="pt-10 border-t border-obsidian/15">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-6">
            UAE &amp; GLOBAL CUSTOMER BASE
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="px-4 py-4 border border-obsidian/10 bg-paper/60 flex flex-col justify-center text-center"
              >
                <span className="text-xs sm:text-sm font-semibold text-obsidian mb-1">
                  {client.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
