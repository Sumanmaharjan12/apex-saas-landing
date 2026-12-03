function Testimonials() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const testimonials = [
    {
      quote: "VortexAI transformed how our entire engineering team ships code. We cut our release cycle time in half within the first month.",
      author: "Sarah Jenkins",
      role: "VP of Engineering at Acme Corp",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
    },
    {
      quote: "The autonomous neural agents catch bugs before our staging pipeline even runs. Absolute game-changer for high-velocity teams.",
      author: "Marcus Vance",
      role: "CTO at Quantum Labs",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      quote: "Incredible developer experience and instant support. The analytics dashboards give us complete clarity into model latency.",
      author: "Elena Rostova",
      role: "Lead Architect at Stellar",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold uppercase tracking-wider mb-4">
          Loved by Engineers
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-16">
          What Our <span className="bg-gradient-to-r from-violet-600 to-indigo-400 bg-clip-text text-transparent">Leaders Say</span>
        </h2>

        <div className="glass-panel rounded-3xl p-8 sm:p-12 relative shadow-2xl">
          <div className="flex justify-center mb-6 text-violet-500 gap-1">
            {[...Array(5)].map((_, i) => (
              <i key={i} data-lucide="star" className="w-5 h-5 fill-violet-500"></i>
            ))}
          </div>
          <p className="text-xl sm:text-2xl font-medium text-slate-800 dark:text-slate-100 mb-8 leading-relaxed">
            "{testimonials[currentIndex].quote}"
          </p>
          <div className="flex items-center justify-center gap-4">
            <img
              src={testimonials[currentIndex].avatar}
              alt={testimonials[currentIndex].author}
              className="w-14 h-14 rounded-full object-cover border-2 border-violet-500"
            />
            <div className="text-left">
              <div className="font-bold text-slate-900 dark:text-white">
                {testimonials[currentIndex].author}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {testimonials[currentIndex].role}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all ${currentIndex === idx ? 'bg-violet-600 w-8' : 'bg-slate-300 dark:bg-slate-700'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
