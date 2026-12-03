function FAQ() {
  const [openIdx, setOpenIdx] = React.useState(0);

  const faqs = [
    {
      q: 'How does VortexAI integrate with my existing codebase?',
      a: 'VortexAI connects seamlessly via secure OAuth to GitHub, GitLab, and Bitbucket. Our indexing engine parses your repositories in minutes without storing sensitive source code permanently.'
    },
    {
      q: 'Is my company data secure and private?',
      a: 'Absolutely. We adhere to strict SOC2 Type II and GDPR compliance standards. Your code and proprietary data are never used to train public foundational models.'
    },
    {
      q: 'Can I customize the autonomous AI agents?',
      a: 'Yes! You can define custom system prompts, approval gates, specific testing suites, and webhook integrations for each agent pipeline.'
    },
    {
      q: 'What is the difference between Pro and Enterprise tiers?',
      a: 'The Pro tier is designed for growing teams needing advanced speed and agent limits. Enterprise offers dedicated VPC deployment, custom SSO, 99.99% uptime SLA, and 24/7 dedicated support.'
    },
    {
      q: 'How does the 14-day free trial work?',
      a: 'You get full access to all Pro features for 14 days with no credit card required. If you decide not to upgrade, your account simply downgrades to the free tier.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-100/50 dark:bg-navy-900/30 border-y border-slate-200 dark:border-slate-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Got Questions?
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Frequently Asked <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Everything you need to know about the product, billing, security, and integration.
          </p>
        </div>

        <div className="space-">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl mb-4 overflow-hidden border border-slate-200 dark:border-slate-800 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-lg text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <div className={`w-8 h-8 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-violet-600 text-white' : ''}`}>
                    <i data-lucide="chevron-down" className="w-5 h-5"></i>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 text-base leading-relaxed animate-in fade-in duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
