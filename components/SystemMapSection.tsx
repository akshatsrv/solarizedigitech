'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Radio,
  Cloud,
  TrendingUp,
  LayoutGrid,
  Monitor,
} from 'lucide-react'
import { SOLUTIONS, type SolutionKey } from '@/lib/site-data'

const iconMap: Record<SolutionKey, typeof Radio> = {
  iot: Radio,
  cloud: Cloud,
  'ai-analytics': TrendingUp,
  enterprise: LayoutGrid,
  'digital-signage': Monitor,
}

const stageLabels: Record<SolutionKey, string> = {
  iot: 'Capture',
  cloud: 'Connect',
  'ai-analytics': 'Understand',
  enterprise: 'Act',
  'digital-signage': 'Display',
}

const AUTO_INTERVAL_MS = 3500

export default function SystemMapSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SOLUTIONS[activeIndex]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SOLUTIONS.length)
    }, AUTO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [activeIndex])

  const progressPercent = (activeIndex / (SOLUTIONS.length - 1)) * 100

  return (
    <section id="solutions" className="bg-paper py-20 md:py-28">
      <div className="container-site">
        <div className="max-w-2xl mb-14">
          <p className="kicker-dark mb-5">
            <span className="kicker-dot" />
            <span>01 / CONNECTED SOLUTIONS</span>
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-obsidian mb-6">
            Five capabilities.
            <br />
            One connected system.
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed">
            A device captures what&apos;s happening. Cloud infrastructure moves the data. Analytics makes sense of it. Software and displays put the information where people can act on it.
          </p>
        </div>

        {/* Synchronized Capability List */}
        <div className="border-y border-line divide-y divide-line">
          {SOLUTIONS.map((item, idx) => {
            const Icon = iconMap[item.slug]
            const isActive = idx === activeIndex
            return (
              <div
                key={item.slug}
                className={`group flex items-center justify-between gap-4 px-4 sm:px-5 py-5 transition-colors duration-500 ${
                  isActive ? 'bg-brand-tint/70' : 'hover:bg-brand-tint/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="flex items-center gap-4 sm:gap-6 text-left flex-1 min-w-0"
                >
                  <span className="font-mono text-xs text-brand-deep font-medium w-6 flex-shrink-0">
                    {item.index}
                  </span>
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 transition-colors duration-500 ${
                      isActive ? 'text-brand-deep' : 'text-obsidian'
                    }`}
                    strokeWidth={1.75}
                  />
                  <span
                    className={`text-base sm:text-lg font-semibold tracking-tight transition-colors duration-500 ${
                      isActive ? 'text-brand-deep' : 'text-obsidian'
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
                <Link
                  href={item.href}
                  aria-label={`Explore ${item.name}`}
                  className={`p-1 transition-all duration-300 group-hover:translate-x-1 ${
                    isActive ? 'text-brand-deep' : 'text-obsidian/70'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )
          })}
        </div>

        {/* Dark Auto-Cycling System Map */}
        <div className="mt-0 system-grid-bg text-paper border border-line-dark overflow-hidden">
          {/* Map Top Bar */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-white/10">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-dark">
              SYSTEM MAP
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={active.slug}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                <span>
                  {active.index} / {active.stage}
                </span>
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Nodes Row */}
          <div className="px-6 sm:px-10 md:px-16 py-12 md:py-14">
            <div className="relative flex items-start justify-between gap-2">
              {/* Base Hairline */}
              <div
                className="hidden sm:block absolute top-7 left-7 right-7 h-px bg-white/15"
                aria-hidden="true"
              />
              {/* Animated Progress Line */}
              <div
                className="hidden sm:block absolute top-7 left-7 right-7 h-px overflow-hidden"
                aria-hidden="true"
              >
                <motion.div
                  className="h-full bg-brand/80 origin-left"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              {SOLUTIONS.map((item, idx) => {
                const Icon = iconMap[item.slug]
                const isActive = idx === activeIndex
                const isCompleted = idx < activeIndex
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="relative z-10 flex flex-col items-center gap-3 group focus:outline-none flex-1"
                  >
                    <motion.div
                      animate={{
                        scale: isActive ? 1.06 : 1,
                      }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center border transition-all duration-500 ${
                        isActive
                          ? 'bg-brand border-brand text-obsidian shadow-[0_0_28px_rgba(255,129,45,0.42)]'
                          : isCompleted
                          ? 'bg-charcoal border-brand/50 text-brand'
                          : 'bg-charcoal border-white/20 text-paper'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </motion.div>
                    <span
                      className={`font-mono text-[10px] sm:text-[11px] tracking-wider transition-colors duration-500 ${
                        isActive
                          ? 'text-brand font-medium'
                          : isCompleted
                          ? 'text-paper/80'
                          : 'text-muted-dark'
                      }`}
                    >
                      {stageLabels[item.slug]}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Active Capability Detail */}
            <div className="mt-10 pt-8 border-t border-white/10 min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5">
                    {active.name}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-dark leading-relaxed max-w-2xl mb-5">
                    {active.shortDescription}
                  </p>
                  <Link
                    href={active.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>Explore this solution</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtle Auto-Progress Bar Along Bottom */}
          <div className="h-[2px] w-full bg-white/5 overflow-hidden">
            <motion.div
              key={activeIndex}
              className="h-full bg-brand origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: 'linear' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
