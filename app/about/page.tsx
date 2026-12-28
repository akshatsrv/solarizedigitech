import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import StatsSection from '@/components/StatsSection'
import {
  CONTACT_INFO,
  COMPANY_MILESTONES,
  DELIVERY_APPROACH_4,
} from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Company & About Us — UAE AI, IT & AV System Integrator',
  description:
    'Solarize Digitech LLC is a UAE-headquartered AI, IT & AV system integrator in Sharjah Media City (Shams) delivering connected enterprise software, signage, and IoT.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">About</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>ABOUT SOLARIZE DIGITECH LLC</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Empowering growth through innovation, integration &amp; commitment.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            Headquartered in Sharjah Media City (Shams), UAE with software &amp; content development centers in Gurgaon and Indore, India—Solarize Digitech transforms organizational communication into a connected canvas.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site max-w-3xl">
          <p className="kicker-dark mb-5">
            <span className="kicker-dot" />
            <span>OUR MISSION &amp; CAPABILITIES</span>
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-obsidian mb-8">
            Across software, AI and physical spaces.
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed mb-5">
            Solarize Digitech LLC brings together PADS4 digital signage, indoor and outdoor LED displays, interactive kiosks, AI Digital Human avatars, cloud infrastructure, and enterprise IT/automation under one roof.
          </p>
          <p className="text-base md:text-lg text-muted leading-relaxed mb-8">
            Our dedicated engineering and Managed Content Services (MCS) teams support every stage—from site survey and solution architecture to installation, remote monitoring and SLA-backed maintenance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 border border-line bg-sand/50 mb-8 text-sm">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-deep mb-1">
                UAE Head Office
              </p>
              <p className="text-obsidian font-medium">{CONTACT_INFO.address}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-deep mb-1">
                Development Centers
              </p>
              <p className="text-obsidian font-medium">{CONTACT_INFO.indiaOffices}</p>
            </div>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline"
          >
            <span>See the solutions</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <StatsSection />

      {/* Growth Milestones 2021-2025 */}
      <section className="bg-paper py-16 md:py-24 border-b border-line">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>SUCCESS PATH</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-obsidian mb-10">
            Built on a repeatable delivery model.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
            {COMPANY_MILESTONES.map((m) => (
              <div key={m.year} className="p-7 border-r border-b border-line bg-white/40">
                <span className="font-mono text-xs text-brand-deep font-semibold block mb-3">
                  {m.year}
                </span>
                <h3 className="text-lg font-bold text-obsidian mb-2">{m.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Delivery Approach */}
      <section className="bg-sand py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>DELIVERY APPROACH</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-obsidian mb-10">
            Discover. Design. Deploy. Support.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-obsidian/15">
            {DELIVERY_APPROACH_4.map((stage) => (
              <div key={stage.index} className="p-7 border-r border-b border-obsidian/15 bg-paper/60">
                <span className="font-mono text-xs text-brand-deep font-medium block mb-3">
                  {stage.index}
                </span>
                <h3 className="text-lg font-bold text-obsidian mb-4">{stage.phase}</h3>
                <ul className="space-y-2 text-sm text-muted">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-brand flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Segment */}
      <section id="careers" className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <p className="kicker-light mb-4">
            <span className="kicker-dot" />
            <span>CAREERS</span>
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-white mb-4">
                Join our growth team.
              </h2>
              <p className="text-base text-muted-dark max-w-2xl leading-relaxed">
                We partner with driven, self-motivated professionals who want uncapped earning potential selling digital transformation, signage, AI and smart display solutions across the UAE.
              </p>
            </div>
            <Link href="/careers" className="btn-orange self-start lg:self-auto">
              <span>View open role &amp; apply</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="border border-white/15 bg-charcoal p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand mb-2">
                OPENING · UAE / REMOTE
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                Sales Representative
              </h3>
              <p className="text-sm text-muted-dark">
                Full Commission Based · No Monthly Salary · Uncapped Earnings
              </p>
            </div>
            <Link href="/careers#apply" className="btn-ghost-dark self-start sm:self-auto">
              <span>Apply now</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
