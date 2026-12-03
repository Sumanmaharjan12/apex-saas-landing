function Footer() {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-slate-100 dark:bg-navy-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-16 border-b border-slate-200 dark:border-slate-800/80">
          {/* Brand Info & Newsletter */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/30">
                <i data-lucide="hexagon" className="w-6 h-6"></i>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                VortexAI
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 max-w-sm leading-relaxed">
              Empowering forward-thinking companies with AI-driven workflows, real-time analytics, and futuristic automation.
            </p>

            <div className="max-w-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                Subscribe to our newsletter
              </p>
              {subscribed ? (
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs font-medium">
                  ✨ Thanks for subscribing to VortexAI updates!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium text-xs transition-colors shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#features" className="hover:text-violet-600 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-violet-600 transition-colors">How It Works</a></li>
              <li><a href="#showcase" className="hover:text-violet-600 transition-colors">Showcase</a></li>
              <li><a href="#pricing" className="hover:text-violet-600 transition-colors">Pricing</a></li>
              <li><a href="#faq" className="hover:text-violet-600 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Resources</h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-violet-600 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Neural Models</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Status</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-violet-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Careers <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-violet-500/10 text-violet-500 font-semibold">We're hiring</span></a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} VortexAI Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" aria-label="Twitter" className="p-2 rounded-xl bg-slate-200 dark:bg-slate-900 hover:text-violet-500 transition-colors">
              <i data-lucide="twitter" className="w-4 h-4"></i>
            </a>
            <a href="#" aria-label="GitHub" className="p-2 rounded-xl bg-slate-200 dark:bg-slate-900 hover:text-violet-500 transition-colors">
              <i data-lucide="github" className="w-4 h-4"></i>
            </a>
            <a href="#" aria-label="Discord" className="p-2 rounded-xl bg-slate-200 dark:bg-slate-900 hover:text-violet-500 transition-colors">
              <i data-lucide="message-square" className="w-4 h-4"></i>
            </a>
            <a href="#" aria-label="LinkedIn" className="p-2 rounded-xl bg-slate-200 dark:bg-slate-900 hover:text-violet-500 transition-colors">
              <i data-lucide="linkedin" className="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
