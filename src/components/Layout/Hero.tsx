// src/components/Hero.tsx


export default function Hero() {
  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-76px)] w-full overflow-hidden bg-[#FAFAFA] px-4 py-12 md:px-12 lg:px-24 flex items-center">
      {/* ── ENGINEERING GRID BACKGROUND BACKGROUND LAYER ────────────────── */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #E2E8F0 1px, transparent 1px),
            linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Subtle background radial ambient glow to enhance premium aesthetic */}
      <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />

      {/* ── HERO RESPONSIVE GRID LAYOUT CONTAINER ──────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl grid gap-12 lg:grid-cols-12 lg:items-center">
        
        {/* LEFT COLUMN: HERO TYPOGRAPHY & CALLS TO ACTION */}
        <div className="space-y-6 lg:col-span-7">
          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/60 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for work & freelance
          </div>

          {/* Heading Stack with strict font weighting and tone matching */}
          <h1 className="text-4xl font-black tracking-tight font-serif text-[#0F172A] sm:text-5xl md:text-6xl lg:leading-[1.1]">
            <span className="block">Building the</span>
            <span className="block bg-gradient-to-r from-[#1E3A8A] via-[#0284C7] to-[#1E40AF] bg-clip-text text-transparent">
              Web of
            </span>
            <span className="block text-[#D9B929]">Tomorrow.</span>
          </h1>

          {/* Professional Context Intro Paragraph */}
          <p className="max-w-xl text-base font-medium leading-relaxed text-gray-500 md:text-lg">
            Full-stack developer based in Nairobi, Kenya. I design and build fast, 
            accessible, and visually exceptional digital products — from concept to deployment.
          </p>

          {/* Call To Action Buttons Deck */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleScrollToProjects}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0B1528] px-7 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition-all hover:bg-[#16253F] hover:shadow-xl active:scale-[0.98]"
            >
              View my work
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            
            <a
              href="/Dennis_Keith_CV_Template.pdf"
              download
              className="inline-flex h-12 items-center justify-center rounded-full border border-gray-300 bg-white px-7 text-sm font-bold text-gray-700 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98]"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: PREMIUM USER ARCHITECTURE IDENTITY CARD */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[390px] rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-md">
            
            {/* Profile Summary Header Header */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0B1528] text-2xl font-black tracking-tighter text-white shadow-inner">
                DK
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#0F172A]">Dennis Keith</h2>
              <p className="text-xs font-semibold text-gray-400 mt-1">
                Full-Stack Web Developer <span className="text-gray-300 mx-1">•</span> Nairobi, KE
              </p>
            </div>

            {/* Metrics Breakdown Grid Matrix */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-gray-50/80 p-3 text-center border border-gray-100/40">
                <span className="block text-xl font-black text-[#0B1528]">20+</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-0.5 block">Projects</span>
              </div>
              <div className="rounded-xl bg-gray-50/80 p-3 text-center border border-gray-100/40">
                <span className="block text-xl font-black text-[#0B1528]">3+</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-0.5 block">Years exp.</span>
              </div>
              <div className="rounded-xl bg-gray-50/80 p-3 text-center border border-gray-100/40">
                <span className="block text-xl font-black text-[#0B1528]">15+</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-0.5 block">Clients</span>
              </div>
            </div>

            {/* Open-Source Social Matrix Asset Link Handles */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <a href="https://github.com/KeithOmondi" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-xs font-bold text-gray-400 transition-colors hover:border-gray-400 hover:text-gray-700">
                GH
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-xs font-bold text-gray-400 transition-colors hover:border-gray-400 hover:text-gray-700">
                LI
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-xs font-bold text-gray-400 transition-colors hover:border-gray-400 hover:text-gray-700">
                TW
              </a>
              <a href="mailto:dennis@example.com" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-xs font-bold text-gray-400 transition-colors hover:border-gray-400 hover:text-gray-700">
                @
              </a>
            </div>

          </div>
        </div>

      </div>

      {/* ── ABSOLUTE SCROLL INDICATOR FOOTER COMPONENT ────────────────────── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none hidden md:flex">
        <div className="h-8 w-[1px] bg-gradient-to-b from-gray-300 via-gray-300 to-transparent" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Scroll</span>
      </div>
    </section>
  );
}