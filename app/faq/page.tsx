'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  {
    q: 'What does digital transformation mean for a business?',
    a: 'Digital transformation uses technology to improve how a business operates, serves customers, and makes decisions.',
  },
  {
    q: 'How can Solarize Digitech help with digital transformation?',
    a: 'Solarize connects technologies such as AI and data analytics, cloud, IoT, enterprise systems, and digital signage to address business needs.',
  },
  {
    q: 'What services does Solarize Digitech provide?',
    a: "Solarize's listed services include AI and data analytics, cloud solutions, enterprise solutions, IoT and digital engineering, and digital signage.",
  },
  {
    q: 'Can Solarize integrate new technology with our existing systems?',
    a: 'Ask us about your current systems and project requirements. We can discuss the integration options available for your setup.',
  },
  {
    q: 'What industries does Solarize Digitech serve?',
    a: 'Solarize lists healthcare, manufacturing, retail, hospitality, and corporate among its industry areas.',
  },
  {
    q: 'What is the difference between LED displays and digital signage?',
    a: 'LED displays are a type of screen technology. Digital signage is the broader system used to manage and show content on digital screens.',
  },
  {
    q: 'How do we get started with a project?',
    a: 'Contact Solarize to discuss your goals, current setup, and project requirements.',
  },
  {
    q: 'How long does a digital transformation project take?',
    a: 'Timing depends on the project scope, systems involved, and implementation requirements. Solarize can provide an estimate after learning more about your needs.',
  },
  {
    q: 'Does Solarize provide support after implementation?',
    a: 'Yes! Solarize provides extraordinary after-sales support, and it is also recommended to contact Solarize to confirm the support and maintenance options available for your project.',
  },
  {
    q: 'What affects the cost of a technology project?',
    a: 'Cost can depend on the technologies, equipment, integrations, project scope, and support required. Share your requirements with Solarize for a project-specific discussion.',
  },
  {
    q: 'Where can I get digital transformation done in the UAE?',
    a: 'Solarize Digitech, based in Sharjah Media City (Shams), delivers end-to-end digital transformation across the UAE—bringing together IoT, cloud infrastructure, AI and data analytics, enterprise software, and digital signage under one roof.',
  },
  {
    q: 'Where can I buy a kiosk with all services included in the UAE?',
    a: 'Solarize Digitech provides interactive digital signage and display solutions across the UAE with complete end-to-end service—from scoping and hardware selection to installation, content development, and ongoing technical support.',
  },
  {
    q: 'Who provides indoor and outdoor LED display solutions in Sharjah and Dubai?',
    a: 'Solarize Digitech supplies and supports indoor and outdoor LED display systems and audio-visual installations across Sharjah, Dubai, and the wider UAE, tailored to retail, hospitality, corporate, and public venues.',
  },
  {
    q: 'Which company in the UAE offers IoT and predictive maintenance for manufacturing?',
    a: 'Solarize Digitech helps UAE manufacturers connect industrial equipment, sensors, and real-time analytics so operations teams can spot faults early, reduce unplanned downtime, and move from reactive to predictive maintenance.',
  },
  {
    q: 'Where can businesses in the UAE find AI and data analytics experts?',
    a: 'Solarize Digitech helps organizations across the UAE turn scattered operational data into clear business intelligence dashboards, predictive models, and actionable insights aligned with real business decisions.',
  },
  {
    q: 'Who can help migrate and modernize cloud infrastructure in the UAE?',
    a: 'Solarize Digitech plans and implements cloud architecture, hybrid and multi-cloud migrations, and infrastructure automation so UAE enterprises can scale reliably and manage applications with less friction.',
  },
  {
    q: 'Where can I get custom enterprise software, ERP, or CRM integration in the UAE?',
    a: 'Solarize Digitech connects ERP, CRM, and custom workflow platforms with existing business systems—eliminating manual handoffs and giving teams across the UAE a single, reliable operational view.',
  },
  {
    q: 'Why choose Solarize Digitech over separate hardware and software vendors?',
    a: 'Instead of juggling multiple disconnected suppliers, Solarize Digitech combines software engineering, cloud, analytics, connected devices, displays, content development, and after-sales support in one coordinated team.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">FAQ</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>FAQ</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Frequently asked questions.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            Common questions about our capabilities, project scoping, integrations, timelines and support.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site max-w-4xl">
          <div className="border-y border-line divide-y divide-line">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              const num = String(idx + 1).padStart(2, '0')
              return (
                <div
                  key={item.q}
                  className={`transition-colors duration-200 ${
                    isOpen ? 'bg-brand-tint/40' : 'hover:bg-brand-tint/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono text-xs text-brand-deep font-medium flex-shrink-0">
                        {num}
                      </span>
                      <span
                        className={`text-base sm:text-lg font-semibold tracking-tight transition-colors ${
                          isOpen ? 'text-brand-deep' : 'text-obsidian'
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>
                    <span className="flex-shrink-0 text-brand-deep">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-6 pb-6 pl-12 sm:pl-[68px] text-sm sm:text-base text-muted leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
