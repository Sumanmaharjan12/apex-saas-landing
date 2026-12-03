function Showcase() {
  const [activeTab, setActiveTab] = React.useState(0);

  const tabs = [
    {
      title: 'Neural Dashboard',
      subtitle: 'Real-time telemetry and pipeline monitoring',
      icon: 'layout-dashboard',
      stats: ['1,429 req/sec', '99.99% Uptime', '12ms Latency'],
      imageContent: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="text-xs text-slate-400 mb-2">Neural Token Consumption</div>
            <div className="text-3xl font-extrabold text-white mb-4">842,910 <span className="text-xs font-normal text-violet-400">/hr</span></div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>GPT-4 Turbo</span>
                <span>64%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-violet-500 h-full w-[64%] rounded-full" />
              </div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs text-slate-400 mb-2">Active Inference Nodes</div>
              <div className="text-3xl font-extrabold text-white mb-1">128 / 128</div>
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Fully operational cluster
              </div>
            </div>
            <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex justify-between">
              <span>Region: us-east-1</span>
              <span className="text-violet-400 font-semibold">Optimized</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Agent Orchestration',
      subtitle: 'Manage autonomous workflow swarms',
      icon: 'bot',
      stats: ['64 Active Agents', '0.2s Response', 'Zero Errors'],
      imageContent: (
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center">
                <i data-lucide="cpu" className="w-5 h-5"></i>
              </div>
              <div>
                <div className="text-sm font-bold text-white">Agent-Alpha-Refactor</div>
                <div className="text-xs text-slate-400">Executing automated code optimization across 14 microservices</div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-400 font-medium">Running</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-300 space-y-1">
            <div className="text-violet-400">[09:42:01] Analyzing abstract syntax trees...</div>
            <div className="text-slate-400">[09:42:02] Refactored legacy auth middleware in /src/auth.js</div>
            <div className="text-emerald-400">[09:42:03] Pull request generated successfully (#492)</div>
          </div>
        </div>
      )
    },
    {
      title: 'Advanced Analytics',
      subtitle: 'Deep insights into engineering velocity',
      icon: 'line-chart',
      stats: ['+310% Velocity', '4.2x ROI', '98% Accuracy'],
      imageContent: (
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="text-sm font-bold text-white mb-2">Velocity Growth Comparison</div>
          <div className="h-32 flex items-end gap-3 pt-6 border-b border-slate-800 px-2">
            {[40, 55, 48, 70, 85, 95, 110, 140, 180, 240, 310].map((val, idx) => (
              <div key={idx} className="flex-1 bg-violet-600/30 hover:bg-violet-500 rounded-t-lg transition-all duration-300 relative group" style={{ height: `${val / 3.5}%` }}>
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] text-violet-300 opacity-0 group-hover:opacity-100 transition-opacity">+{val}%</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>Month 1</span>
            <span>Month 6</span>
            <span>Month 12 (Projected)</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="showcase" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
            Product Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Designed for <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">Maximum Clarity</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Explore our intuitive interface built for rapid navigation and powerful control.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-3 rounded-2xl font-semibold text-sm transition-all flex items-center gap-2.5 ${
                activeTab === idx
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30 scale-105'
                  : 'glass-panel text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <i data-lucide={tab.icon} className="w-4 h-4"></i>
              {tab.title}
            </button>
          ))}
        </div>

        {/* Active Tab Content Panel */}
        <div className="glass-panel rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 mb-8 border-b border-slate-200 dark:border-slate-800 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{tabs[activeTab].title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{tabs[activeTab].subtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              {tabs[activeTab].stats.map((stat, i) => (
                <span key={i} className="px-3.5 py-1.5 rounded-xl bg-violet-500/10 text-violet-400 text-xs font-semibold">
                  {stat}
                </span>
              ))}
            </div>
          </div>

          <div className="transition-all duration-500">
            {tabs[activeTab].imageContent}
          </div>
        </div>
      </div>
    </section>
  );
}
