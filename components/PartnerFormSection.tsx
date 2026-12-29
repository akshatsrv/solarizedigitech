'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { sendWithEmailJS } from '@/lib/emailjs'

const INITIAL_FORM = {
  companyName: '',
  establishedDate: '',
  workField: '',
  website: '',
  location: '',
  contactName: '',
  email: '',
  phone: '',
  howConnect: '',
  notes: '',
}

export default function PartnerFormSection() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#partner-form') {
      setShowForm(true)
    }
  }, [])

  const openForm = () => {
    setShowForm(true)
    setSubmitted(false)
    setTimeout(() => {
      document.getElementById('partner-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 60)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const formattedMessage = [
        `Company Name: ${formData.companyName}`,
        `Establishment Date: ${formData.establishedDate}`,
        `Work Field / Industry: ${formData.workField}`,
        `City & Country: ${formData.location}`,
        `Contact Person: ${formData.contactName}`,
        `Work Email: ${formData.email}`,
        `Phone / WhatsApp: ${formData.phone}`,
        `Website: ${formData.website || 'Not provided'}`,
        ``,
        `How they connect with Solarize DigiTech:`,
        formData.howConnect,
        ``,
        `Additional notes:`,
        formData.notes || 'None',
      ].join('\n')

      await sendWithEmailJS(
        {
          to_email: 'info@solarizedigitech.com',
          from_name: formData.contactName,
          from_email: formData.email,
          subject: `Partnership Inquiry: ${formData.companyName} (${formData.workField})`,
          message: formattedMessage,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PARTNER_TEMPLATE_ID
      )

      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit your partnership request. Please email info@solarizedigitech.com.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div id="partner-form" className="mb-20">
      <button
        type="button"
        onClick={openForm}
        className="text-sm font-medium text-brand-deep underline underline-offset-4 hover:text-obsidian transition-colors"
      >
        Want to be a partner?
      </button>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 w-full border border-line border-t-2 border-t-brand bg-sand/50 p-6 sm:p-8 lg:p-10"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <p className="kicker-dark">
                <span className="kicker-dot" />
                <span>PARTNERSHIP INQUIRY</span>
              </p>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close partnership form"
                className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-muted hover:text-obsidian transition-colors"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-2xl font-bold text-obsidian mb-2">
              Partner with Solarize DigiTech
            </h3>
            <p className="text-sm text-muted mb-8">
              Share your company details and how we can collaborate across hardware, software, integration or regional projects.
            </p>

            {submitted ? (
              <div className="border border-line bg-brand-tint/60 p-8">
                <div className="w-10 h-10 bg-brand text-obsidian flex items-center justify-center mb-4">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-obsidian mb-2">
                  Partnership request received
                </h4>
                <p className="text-sm text-muted leading-relaxed mb-5">
                  Thank you, {formData.contactName}. Our team will review {formData.companyName}&apos;s profile and reply to {formData.email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData(INITIAL_FORM)
                    setShowForm(false)
                  }}
                  className="btn-dark"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label
                      htmlFor="partner-company"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Company Name *
                    </label>
                    <input
                      id="partner-company"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-established"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Establishment Date *
                    </label>
                    <input
                      id="partner-established"
                      type="date"
                      required
                      value={formData.establishedDate}
                      onChange={(e) =>
                        setFormData({ ...formData, establishedDate: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-field"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Work Field / Industry *
                    </label>
                    <input
                      id="partner-field"
                      type="text"
                      required
                      value={formData.workField}
                      onChange={(e) => setFormData({ ...formData, workField: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="e.g. LED Displays, IoT"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-location"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      City &amp; Country *
                    </label>
                    <input
                      id="partner-location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="e.g. Dubai, UAE"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label
                      htmlFor="partner-contact"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="partner-contact"
                      type="text"
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="partner-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="+971 XX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-website"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Company Website
                    </label>
                    <input
                      id="partner-website"
                      type="url"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="https://"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="partner-connect"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      How do you connect with Solarize DigiTech? *
                    </label>
                    <textarea
                      id="partner-connect"
                      rows={3}
                      required
                      value={formData.howConnect}
                      onChange={(e) => setFormData({ ...formData, howConnect: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep resize-none"
                      placeholder="Describe your products/services and how we could collaborate."
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-notes"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
                    >
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="partner-notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep resize-none"
                      placeholder="Certifications, key clients, or regions you cover."
                    />
                  </div>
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
                  <span>{submitting ? 'Submitting...' : 'Submit partnership request'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
