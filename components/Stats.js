function Stats() {
  const [inView, setInView] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <section ref={ref} className="py-20 bg-slate-100/50 dark:bg-navy-900/30 border-y border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="glass-panel rounded-2xl p-6">
            <div className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent mb-2">
              {inView ? '99.99%' : '0%'}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Uptime SLA</div>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <div className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent mb-2">
              {inView ? '10M+' : '0'}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Daily API Calls</div>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <div className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent mb-2">
              {inView ? '300%' : '0%'}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Velocity Boost</div>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <div className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent mb-2">
              {inView ? '24/7' : '0'}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Autonomous Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
