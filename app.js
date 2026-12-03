function App() {
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [cursorPos, setCursorPos] = React.useState({ x: -500, y: -500 });

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  React.useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 relative selection:bg-violet-500 selection:text-white">
      {/* Custom Mouse Glow Cursor */}
      <div 
        className="cursor-glow"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      {/* Sticky Navbar */}
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <HowItWorks />
        <Showcase />
        <Stats />
        <Testimonials />
        <SuccessStories />
        <Pricing />
        <FAQ />
        <CtaBanner />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
