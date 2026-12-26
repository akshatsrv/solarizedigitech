'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { CONTACT_INFO, SOLUTIONS } from '@/lib/site-data'
import { sendWithEmailJS } from '@/lib/emailjs'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    capability: '',
    services: [] as string[],
    message: '',
  })

  const toggleService = (serviceName: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceName)
        ? prev.services.filter((s) => s !== serviceName)
        : [...prev.services, serviceName],
    }))
  }
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const formattedMessage = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Company: ${formData.company || 'Not provided'}`,
        `Area of interest: ${formData.capability || 'General Enquiry'}`,
        ...(formData.services.length > 0
          ? [`Selected services: ${formData.services.join(', ')}`]
          : []),
        ``,
        `Project details:`,
        formData.message,
      ].join('\n')

      await sendWithEmailJS(
        {
          to_email: CONTACT_INFO.email,
          from_name: formData.name,
          from_email: formData.email,
          subject: `New Inquiry: ${formData.capability || 'General Enquiry'} — ${formData.name}`,
          message: formattedMessage,
        },
        process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID
      )

      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send your inquiry. Please email sales@solarizedigitech.com.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Contact</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>CONTACT</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Tell us what needs to connect.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            Share the workflow, equipment, platform or space you are planning. Our team in Sharjah will respond to scope next steps.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="border border-line bg-brand-tint/50 p-10">
                <div className="w-10 h-10 bg-brand text-obsidian flex items-center justify-center mb-5">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-obsidian mb-3">Inquiry received</h2>
                <p className="text-base text-muted leading-relaxed mb-6">
                  Thank you for reaching out. We have recorded your project details and will reply to {formData.email || 'your email'} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      capability: '',
                      services: [],
                      message: '',
                    })
                  }}
                  className="btn-dark"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2"
                    >
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="company"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2"
                    >
                      Company
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="Organization name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="capability"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2"
                    >
                      Area of interest
                    </label>
                    <select
                      id="capability"
                      value={formData.capability}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          capability: e.target.value,
                          services: e.target.value === 'Request Quotation' ? formData.services : [],
                        })
                      }
                      className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    >
                      <option value="">Select an option</option>
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Request Quotation">Request Quotation</option>
                    </select>
                  </div>
                </div>

                {/* Multi-select solutions shown only when Request Quotation is selected */}
                <AnimatePresence>
                  {formData.capability === 'Request Quotation' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border border-line border-t-2 border-t-brand bg-sand/50 p-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-3">
                          Select services for quotation (multiple choice)
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                          {SOLUTIONS.map((s) => {
                            const checked = formData.services.includes(s.name)
                            return (
                              <label
                                key={s.slug}
                                className={`flex items-center gap-2.5 px-3.5 py-2.5 border text-sm cursor-pointer transition-colors ${
                                  checked
                                    ? 'bg-brand-tint border-brand-deep text-obsidian font-medium'
                                    : 'bg-white border-line text-obsidian/85 hover:border-brand-deep/60'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleService(s.name)}
                                  className="accent-brand-deep w-4 h-4 flex-shrink-0"
                                />
                                <span>{s.name}</span>
                              </label>
                            )
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2"
                  >
                    Project details *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep resize-none"
                    placeholder="Briefly describe the equipment, systems, data or spaces involved."
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-orange disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{submitting ? 'Sending...' : 'Send inquiry'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Details */}
          <aside className="border-t-2 border-t-brand border border-line bg-sand/60 p-8 h-fit">
            <h2 className="text-lg font-bold text-obsidian mb-4">Contact details</h2>
            <p className="text-sm text-muted leading-relaxed mb-6">{CONTACT_INFO.address}</p>
            <div className="space-y-3 pt-5 border-t border-line">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="block text-sm font-semibold text-brand-deep hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.infoEmail}`}
                  className="block text-sm font-semibold text-brand-deep hover:underline mt-1"
                >
                  {CONTACT_INFO.infoEmail}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                  Phone
                </p>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-sm font-semibold text-brand-deep hover:underline"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
