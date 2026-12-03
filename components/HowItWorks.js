function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Connect Your Workspace',
      desc: 'Link your Git repository, Slack, and cloud infrastructure with secure one-click OAuth authentication.',
      icon: 'git-branch'
    },
    {
      num: '02',
      title: 'Train Neural Models',
      desc: 'Our system ingests your codebase and documentation to build a customized, highly contextual neural index.',
      icon: 'database'
    },
    {
      num: '03',
      title: 'Deploy Autonomous Agents',
      desc: 'Set your team objectives, review AI-generated pull requests, and let autonomous workflows execute routine tasks.',
      icon: 'play-circle'
    },
    {
      num: '04',
      title: 'Scale & Optimize',
      desc: 'Monitor real-time performance analytics and watch your development velocity increase by up to 300%.',
      icon: 'trending-up'
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-100/50 dark:bg-navy-900/30 border-y border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Seamless Workflow
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            How <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">VortexAI</span> Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Get up and running in less than 5 minutes with our frictionless onboarding pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600/50 via-indigo-500/50 to-violet-600/50 -translate-y-12 z-0" />

          {steps.map((step, idx) => (
            <div key={idx} className="glass-panel rounded-3xl p-6 relative z-10 flex flex-col items-center text-center group hover:border-violet-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-500 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-violet-600/30 mb-6 group-hover:scale-110 transition-transform">
                <i data-lucide={step.icon} className="w-8 h-8"></i>
              </div>
              <span className="text-xs font-mono font-bold text-violet-500 mb-2">STEP {step.num}</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
