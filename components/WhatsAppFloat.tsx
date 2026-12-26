import { MessageCircle } from 'lucide-react'
import { SOCIAL_LINKS } from '@/lib/site-data'

export default function WhatsAppFloat() {
  return (
    <a
      href={SOCIAL_LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 bg-obsidian text-paper border border-brand/60 shadow-xl hover:bg-brand hover:text-obsidian hover:border-brand transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-medium hidden sm:inline">
        WhatsApp
      </span>
    </a>
  )
}
