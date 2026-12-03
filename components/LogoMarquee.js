function LogoMarquee() {
  const logos = [
    { name: 'Acme Corp', icon: 'triangle' },
    { name: 'Quantum', icon: 'zap' },
    { name: 'EchoFlow', icon: 'activity' },
    { name: 'Stellar Labs', icon: 'star' },
    { name: 'Apex Systems', icon: 'shield' },
    { name: 'NovaCorp', icon: 'globe' },
  ];

  return (
    <section className="py-12 border-y border-slate-200 dark:border-slate-800/80 bg-slate-100/50 dark:bg-navy-900/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Trusted by industry pioneers and agile scale-ups worldwide
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 dark:from-navy-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 dark:from-navy-950 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center gap-16">
          {[...logos, ...logos, ...logos].map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 font-semibold text-lg shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            >
              <div className="p-2 rounded-lg bg-slate-200/50 dark:bg-slate-800/50">
                <i data-lucide={logo.icon} className="w-5 h-5 text-violet-500"></i>
              </div>
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
