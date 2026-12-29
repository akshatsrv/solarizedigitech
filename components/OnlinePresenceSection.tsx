'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ONLINE_PRESENCE } from '@/lib/site-data'

export default function OnlinePresenceSection() {
  return (
    <section className="bg-sand py-14 md:py-16 border-t border-line overflow-hidden">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p className="kicker-dark mb-3">
              <span className="kicker-dot" />
              <span>OUR ONLINE PRESENCE</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-obsidian">
              Find us across the web.
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Verified company profiles and business listings across global B2B platforms and UAE directories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-obsidian/15">
          {ONLINE_PRESENCE.map((profile, idx) => (
            <motion.a
              key={profile.name}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group p-6 border-r border-b border-obsidian/15 bg-paper/60 hover:bg-brand-tint/50 hover:-translate-y-0.5 transition-all flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-base font-bold text-obsidian group-hover:text-brand-deep transition-colors">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mt-1">
                  {profile.category}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-obsidian/60 group-hover:text-brand-deep group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
