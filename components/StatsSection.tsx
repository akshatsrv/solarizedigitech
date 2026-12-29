'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

interface StatItem {
  index: string
  target: number
  suffix: string
  label: string
  sublabel: string
}

const STATS: StatItem[] = [
  {
    index: '01',
    target: 7,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Delivering connected enterprise technology',
  },
  {
    index: '02',
    target: 100,
    suffix: '+',
    label: 'Projects Delivered',
    sublabel: 'Across IoT, cloud, AI and display deployments',
  },
  {
    index: '03',
    target: 50,
    suffix: '+',
    label: 'Enterprise Clients',
    sublabel: 'Manufacturing, healthcare, retail, hospitality & corporate',
  },
  {
    index: '04',
    target: 97,
    suffix: '%',
    label: 'Success Rate',
    sublabel: 'Installation, content and SLA-backed coverage',
  },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, target])

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="bg-obsidian text-paper border-y border-white/10">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-6 sm:p-8 border-r border-b border-white/15 flex flex-col justify-between hover:bg-white/[0.03] transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand font-medium mb-6 block">
                {stat.index}
              </span>
              <div>
                <div className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-white mb-2">
                  <AnimatedNumber target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="text-sm sm:text-base font-semibold text-paper mb-1">
                  {stat.label}
                </div>
                <div className="text-xs sm:text-sm text-muted-dark leading-relaxed">
                  {stat.sublabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
