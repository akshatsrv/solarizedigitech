import Link from 'next/link'
import { CONTACT_INFO } from '@/lib/site-data'

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-obsidian text-paper py-16 md:py-24">
        <div className="container-site">
          <nav className="text-xs text-muted-dark mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-paper transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-paper">Privacy Policy</span>
          </nav>

          <p className="kicker-light mb-5">
            <span className="kicker-dot" />
            <span>LEGAL</span>
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-site max-w-3xl space-y-8 text-sm sm:text-base text-muted leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-obsidian mb-3">1. Information We Collect</h2>
            <p>
              When you submit a contact or project inquiry form on Solarize DigiTech, we collect the details you voluntarily provide—such as your name, work email address, company name, and project requirements.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-obsidian mb-3">2. How We Use Your Information</h2>
            <p>
              We use submitted information strictly to respond to your inquiry, scope requested solutions, prepare proposals, and deliver agreed services and technical support. We do not sell personal data to third parties.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-obsidian mb-3">3. Data Security &amp; Retention</h2>
            <p>
              We apply reasonable technical and organizational safeguards to protect inquiry records and retain them only as long as necessary to fulfill business and legal obligations.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-obsidian mb-3">4. Contact Us</h2>
            <p>
              For any privacy questions or requests to update or remove your details, please contact us at{' '}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-brand-deep font-semibold hover:underline"
              >
                {CONTACT_INFO.email}
              </a>{' '}
              or write to {CONTACT_INFO.address}.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
