'use client'

import { useState, useEffect, useRef } from 'react'
import type { SyntheticEvent } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Forminit } from 'forminit'
import { ArrowUpRight, Check, Upload, Briefcase, MapPin, DollarSign, Clock, X } from 'lucide-react'

// Forminit form: inputs are named fi-{type}-{name}. Rules: https://forminit.com/setup.md
const FORM_ID = 'h7bti15fb0l'
const FIELD_ERRORS: Record<string, string> = {
  'sender.fullName': 'Please use only letters, spaces, hyphens, apostrophes and periods.',
  'sender.email': 'Please enter a valid email address.',
  'sender.phone': 'Please enter a valid phone number with the country code.',
  linkedin: 'Please enter a full web address, like https://example.com.',
  portfolio: 'Please enter a full web address, like https://example.com.',
}
function errorText(error?: { error?: string; fieldName?: string; message?: string }): string {
  const field = error?.fieldName ?? /['"]([^'"]+)['"]/.exec(error?.message ?? '')?.[1]
  if (field && FIELD_ERRORS[field]) return FIELD_ERRORS[field]
  if (error?.error === 'TOO_MANY_REQUESTS') return 'Please wait a few seconds and try again.'
  return 'Could not submit your application. Please try again.'
}
const forminit = new Forminit()

export default function CareersPage() {
  const sendingRef = useRef(false)
  const [dialCode, setDialCode] = useState('+971')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    experience: '',
    currentRole: '',
    availability: '',
    coverNote: '',
  })
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#apply') {
      setShowForm(true)
    }
  }, [])

  const openApplication = () => {
    setShowForm(true)
    setTimeout(() => {
      document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sendingRef.current) return
    setError(null)

    if (!cvFile) {
      setError('Please attach your CV / Resume (PDF, DOC, or DOCX).')
      return
    }

    const form = e.currentTarget
    const fd = new FormData(form)

    // Combine dial code + phone into fi-sender-phone
    const rawPhone = String(fd.get('fi-sender-phone') || '').trim()
    if (rawPhone) {
      const normalized = rawPhone.startsWith('+')
        ? rawPhone
        : `${dialCode}${rawPhone.replace(/^0+/, '')}`
      fd.set('fi-sender-phone', normalized)
    }

    // Straighten curly apostrophes in sender name
    for (const k of ['fi-sender-fullName', 'fi-sender-firstName', 'fi-sender-lastName']) {
      const v = fd.get(k)
      if (typeof v === 'string') fd.set(k, v.replace(/[\u2018\u2019]/g, "'"))
    }

    let bytes = 0
    for (const value of fd.values()) if (value instanceof File) bytes += value.size
    if (bytes > 24 * 1024 * 1024) {
      setError('Files must total 24 MB or less.')
      return
    }

    sendingRef.current = true
    setSubmitting(true)
    try {
      const { data, error: fiError } = await forminit.submit(FORM_ID, fd)
      if (fiError || typeof data?.hashId !== 'string') {
        console.error('Forminit:', fiError ?? data)
        setError(errorText(fiError ?? undefined))
        return
      }
      setSubmitted(true)
    } catch (err) {
      console.error('Forminit:', err)
      setError('Could not submit your application. Please try again.')
    } finally {
      sendingRef.current = false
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
            <Link href="/about" className="hover:text-paper transition-colors">
              About
            </Link>
            <span>/</span>
            <span className="text-paper">Careers</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>CAREERS</span>
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl mb-6">
            Grow with Solarize DigiTech.
          </h1>
          <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl">
            We are looking for driven, entrepreneurial talent to help bring digital signage, AI, cloud and smart display solutions to businesses across the UAE.
          </p>
        </div>
      </section>

      {/* Open Position Details */}
      <section className="bg-sand py-16 md:py-20 border-b border-line">
        <div className="container-site">
          <p className="kicker-dark mb-4">
            <span className="kicker-dot" />
            <span>OPEN POSITION</span>
          </p>

          <div className="border border-obsidian/15 bg-paper p-8 md:p-10">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6 pb-6 border-b border-line">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-obsidian mb-3">
                  Sales Representative
                </h2>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-brand-deep" />
                    Full Commission Based (No Monthly Salary)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-deep" />
                    UAE / Remote
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-brand-deep" />
                    B2B Technology Sales
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand-deep" />
                    Flexible Schedule
                  </span>
                </div>
              </div>
              <button type="button" onClick={openApplication} className="btn-orange self-start">
                <span>Apply now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted leading-relaxed">
              <div>
                <h3 className="text-base font-bold text-obsidian mb-3">Role Overview</h3>
                <p>
                  Identify and close B2B opportunities across hospitality, healthcare, retail, corporate, real estate, and manufacturing sectors in the UAE. This is a strictly{' '}
                  <strong className="text-obsidian">
                    full commission-based role with no fixed monthly salary
                  </strong>
                  , offering uncapped earning potential for high performers.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-obsidian mb-3">What We Look For</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0" />
                    <span>Proven B2B sales, business development or client acquisition experience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0" />
                    <span>Strong network or ability to prospect decision-makers in the UAE</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0" />
                    <span>Self-motivated, target-driven and comfortable with a commission-only structure</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form (Only Revealed After Clicking Apply) */}
      <AnimatePresence>
        {showForm && (
          <motion.section
            id="apply"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="bg-paper py-16 md:py-24"
          >
            <div className="container-site max-w-3xl">
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="kicker-dark">
                  <span className="kicker-dot" />
                  <span>APPLICATION FORM</span>
                </p>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="Close application form"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-muted hover:text-obsidian transition-colors"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h2 className="text-3xl font-bold text-obsidian mb-3">
                Apply for Sales Representative
              </h2>
          <p className="text-sm sm:text-base text-muted mb-10">
            Complete the form below and attach your latest CV. We will review your profile and reach out to shortlisted candidates.
          </p>

          {submitted ? (
            <div className="border border-line bg-brand-tint/50 p-10">
              <div className="w-10 h-10 bg-brand text-obsidian flex items-center justify-center mb-5">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-obsidian mb-3">Application received</h3>
              <p className="text-base text-muted leading-relaxed mb-6">
                Thank you, {formData.fullName}. We have received your application for the Sales Representative (Full Commission) role and will contact you at {formData.email} if shortlisted.
              </p>
              <Link href="/about" className="btn-dark">
                Back to About
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fi-sender-fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="fi-sender-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Phone / WhatsApp *
                  </label>
                  <div className="flex">
                    <select
                      aria-label="Country dial code"
                      value={dialCode}
                      onChange={(e) => setDialCode(e.target.value)}
                      className="px-2.5 py-3 bg-white border border-r-0 border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    >
                      <option value="+971">AE +971</option>
                      <option value="+966">SA +966</option>
                      <option value="+974">QA +974</option>
                      <option value="+965">KW +965</option>
                      <option value="+973">BH +973</option>
                      <option value="+968">OM +968</option>
                      <option value="+91">IN +91</option>
                      <option value="+44">GB +44</option>
                      <option value="+1">US +1</option>
                    </select>
                    <input
                      id="phone"
                      name="fi-sender-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                      placeholder="50 123 4567"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="location" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Current Location *
                  </label>
                  <input
                    id="location"
                    name="fi-text-location_text"
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="e.g. Dubai, UAE"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="linkedin" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    LinkedIn Profile URL *
                  </label>
                  <input
                    id="linkedin"
                    name="fi-url-linkedin"
                    type="url"
                    required
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
                <div>
                  <label htmlFor="portfolio" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Portfolio / Website (Optional)
                  </label>
                  <input
                    id="portfolio"
                    name="fi-url-portfolio"
                    type="url"
                    value={formData.portfolio}
                    onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="https://"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="experience" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Years of Experience *
                  </label>
                  <input
                    id="experience"
                    name="fi-text-experience"
                    type="text"
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="e.g. 3 years"
                  />
                </div>
                <div>
                  <label htmlFor="currentRole" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Current / Last Role
                  </label>
                  <input
                    id="currentRole"
                    name="fi-sender-position"
                    type="text"
                    value={formData.currentRole}
                    onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                    placeholder="e.g. Account Executive"
                  />
                </div>
                <div>
                  <label htmlFor="availability" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                    Availability *
                  </label>
                  <select
                    id="availability"
                    name="fi-select-availability"
                    required
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep"
                  >
                    <option value="">Select</option>
                    <option value="Immediate">Immediate</option>
                    <option value="2 weeks">2 weeks notice</option>
                    <option value="1 month">1 month notice</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cv" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                  Upload CV / Resume (PDF, DOC, DOCX) *
                </label>
                <label
                  htmlFor="cv"
                  className="flex items-center justify-between gap-4 w-full px-4 py-4 bg-white border border-dashed border-line hover:border-brand-deep cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 text-sm text-obsidian">
                    <Upload className="w-4 h-4 text-brand-deep flex-shrink-0" />
                    <span>{cvFile ? cvFile.name : 'Choose a file to upload (max 5MB)'}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-deep">
                    Browse
                  </span>
                  <input
                    id="cv"
                    name="fi-file-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <div>
                <label htmlFor="coverNote" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                  Why are you a great fit? *
                </label>
                <textarea
                  id="coverNote"
                  name="fi-text-coverNote"
                  rows={5}
                  required
                  value={formData.coverNote}
                  onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-line text-obsidian text-sm focus:outline-none focus:border-brand-deep resize-none"
                  placeholder="Briefly share your sales background, key industries/contacts, and confirm you are comfortable with a full commission-based role."
                />
              </div>

              {error && (
                <div role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-orange disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{submitting ? 'Submitting...' : 'Submit application'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  )
}
