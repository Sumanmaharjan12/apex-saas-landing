function SuccessStories() {
  const [activeStory, setActiveStory] = React.useState(0);
  const [fade, setFade] = React.useState(true);

  const stories = [
    {
      company: "CloudScale Global",
      metric: "450% ROI",
      title: "Accelerating cloud infrastructure migration using autonomous pipelines",
      excerpt: "By implementing VortexAI agents across our entire CI/CD pipeline, our deployment frequency jumped from weekly to multiple times a day with zero regressions.",
      author: "David Miller",
      role: "Head of Infrastructure",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
    },
    {
      company: "FinTech Secure",
      metric: "99.99% Uptime",
      title: "Automated security auditing and vulnerability mitigation at scale",
      excerpt: "Compliance audits that used to take weeks now run continuously in real-time. VortexAI detects anomalous code patterns before they hit any staging branch.",
      author: "Sophia Chen",
      role: "Chief Information Security Officer",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800"
    },
    {
      company: "NexGen Health",
      metric: "3x Velocity",
      title: "Streamlining patient data processing pipelines with neural workflows",
      excerpt: "The sub-millisecond sync and deep codebase understanding enabled our developers to build HIPAA-compliant features in a fraction of the usual timeline.",
      author: "Dr. Marcus Thorne",
      role: "VP of Digital Health",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800"
    }
  ];

  const handleSelect = (idx) => {
    if (idx === activeStory) return;
    setFade(false);
    setTimeout(() => {
      setActiveStory(idx);
      setFade(true);
    }, 250);
  };

  const current = stories[activeStory];

  return (
    <section className="py-24 relative bg-slate-100/50 dark:bg-navy-900/30 border-y border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Success Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Proven Results at <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">Enterprise Scale</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            See how industry leaders achieve unprecedented efficiency and breakthrough velocity with VortexAI.
          </p>
        </div>

        {/* Story Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {stories.map((story, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`px-5 py-3 rounded-2xl font-semibold text-sm transition-all flex items-center gap-2 ${
                activeStory === idx
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30 scale-105'
                  : 'glass-panel text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <span>{story.company}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${activeStory === idx ? 'bg-white/20 text-white' : 'bg-violet-500/10 text-violet-500'}`}>
                {story.metric}
              </span>
            </button>
          ))}
        </div>

        {/* Main Content Card with Smooth Fade/Scale Transition */}
        <div className={`glass-panel rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-200 dark:border-slate-800 transition-all duration-300 transform ${fade ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
                {current.metric} Growth Achieved
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {current.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                "{current.excerpt}"
              </p>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-base">{current.author}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{current.role} &bull; {current.company}</div>
                </div>
                <button 
                  onClick={() => handleSelect((activeStory + 1) % stories.length)}
                  className="p-3 rounded-xl bg-violet-600/10 hover:bg-violet-600/20 text-violet-500 transition-colors flex items-center gap-2 text-sm font-semibold"
                >
                  Next Story
                  <i data-lucide="arrow-right" className="w-4 h-4"></i>
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl group h-80">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
              <img
                src={current.image}
                alt={current.company}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between text-white">
                <div>
                  <div className="text-xs text-violet-300 font-mono uppercase tracking-wider">Featured Partner</div>
                  <div className="text-xl font-bold">{current.company}</div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-lg">
                  <i data-lucide="shield-check" className="w-6 h-6"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
