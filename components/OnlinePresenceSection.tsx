import { ArrowUpRight } from 'lucide-react'
import { ONLINE_PRESENCE } from '@/lib/site-data'

export default function OnlinePresenceSection() {
  return (
    <section className="bg-sand py-14 md:py-16 border-t border-line">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="kicker-dark mb-3">
              <span className="kicker-dot" />
              <span>OUR ONLINE PRESENCE</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-obsidian">
              Find us across the web.
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Verified company profiles and business listings across global B2B platforms and UAE directories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-obsidian/15">
          {ONLINE_PRESENCE.map((profile) => (
            <a
              key={profile.name}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-r border-b border-obsidian/15 bg-paper/60 hover:bg-brand-tint/50 transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-base font-bold text-obsidian group-hover:text-brand-deep transition-colors">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mt-1">
                  {profile.category}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-obsidian/60 group-hover:text-brand-deep group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
