'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'

const SLIDES = [
  {
    kicker: 'DIGITAL TRANSFORMATION · UAE',
    line1: 'Complex technology.',
    line2: 'Connected by design.',
    subtitle:
      "Solarize DigiTech helps organizations connect their equipment, cloud platforms, business software and displays so teams can see what's happening and act on it.",
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore solutions', href: '/solutions' },
    image: '/hero-tech.jpg',
    imageAlt: 'Modern enterprise technology hub with dark server racks',
  },
  {
    kicker: 'DIGITAL SIGNAGE & LED DISPLAYS',
    line1: 'Screens that work',
    line2: 'as hard as your team.',
    subtitle:
      'Indoor and outdoor LED walls, interactive kiosks and centralized CMS platforms delivered with creative content and ongoing maintenance from one team.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore signage', href: '/solutions/digital-signage' },
    image: '/hero-signage.jpg',
    imageAlt: 'LED video walls and interactive digital signage kiosks displaying Solarize DigiTech',
  },
  {
    kicker: 'IOT & DIGITAL ENGINEERING',
    line1: 'See what your equipment',
    line2: 'is telling you.',
    subtitle:
      'Connect equipment, sensors and devices so operations teams can monitor live performance and act before downtime happens.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore IoT', href: '/solutions/iot' },
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
    imageAlt: 'Connected IoT hardware and industrial sensors',
  },
  {
    kicker: 'CLOUD SOLUTIONS',
    line1: 'Build a cloud foundation',
    line2: 'that fits your operations.',
    subtitle:
      'Plan migrations and build hybrid or multi-cloud infrastructure that connects your applications, data and teams reliably.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore cloud', href: '/solutions/cloud' },
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1600&q=80',
    imageAlt: 'Modern cloud infrastructure and network connectivity',
  },
  {
    kicker: 'AI & DATA ANALYTICS',
    line1: 'Turn operational data',
    line2: 'into clear decisions.',
    subtitle:
      'Use analytics, machine learning and business intelligence to understand what is changing and where teams should act next.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore AI & data', href: '/solutions/ai-analytics' },
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80',
    imageAlt: 'Business intelligence and predictive analytics dashboards',
  },
  {
    kicker: 'ENTERPRISE SOLUTIONS',
    line1: 'Connect the workflows',
    line2: 'your business runs on.',
    subtitle:
      'Bring processes and data together with ERP, CRM, integrations and custom software built for multi-team operations.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore enterprise', href: '/solutions/enterprise' },
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80',
    imageAlt: 'Enterprise software and connected infrastructure',
  },
  {
    kicker: 'INDUSTRY · MANUFACTURING',
    line1: 'See what is happening',
    line2: 'on the production floor.',
    subtitle:
      'Connect equipment data, production monitoring and predictive analytics so maintenance teams spot issues early.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore manufacturing', href: '/industries/manufacturing' },
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1600&q=80',
    imageAlt: 'Connected manufacturing production environment',
  },
  {
    kicker: 'INDUSTRY · HEALTHCARE',
    line1: 'Clearer workflows for',
    line2: 'clinical & care teams.',
    subtitle:
      'Connect patient workflows, records, analytics and clear visual communication across hospitals and healthcare environments.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore healthcare', href: '/industries/healthcare' },
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&q=80',
    imageAlt: 'Modern connected healthcare technology environment',
  },
  {
    kicker: 'INDUSTRY · RETAIL',
    line1: 'Align store spaces,',
    line2: 'inventory & customer data.',
    subtitle:
      'Unite point-of-sale, omnichannel systems, interactive kiosks and in-store digital signage across every retail location.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore retail', href: '/industries/retail' },
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80',
    imageAlt: 'Modern retail environment with connected systems',
  },
  {
    kicker: 'INDUSTRY · HOSPITALITY',
    line1: 'Elevate the guest journey',
    line2: 'and operations behind it.',
    subtitle:
      'Connect property workflows, IPTV, lobby displays and smart room technology for hotels, resorts and venues.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore hospitality', href: '/industries/hospitality' },
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80',
    imageAlt: 'Hospitality resort and connected guest spaces',
  },
  {
    kicker: 'INDUSTRY · CORPORATE',
    line1: 'Smart offices built',
    line2: 'for effortless meetings.',
    subtitle:
      'Room booking panels, wireless presentation, workplace automation and unified reporting across distributed offices.',
    ctaPrimary: { label: 'Discuss a project', href: '/contact' },
    ctaSecondary: { label: 'Explore corporate', href: '/industries/corporate' },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80',
    imageAlt: 'Modern corporate headquarters and hybrid workplace',
  },
]

const INTERVAL_MS = 5500

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const slide = SLIDES[index]

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length)
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [index])

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setIndex((i) => (i + 1) % SLIDES.length)

  return (
    <section className="relative bg-obsidian text-paper flex flex-col justify-between h-[calc(100vh-72px)] min-h-[580px] max-h-[820px] overflow-hidden">
      {/* Stacked Preloaded Dark-Tinted Background Layers (Instant Even Crossfade) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {SLIDES.map((s, i) => {
          const isActive = i === index
          return (
            <div
              key={s.kicker}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={s.image}
                alt={s.imageAlt}
                fill
                priority
                loading="eager"
                sizes="100vw"
                className="object-cover object-center opacity-45"
              />
            </div>
          )
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian/92" />
      </div>

      {/* Foreground Content (Locked Height & Centered) */}
      <div className="container-site flex-1 flex flex-col items-center justify-center text-center py-8 relative z-10 min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center w-full"
          >
            <p className="kicker-light mb-5 sm:mb-6">
              <span className="kicker-dot" />
              <span>{slide.kicker}</span>
            </p>

            <h1 className="text-3xl sm:text-5xl md:text-[56px] lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.05] max-w-5xl mb-5 sm:mb-6">
              <span className="block text-white">{slide.line1}</span>
              <span className="block text-brand">{slide.line2}</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-paper/80 leading-relaxed max-w-2xl mb-8 min-h-[56px] flex items-center justify-center">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href={slide.ctaPrimary.href} className="group btn-orange">
                <span>{slide.ctaPrimary.label}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href={slide.ctaSecondary.href} className="group btn-ghost-dark">
                <span>{slide.ctaSecondary.label}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fixed-Position Slide Controls (Never Jump Between Slides) */}
      <div className="relative z-10 pb-6 flex items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="w-8 h-8 flex items-center justify-center border border-white/20 text-paper/80 hover:border-brand hover:text-brand transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.kicker}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}: ${s.kicker}`}
              className={`h-1 transition-all duration-300 ${
                i === index ? 'w-7 bg-brand' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="w-8 h-8 flex items-center justify-center border border-white/20 text-paper/80 hover:border-brand hover:text-brand transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Hero Bottom Status Strip */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container-site py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-dark flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand" />
              <span>
                {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
            </span>
            <span className="text-muted-dark">
              Solutions &amp; Industries · UAE
            </span>
          </div>
          <a
            href="#solutions"
            className="inline-flex items-center gap-1.5 font-medium text-paper hover:text-brand transition-colors"
          >
            <span>See how it connects</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
