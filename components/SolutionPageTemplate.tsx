import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { type SolutionItem } from '@/lib/site-data'

export default function SolutionPageTemplate({ solution }: { solution: SolutionItem }) {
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
            <Link href="/solutions" className="hover:text-paper transition-colors">
              Solutions
            </Link>
            <span>/</span>
            <span className="text-paper">{solution.name}</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>{solution.name.toUpperCase()}</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-4xl mb-6">
            {solution.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            {solution.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Business Context */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-dark mb-10">
            <span className="kicker-dot" />
            <span>BUSINESS CONTEXT</span>
          </p>

          <div className="max-w-3xl space-y-10 mb-14">
            <div>
              <h2 className="text-2xl font-bold text-obsidian mb-3">Who it&apos;s for</h2>
              <p className="text-base text-muted leading-relaxed">{solution.whoItsFor}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-obsidian mb-3">The problem it addresses</h2>
              <p className="text-base text-muted leading-relaxed">{solution.problem}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-obsidian mb-4">What Solarize provides</h2>
              <ul className="border-y border-line divide-y divide-line">
                {solution.provides.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-base text-obsidian">
                    <ArrowRight className="w-4 h-4 text-brand-deep flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Illustrative Environment Photo */}
          <figure>
            <div className="relative aspect-[16/9] max-h-[520px] w-full bg-obsidian overflow-hidden">
              <Image
                src={solution.image}
                alt={solution.name}
                fill
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {solution.imageCaption}
            </figcaption>
          </figure>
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
            {solution.steps.map((step) => (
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

      {/* Evidence */}
      <section className="bg-paper py-16 md:py-20">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>EVIDENCE</span>
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-obsidian mb-6">Project evidence</h2>
          <div className="border-l-2 border-l-brand border border-line bg-white/50 px-6 py-5 text-sm sm:text-base text-obsidian leading-relaxed">
            {solution.evidenceNote}
          </div>
        </div>
      </section>
    </>
  )
}
