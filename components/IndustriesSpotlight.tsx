'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { INDUSTRIES } from '@/lib/site-data'

export default function IndustriesSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = INDUSTRIES[activeIndex]

  return (
    <section id="industries" className="bg-paper py-20 md:py-28">
      <div className="container-site">
        <div className="mb-10">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>03 / INDUSTRIES</span>
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-obsidian">
            Built for real environments.
          </h2>
        </div>

        {/* Selector Rows */}
        <div className="border-y border-line divide-y divide-line">
          {INDUSTRIES.map((industry, idx) => {
            const isActive = idx === activeIndex
            return (
              <div
                key={industry.slug}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group flex items-center justify-between gap-4 px-4 sm:px-5 py-4.5 transition-colors cursor-pointer ${
                  isActive ? 'bg-brand-tint/70' : 'hover:bg-brand-tint/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="text-left flex-1 py-4"
                >
                  <span
                    className={`text-base sm:text-lg font-semibold tracking-tight transition-colors ${
                      isActive ? 'text-brand-deep' : 'text-obsidian'
                    }`}
                  >
                    {industry.name}
                  </span>
                </button>
                <Link
                  href={industry.href}
                  aria-label={`Explore ${industry.name}`}
                  className={`p-1 transition-transform group-hover:translate-x-0.5 ${
                    isActive ? 'text-brand-deep' : 'text-obsidian/70'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )
          })}
        </div>

        {/* Dynamic Full-Width Visual Feature Panel */}
        <div className="relative w-full min-h-[360px] md:min-h-[420px] bg-obsidian overflow-hidden flex items-end">
          <Image
            key={active.image}
            src={active.image}
            alt={active.name}
            fill
            className="object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/30" />

          <div className="relative z-10 w-full p-8 md:p-12 lg:p-14 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-[1.1] text-white mb-4">
                  {active.bannerTitle}
                </h3>
                <p className="text-sm sm:text-base text-paper/80 leading-relaxed mb-6">
                  {active.bannerDescription}
                </p>
                <Link
                  href={active.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <span>{active.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
