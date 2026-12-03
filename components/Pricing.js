function Pricing() {
  const [isAnnual, setIsAnnual] = React.useState(true);

  const plans = [
    {
      name: 'Starter',
      desc: 'Perfect for individual developers and small personal projects.',
      monthly: 29,
      annual: 24,
      features: ['Up to 3 Team Members', '100k API Tokens /mo', 'Standard Neural Models', 'Community Support', 'Basic Analytics Dashboard'],
      popular: false
    },
    {
      name: 'Pro',
      desc: 'Ideal for growing engineering teams scaling fast.',
      monthly: 89,
      annual: 74,
      features: ['Up to 15 Team Members', '2M API Tokens /mo', 'Advanced GPT-4 & Custom Models', 'Priority 24/7 Support', 'Real-time Autonomous Agents', 'Advanced Git Integration'],
      popular: true
    },
    {
      name: 'Enterprise',
      desc: 'Maximum security and dedicated custom infrastructure.',
      monthly: 249,
      annual: 199,
      features: ['Unlimited Team Members', 'Unlimited Token Allowance', 'Custom Fine-Trained LLMs', 'Dedicated Account Manager', 'Custom SLA & Security Audit', 'On-Premise Deployment Option'],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-100/50 dark:bg-navy-900/30 border-y border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Plans Built For <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">Every Scale</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
            Simple, predictable pricing with no hidden fees. Upgrade or downgrade anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-xl glass-panel">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${!isAnnual ? 'bg-violet-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400'}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${isAnnual ? 'bg-violet-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400'}`}
            >
              Yearly Billing
              <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`glass-panel rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-2 ${plan.popular ? 'border-violet-500 shadow-2xl shadow-violet-500/20 bg-gradient-to-b from-violet-950/20 to-transparent' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-lg">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white">
                    ${isAnnual ? plan.annual : plan.monthly}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-sm">/month</span>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <i data-lucide="check" className="w-4 h-4 text-violet-500 shrink-0"></i>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#"
                className={`w-full py-4 rounded-xl font-semibold text-center transition-all shadow-lg ${plan.popular ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/30' : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white'}`}
              >
                Choose {plan.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
