export default function StatsSection() {
  const stats = [
    {
      index: '01',
      number: '7+',
      label: 'Years Experience',
      sublabel: 'Delivering connected enterprise technology',
    },
    {
      index: '02',
      number: '100+',
      label: 'Projects Delivered',
      sublabel: 'Across IoT, cloud, AI and display deployments',
    },
    {
      index: '03',
      number: '50+',
      label: 'Enterprise Clients',
      sublabel: 'Manufacturing, healthcare, retail, hospitality & corporate',
    },
    {
      index: '04',
      number: '97%',
      label: 'Success Rate',
      sublabel: 'Installation, content and SLA-backed coverage',
    },
  ]

  return (
    <section className="bg-obsidian text-paper border-y border-white/10">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
          {stats.map((stat) => (
            <div
              key={stat.index}
              className="p-6 sm:p-8 border-r border-b border-white/15 flex flex-col justify-between"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand font-medium mb-6 block">
                {stat.index}
              </span>
              <div>
                <div className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base font-semibold text-paper mb-1">
                  {stat.label}
                </div>
                <div className="text-xs sm:text-sm text-muted-dark leading-relaxed">
                  {stat.sublabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
