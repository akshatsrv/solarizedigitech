import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { INSIGHTS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Insights — Enterprise AI, IoT & Digital Signage Guides',
  description:
    'Practical guides and perspectives on enterprise AI, industrial IoT predictive maintenance, and digital signage specification in the UAE.',
  alternates: { canonical: '/insights' },
}

export default function InsightsPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Insights</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>INSIGHTS</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Practical guides for connected technology.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            Guides for teams planning digital transformation, from choosing an analytics use case to specifying a display.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {INSIGHTS.map((article) => (
              <article key={article.index} className="group flex flex-col">
                <div className="relative aspect-[16/10] w-full bg-obsidian overflow-hidden mb-5">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-deep font-medium mb-3">
                  {article.index} / {article.category}
                </p>
                <h2 className="text-xl font-bold tracking-tight leading-snug text-obsidian mb-3">
                  {article.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                  {article.excerpt}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline"
                >
                  <span>Discuss this topic</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
