'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/site-data'

export default function CtaBand() {
  return (
    <section className="bg-brand-cta text-obsidian overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="container-site py-12 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-8"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian/80 font-medium mb-3">
            START A CONVERSATION
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight">
            What needs to connect?
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/contact" className="group btn-dark">
            <span>Discuss a project</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-obsidian hover:opacity-75 transition-all duration-200"
          >
            <span>Email us</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
