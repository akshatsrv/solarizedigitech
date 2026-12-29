import Link from 'next/link'
import { Linkedin, Instagram, Facebook, MessageCircle } from 'lucide-react'
import { CONTACT_INFO, SOLUTIONS, SOCIAL_LINKS } from '@/lib/site-data'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-obsidian text-paper">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block mb-5 hover:opacity-85 transition-opacity">
              <img
                src="/logo.png"
                alt="Solarize DigiTech"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-dark leading-relaxed max-w-[260px] mb-6">
              {CONTACT_INFO.tagline}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Solarize DigiTech on Instagram"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-paper/80 hover:border-brand hover:text-brand transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Solarize DigiTech on LinkedIn"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-paper/80 hover:border-brand hover:text-brand transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Solarize DigiTech on Facebook"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-paper/80 hover:border-brand hover:text-brand transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-paper/80 hover:border-brand hover:text-brand transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand font-medium mb-5">
              SOLUTIONS
            </h3>
            <ul className="space-y-3 text-sm text-paper/90">
              {SOLUTIONS.map((item) => (
                <li key={item.slug}>
                  <Link href={item.href} className="hover:text-brand transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand font-medium mb-5">
              EXPLORE
            </h3>
            <ul className="space-y-3 text-sm text-paper/90">
              <li>
                <Link href="/industries" className="hover:text-brand transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-brand transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-brand transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand font-medium mb-5">
              CONTACT
            </h3>
            <p className="text-sm text-muted-dark leading-relaxed mb-4">
              {CONTACT_INFO.address}
            </p>
            <div className="space-y-2 text-sm text-paper/95">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="block hover:text-brand transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.infoEmail}`}
                className="block hover:text-brand transition-colors"
              >
                {CONTACT_INFO.infoEmail}
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="block hover:text-brand transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-line-dark flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-muted-dark">
          <p>&copy; {currentYear} {CONTACT_INFO.company}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-brand transition-colors">
              Privacy Policy
            </Link>
            <p className="font-mono uppercase tracking-[0.1em] text-[10px]">
              Sharjah · United Arab Emirates
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
