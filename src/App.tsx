function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-8 py-12" style={{ background: 'linear-gradient(135deg, #1b2826 0%, #2d3e3a 50%, #1b2826 100%)' }}>
      <nav className="w-full text-center mb-8">
        <span className="text-white/70 text-2xl md:text-3xl font-semibold">OTHMANE MIMOUNI</span>
      </nav>
      <div className="text-center max-w-2xl flex-1 flex flex-col justify-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight">
          WRONG PLACE, RIGHT PERSON.
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 font-light">
          Looks like you've found an old address.<br />
          My portfolio has moved somewhere new. The work continues there.
        </p>
        <div className="space-y-4">
          <a
            href="https://www.mimouni.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-2xl md:text-3xl text-white font-semibold hover:text-white/80 transition-colors animate-pulse"
          >
            FIND MY NEW HOME →
          </a>
        </div>
      </div>
      <footer className="w-full mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center text-white/70 text-sm">
          <span>©2026 MIMOUNI.CO. All rights reserved.</span>
          <a
            href="https://www.mimouni.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            WWW.MIMOUNI.CO
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;