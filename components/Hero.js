function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-grid-pattern">
      {/* Floating gradient background shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-8 hover:border-violet-500/50 transition-all cursor-pointer">
          <span className="flex h-2 w-2 rounded-full bg-violet-500 animate-ping" />
          <span className="text-xs md:text-sm font-medium text-slate-700 dark:text-slate-300">
            Introducing VortexAI 3.0 — The Neural Workspace
          </span>
          <i data-lucide="arrow-right" className="w-4 h-4 text-violet-500"></i>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.1] mb-8">
          Next-Gen Intelligence for{' '}
          <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-400 bg-clip-text text-transparent">
            Modern Teams
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Empowering forward-thinking companies with AI-driven workflows, real-time analytics, and futuristic automation designed to scale at lightning speed.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold shadow-xl shadow-violet-600/30 hover:shadow-violet-600/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
          >
            Start Free Trial
            <i data-lucide="arrow-right" className="w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
          </a>
          <a
            href="#showcase"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-slate-200 dark:hover:bg-slate-800 font-semibold transition-all flex items-center justify-center gap-2"
          >
            <i data-lucide="play" className="w-5 h-5 text-violet-500 fill-violet-500"></i>
            Watch Demo
          </a>
        </div>

        {/* Hero Product Mockup / Floating Preview Card */}
        <div className="max-w-5xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000" />
          <div className="relative glass-panel rounded-2xl p-3 md:p-6 shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <div className="text-xs text-slate-500 font-mono">vortex-neural-core.ai/dashboard</div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                  Live Sync
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80">
                <div className="text-xs text-slate-400 mb-1">Active Neural Pipelines</div>
                <div className="text-2xl font-bold text-white mb-2">1,429 /sec</div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-violet-500 h-full w-[78%] rounded-full" />
                </div>
              </div>
              <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80">
                <div className="text-xs text-slate-400 mb-1">Model Inference Latency</div>
                <div className="text-2xl font-bold text-white mb-2">12.4ms</div>
                <div className="text-xs text-emerald-400 flex items-center gap-1">
                  <i data-lucide="trending-down" className="w-3.5 h-3.5"></i> -14.2% optimized
                </div>
              </div>
              <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80">
                <div className="text-xs text-slate-400 mb-1">Autonomous Agents</div>
                <div className="text-2xl font-bold text-white mb-2">64 Active</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-xs text-slate-300">All systems operational</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-6 rounded-xl bg-gradient-to-r from-violet-950/40 to-indigo-950/40 border border-violet-500/20 text-left flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white mb-1">Ready to supercharge your engineering velocity?</div>
                <div className="text-xs text-slate-400">Connect your git repository and deploy your first AI agent in under 2 minutes.</div>
              </div>
              <button className="px-4 py-2 rounded-lg bg-white text-slate-900 font-medium text-sm hover:bg-slate-100 transition-colors shrink-0">
                Connect Repository
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
