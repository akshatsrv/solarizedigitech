import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import HeroSlider from '@/components/HeroSlider'
import SystemMapSection from '@/components/SystemMapSection'
import StatsSection from '@/components/StatsSection'
import IndustriesSpotlight from '@/components/IndustriesSpotlight'
import PartnersClientsSection from '@/components/PartnersClientsSection'
import OnlinePresenceSection from '@/components/OnlinePresenceSection'
import Reveal from '@/components/Reveal'
import { DELIVERY_STEPS, INSIGHTS } from '@/lib/site-data'

export default function Home() {
  return (
    <>
      {/* Multi-Slide Hero Carousel */}
      <HeroSlider />

      {/* 01 / Connected Solutions + Interactive System Map */}
      <SystemMapSection />

      {/* Key Metrics */}
      <StatsSection />

      {/* 02 / Featured Work Full-Bleed Banner */}
      <section className="relative bg-obsidian text-paper overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1600&q=80"
          alt="Connected manufacturing and predictive maintenance"
          fill
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/45" />

        <div className="relative z-10 container-site py-20 md:py-28">
          <Reveal className="max-w-2xl">
            <p className="kicker-light mb-5">
              <span className="kicker-dot" />
              <span>02 / FEATURED WORK</span>
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white mb-6">
              From Emaar &amp; Abu Dhabi Ports to Enterprise AI.
            </h2>
            <p className="text-base text-paper/80 leading-relaxed mb-10 max-w-xl">
              Solarize connects PADS4 digital signage, rugged industrial mini PCs, LED KPI dashboards and generative AI/ML across UAE hospitality, healthcare, ports and manufacturing.
            </p>

            {/* Hairline Case Study Spec Table */}
            <div className="border-t border-white/15 divide-y divide-white/15 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 py-4 text-sm">
                <span className="text-muted-dark font-medium">Deployments</span>
                <span className="text-paper/95">
                  Emaar Socio Park Dubai Hills, Abu Dhabi Ports, Burjeel Tajmeel Clinic, Balmer Lawrie &amp; Holiday Inn.
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 py-4 text-sm">
                <span className="text-muted-dark font-medium">Implementation</span>
                <span className="text-paper/95">
                  PADS4 CMS, BMS elevator screens, crane mini PCs, Azure AI chatbots &amp; pharma inventory forecasting.
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 py-4 text-sm">
                <span className="text-muted-dark font-medium">Verified Impact</span>
                <span className="text-brand font-medium">
                  27% faster CRM response · 35–45% lower pharma holding cost · 20% better health forecasting.
                </span>
              </div>
            </div>

            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <span>View all 5 flagship case studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 03 / Industries Interactive Spotlight */}
      <IndustriesSpotlight />

      {/* Partners & Clients Logo Wall */}
      <PartnersClientsSection />

      {/* 04 / Delivery & Support */}
      <section className="bg-sand py-20 md:py-28 border-y border-line">
        <div className="container-site">
          <div className="max-w-xl mb-12">
            <p className="kicker-dark mb-5">
              <span className="kicker-dot" />
              <span>04 / DELIVERY &amp; SUPPORT</span>
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-obsidian mb-5">
              From requirements to rollout.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              A planning outline based on Solarize&apos;s stated services. Scope, implementation and support terms are agreed for each project.
            </p>
          </div>

          <div className="border-t border-obsidian/15 divide-y divide-obsidian/15">
            {DELIVERY_STEPS.map((step, idx) => (
              <Reveal key={step.index} delay={idx * 0.08}>
                <div className="grid grid-cols-1 md:grid-cols-[64px_1fr] gap-3 py-7">
                  <span className="font-mono text-xs text-brand-deep font-medium pt-1">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-obsidian mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Insights */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="kicker-dark mb-4">
                <span className="kicker-dot" />
                <span>05 / INSIGHTS</span>
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-obsidian">
                Before you build.
              </h2>
            </div>

            <Link href="/insights" className="btn-ghost-light self-start sm:self-auto">
              <span>All insights</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INSIGHTS.map((article, idx) => (
              <Reveal key={article.index} delay={idx * 0.1}>
                <Link
                  href={article.href}
                  className="group flex flex-col"
                >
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
                  <h3 className="text-xl font-bold tracking-tight leading-snug text-obsidian group-hover:text-brand-deep transition-colors mb-3">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                    {article.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep group-hover:underline">
                    <span>Read article</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Online Presence */}
      <OnlinePresenceSection />
    </>
  )
}
