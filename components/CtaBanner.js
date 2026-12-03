function CtaBanner() {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl overflow-hidden glass-panel p-8 sm:p-16 border border-violet-500/30 text-center">
          {/* Animated gradient background mesh inside banner */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-indigo-600/20 to-purple-600/20 animate-pulse pointer-events-none -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[100px] pointer-events-none -z-10" />

          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-500 text-white flex items-center justify-center mx-auto mb-6 shadow-xl shadow-violet-600/30">
              <i data-lucide="sparkles" className="w-8 h-8"></i>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white">
              Ready to experience the future of <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">AI-powered work</span>?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-10">
              Join over 10,000 engineering teams who build faster, smarter, and with absolute confidence.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 font-semibold max-w-md mx-auto">
                🎉 Welcome aboard! Check your inbox for your exclusive onboarding link.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold shadow-xl shadow-violet-600/30 hover:shadow-violet-600/50 hover:-translate-y-0.5 transition-all shrink-0 flex items-center justify-center gap-2"
                >
                  Start Free Trial
                  <i data-lucide="arrow-right" className="w-5 h-5"></i>
                </button>
              </form>
            )}
            <p className="text-xs text-slate-500 mt-4">No credit card required. 14-day free trial on all plans.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
