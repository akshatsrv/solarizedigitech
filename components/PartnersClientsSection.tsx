'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PARTNERS, CLIENTS } from '@/lib/site-data'

export default function PartnersClientsSection() {
  return (
    <section className="bg-sand py-20 md:py-24 border-y border-line overflow-hidden">
      <div className="container-site">
        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
        >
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
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-obsidian/15 mb-4">
          {PARTNERS.map((partner, idx) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-6 border-r border-b border-obsidian/15 bg-paper/40 hover:bg-brand-tint/40 transition-colors"
            >
              <p className="text-base font-bold text-obsidian mb-1">{partner.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {partner.category}
              </p>
            </motion.div>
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
            {CLIENTS.map((client, idx) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="px-4 py-4 border border-obsidian/10 bg-paper/60 hover:border-brand-deep/40 flex flex-col justify-center text-center transition-colors"
              >
                <span className="text-xs sm:text-sm font-semibold text-obsidian mb-1">
                  {client.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                  {client.sector}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
