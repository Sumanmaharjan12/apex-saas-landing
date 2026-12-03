function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Powerful Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Engineered for <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">Ultimate Velocity</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Everything your team needs to build, test, and scale AI-powered applications with enterprise-grade reliability and security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bento Card 1: Large Span */}
          <div className="md:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-violet-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-600/10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-violet-600/20 transition-all duration-500" />
            <div className="w-14 h-14 rounded-2xl bg-violet-600/20 flex items-center justify-center text-violet-500 mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="cpu" className="w-7 h-7"></i>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Autonomous Neural Agents</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl">
              Deploy self-improving agents that handle complex refactoring, data analysis, and end-to-end testing while you sleep.
            </p>
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 font-mono text-xs text-violet-300 flex items-center justify-between">
              <span>vortex agent run --auto-fix --stream</span>
              <span className="text-emerald-400">[Success]</span>
            </div>
          </div>

          {/* Bento Card 2 */}
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-violet-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-600/10">
            <div className="w-14 h-14 rounded-2xl bg-violet-600/20 flex items-center justify-center text-violet-500 mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="shield-check" className="w-7 h-7"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Zero-Trust Security</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              SOC2 Type II certified with end-to-end encryption and localized model weights for strict privacy compliance.
            </p>
          </div>

          {/* Bento Card 3 */}
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-violet-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-600/10">
            <div className="w-14 h-14 rounded-2xl bg-violet-600/20 flex items-center justify-center text-violet-500 mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="zap" className="w-7 h-7"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Sub-Millisecond Sync</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Global edge infrastructure ensures instantaneous state synchronization across distributed engineering squads.
            </p>
          </div>

          {/* Bento Card 4: Large Span */}
          <div className="md:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-violet-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-600/10">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-600/20 transition-all duration-500" />
            <div className="w-14 h-14 rounded-2xl bg-violet-600/20 flex items-center justify-center text-violet-500 mb-6 group-hover:scale-110 transition-transform">
              <i data-lucide="bar-chart-3" className="w-7 h-7"></i>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Predictive Analytics Engine</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl">
              Forecast bottlenecks, code smells, and scaling limits weeks before they impact your production systems.
            </p>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-violet-500/10 text-violet-400 text-xs font-medium">Real-Time Insights</span>
              <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium">Automated Reports</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
