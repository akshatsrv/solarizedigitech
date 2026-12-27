'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Radio,
  Cloud,
  TrendingUp,
  LayoutGrid,
  Monitor,
} from 'lucide-react'
import { SOLUTIONS, INDUSTRIES } from '@/lib/site-data'

const solutionIcons = {
  iot: Radio,
  cloud: Cloud,
  'ai-analytics': TrendingUp,
  enterprise: LayoutGrid,
  'digital-signage': Monitor,
}

const dropdownMotion = {
  initial: { opacity: 0, y: -6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
}

export default function Navigation() {
  const [openMenu, setOpenMenu] = useState<'solutions' | 'industries' | 'about' | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpenMenu(null)
  }, [pathname])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const isActive = (prefix: string) =>
    pathname === prefix || pathname.startsWith(`${prefix}/`)

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-paper/40 backdrop-blur-md border-b border-transparent'
          : 'bg-paper/95 backdrop-blur-md border-b border-line'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 h-[72px] flex items-center justify-between gap-3 md:gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center flex-shrink-0 transition-opacity duration-200 hover:opacity-80"
          onClick={() => setOpenMenu(null)}
        >
          <img
            src="/logo.png"
            alt="Solarize Digitech"
            className="h-11 md:h-12 lg:h-14 w-auto object-contain"
          />
        </Link>

        {/* Always-Visible Navigation Buttons with Smooth Hover Dropdowns */}
        <nav className="flex items-center gap-3 sm:gap-5 lg:gap-7 text-[12px] sm:text-[13px] lg:text-sm font-medium text-obsidian whitespace-nowrap">
          {/* Solutions Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('solutions')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              className={`flex items-center gap-1 py-6 transition-colors duration-200 hover:text-brand-deep ${
                openMenu === 'solutions' || isActive('/solutions') ? 'text-brand-deep' : ''
              }`}
              aria-expanded={openMenu === 'solutions'}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'solutions' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'solutions' && (
                <motion.div
                  {...dropdownMotion}
                  className="absolute left-0 top-full w-[280px] bg-paper border border-line border-t-2 border-t-brand shadow-xl"
                >
                  <Link
                    href="/solutions"
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-center justify-between px-5 py-3.5 text-sm font-medium text-brand-deep border-b border-line hover:bg-brand-tint/60 transition-colors duration-200"
                  >
                    <span>All solutions</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <div className="py-1.5">
                    {SOLUTIONS.map((item) => {
                      const Icon = solutionIcons[item.slug]
                      return (
                        <Link
                          key={item.slug}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className={`group flex items-center gap-3 px-5 py-3 text-sm transition-all duration-150 hover:bg-brand-tint/60 hover:text-brand-deep hover:pl-6 ${
                            pathname === item.href
                              ? 'text-brand-deep font-semibold bg-brand-tint/40'
                              : 'text-obsidian'
                          }`}
                        >
                          <Icon
                            className="w-4 h-4 text-brand-deep flex-shrink-0 transition-transform duration-150 group-hover:scale-110"
                            strokeWidth={1.75}
                          />
                          <span>{item.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('industries')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'industries' ? null : 'industries')}
              className={`flex items-center gap-1 py-6 transition-colors duration-200 hover:text-brand-deep ${
                openMenu === 'industries' || isActive('/industries') ? 'text-brand-deep' : ''
              }`}
              aria-expanded={openMenu === 'industries'}
            >
              <span>Industries</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'industries' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'industries' && (
                <motion.div
                  {...dropdownMotion}
                  className="absolute left-0 top-full w-[240px] bg-paper border border-line border-t-2 border-t-brand shadow-xl"
                >
                  <Link
                    href="/industries"
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-center justify-between px-5 py-3.5 text-sm font-medium text-brand-deep border-b border-line hover:bg-brand-tint/60 transition-colors duration-200"
                  >
                    <span>All industries</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <div className="py-1.5">
                    {INDUSTRIES.map((item) => (
                      <Link
                        key={item.slug}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className={`block px-5 py-3 text-sm transition-all duration-150 hover:bg-brand-tint/60 hover:text-brand-deep hover:pl-6 ${
                          pathname === item.href
                            ? 'text-brand-deep font-semibold bg-brand-tint/40'
                            : 'text-obsidian'
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/work"
            onClick={() => setOpenMenu(null)}
            className={`py-6 transition-colors duration-200 hover:text-brand-deep ${
              isActive('/work') ? 'text-brand-deep' : ''
            }`}
          >
            Work
          </Link>
          <Link
            href="/insights"
            onClick={() => setOpenMenu(null)}
            className={`py-6 transition-colors duration-200 hover:text-brand-deep ${
              isActive('/insights') ? 'text-brand-deep' : ''
            }`}
          >
            Insights
          </Link>

          {/* About Hover Dropdown (includes Products & Partners) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('about')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
              className={`flex items-center gap-1 py-6 transition-colors duration-200 hover:text-brand-deep ${
                openMenu === 'about' ||
                isActive('/about') ||
                isActive('/partners') ||
                isActive('/products') ||
                isActive('/faq')
                  ? 'text-brand-deep'
                  : ''
              }`}
              aria-expanded={openMenu === 'about'}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'about' && (
                <motion.div
                  {...dropdownMotion}
                  className="absolute right-0 top-full w-[220px] bg-paper border border-line border-t-2 border-t-brand shadow-xl"
                >
                  <Link
                    href="/about"
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-center justify-between px-5 py-3.5 text-sm font-medium text-brand-deep border-b border-line hover:bg-brand-tint/60 transition-colors duration-200"
                  >
                    <span>About Solarize</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <div className="py-1.5">
                    <Link
                      href="/partners"
                      onClick={() => setOpenMenu(null)}
                      className={`block px-5 py-3 text-sm transition-all duration-150 hover:bg-brand-tint/60 hover:text-brand-deep hover:pl-6 ${
                        pathname === '/partners'
                          ? 'text-brand-deep font-semibold bg-brand-tint/40'
                          : 'text-obsidian'
                      }`}
                    >
                      Partners &amp; Clients
                    </Link>
                    <Link
                      href="/products"
                      onClick={() => setOpenMenu(null)}
                      className={`block px-5 py-3 text-sm transition-all duration-150 hover:bg-brand-tint/60 hover:text-brand-deep hover:pl-6 ${
                        pathname === '/products'
                          ? 'text-brand-deep font-semibold bg-brand-tint/40'
                          : 'text-obsidian'
                      }`}
                    >
                      Products
                    </Link>
                    <Link
                      href="/faq"
                      onClick={() => setOpenMenu(null)}
                      className={`block px-5 py-3 text-sm transition-all duration-150 hover:bg-brand-tint/60 hover:text-brand-deep hover:pl-6 ${
                        pathname === '/faq'
                          ? 'text-brand-deep font-semibold bg-brand-tint/40'
                          : 'text-obsidian'
                      }`}
                    >
                      FAQ
                    </Link>
                    <Link
                      href="/careers"
                      onClick={() => setOpenMenu(null)}
                      className={`block px-5 py-3 text-sm transition-all duration-150 hover:bg-brand-tint/60 hover:text-brand-deep hover:pl-6 ${
                        pathname === '/careers'
                          ? 'text-brand-deep font-semibold bg-brand-tint/40'
                          : 'text-obsidian'
                      }`}
                    >
                      Careers
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Primary CTA */}
        <Link
          href="/contact"
          onClick={() => setOpenMenu(null)}
          className="group hidden sm:inline-flex items-center gap-1.5 lg:gap-2 px-3.5 md:px-4 lg:px-5 py-2.5 bg-brand hover:bg-brand-hover text-obsidian font-semibold text-[13px] lg:text-sm transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] hover:shadow-[0_6px_18px_rgba(255,129,45,0.28)] whitespace-nowrap flex-shrink-0"
        >
          <span>Get in touch</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </header>
  )
}
