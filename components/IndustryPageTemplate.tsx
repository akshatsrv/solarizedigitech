import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { type IndustryItem } from '@/lib/site-data'

export default function IndustryPageTemplate({ industry }: { industry: IndustryItem }) {
  return (
    <>
      {/* Dark Hero Header */}
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-paper transition-colors">
              Industries
            </Link>
            <span>/</span>
            <span className="text-paper">{industry.name}</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>{industry.name.toUpperCase()}</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-4xl mb-6">
            {industry.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            {industry.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Feature Photo */}
      <section className="bg-paper pt-12 md:pt-16">
        <div className="container-site">
          <div className="relative aspect-[16/9] max-h-[500px] w-full bg-obsidian overflow-hidden">
            <Image
              src={industry.image}
              alt={industry.name}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Business Context */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-dark mb-10">
            <span className="kicker-dot" />
            <span>BUSINESS CONTEXT</span>
          </p>

          <div className="max-w-3xl space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-obsidian mb-3">Who it&apos;s for</h2>
              <p className="text-base text-muted leading-relaxed">{industry.whoItsFor}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-obsidian mb-3">The problem it addresses</h2>
              <p className="text-base text-muted leading-relaxed">{industry.problem}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-obsidian mb-4">What Solarize provides</h2>
              <ul className="border-y border-line divide-y divide-line">
                {industry.provides.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-base text-obsidian">
                    <ArrowRight className="w-4 h-4 text-brand-deep flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Outline */}
      <section className="bg-sand py-16 md:py-24 border-y border-line">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>IMPLEMENTATION OUTLINE</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-obsidian mb-10">
            How it can work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-obsidian/15">
            {industry.steps.map((step) => (
              <div key={step.index}>
                <p className="font-mono text-xs text-brand-deep font-medium mb-4 pb-3 border-b border-obsidian/10">
                  {step.index}
                </p>
                <p className="text-base text-obsidian leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence + Related Solutions */}
      <section className="bg-paper py-16 md:py-20">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>EVIDENCE</span>
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-obsidian mb-6">Project evidence</h2>
          <div className="border-l-2 border-l-brand border border-line bg-white/50 px-6 py-5 text-sm sm:text-base text-obsidian leading-relaxed mb-8">
            {industry.evidenceNote}
          </div>

          <div className="flex flex-wrap gap-3">
            {industry.relatedSolutions.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="btn-ghost-light"
              >
                <span>{rel.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
