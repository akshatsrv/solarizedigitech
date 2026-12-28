import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_PROJECTS } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Work & Case Studies — UAE Enterprise, AI & Signage Projects',
  description:
    'Explore Solarize Digitech deployments across UAE hospitality, healthcare, ports, manufacturing, generative AI CRM, and enterprise ERP platforms.',
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Work</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>PORTFOLIO &amp; WORK</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Connected systems in practice.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            Explore how Solarize&apos;s capabilities come together across manufacturing, retail, hospitality and corporate environments.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site space-y-12">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.index}
              className="grid grid-cols-1 lg:grid-cols-[440px_1fr] border border-line bg-white/40 overflow-hidden"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-obsidian overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-deep font-medium mb-3">
                  {project.index} / {project.sector}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-obsidian mb-6">
                  {project.title}
                </h2>
                <div className="border-t border-line divide-y divide-line mb-6 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 py-3">
                    <span className="text-muted font-medium">Challenge</span>
                    <span className="text-obsidian">{project.challenge}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 py-3">
                    <span className="text-muted font-medium">Implementation</span>
                    <span className="text-obsidian">{project.implementation}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 py-3">
                    <span className="text-muted font-medium">Outcome</span>
                    <span className="text-brand-deep font-medium">{project.outcome}</span>
                  </div>
                </div>
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline self-start"
                >
                  <span>Explore related solution</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
