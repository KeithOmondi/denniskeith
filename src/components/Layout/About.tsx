// src/components/About.tsx
import React from "react";

export default function About() {
  const metaCards = [
    {
      id: "location",
      icon: "📍",
      label: "Location",
      value: "Nairobi, Kenya",
    },
    {
      id: "availability",
      icon: "💼",
      label: "Availability",
      value: "Open to work",
    },
    {
      id: "work-type",
      icon: "🌐",
      label: "Work Type",
      value: "Remote / On-site",
    },
    {
      id: "education",
      icon: "🎓",
      label: "Education",
      value: "B.Sc. Computer Science",
    },
  ];

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="w-full bg-[#FAFAFA] px-6 py-24 md:px-12 lg:px-24 text-[#0B1528] relative overflow-hidden">
      <div className="mx-auto w-full max-w-7xl relative z-10">
        
        {/* ── MAIN SPLIT RESPONSIVE GRID LAYOUT ── */}
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          
          {/* LEFT SIDE: VISUAL BRANDING CARD COMPONENT */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* Rotating / Floating Accent Badge Badge */}
            <div className="absolute -top-4 -right-4 md:right-4 z-20 bg-[#D9B929] text-[#0B1528] font-black tracking-tight text-xs rounded-full w-20 h-20 flex flex-col items-center justify-center text-center shadow-lg border-4 border-[#FAFAFA] uppercase leading-none">
              <span className="text-base">3+</span>
              <span className="text-[8px] font-bold mt-0.5">Years of<span className="block">Building</span></span>
            </div>

            {/* Premium Deep Blue Portfolio Box Treatment */}
            <div className="w-full max-w-[360px] aspect-[4/5] rounded-2xl bg-gradient-to-b from-[#1E3A8A] via-[#1E293B] to-[#0B1528] p-6 flex flex-col justify-between shadow-xl relative overflow-hidden group">
              
              {/* Profile Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://res.cloudinary.com/dtc6rzefb/image/upload/v1779614452/WhatsApp_Image_2026-05-24_at_12.18.32_jtlwia.jpg" 
                  alt="Dennis Keith" 
                  className="w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay to preserve gradient styling and contrast over the image */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1E3A8A]/40 via-[#1E293B]/60 to-[#0B1528]/90 mix-blend-multiply" />
              </div>

              {/* Subtle background branding watermark lines */}
              <div className="absolute inset-0 opacity-5 flex items-center justify-center select-none pointer-events-none z-0">
                <div className="text-[180px] font-black font-sans tracking-tighter">DK</div>
              </div>
              
              {/* Top Section Monogram watermark */}
              <div className="flex justify-end relative z-10">
                <span className="text-4xl font-black tracking-tighter text-white/10 select-none">DK</span>
              </div>

              {/* Lower Profile Absolute Info Panel Anchor Container */}
              <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-xl p-4 space-y-1 relative z-10 transition-transform duration-300 group-hover:translate-y-[-4px]">
                <h4 className="text-sm font-black text-white tracking-wide">
                  Dennis Keith
                </h4>
                <div className="flex items-center justify-between text-[11px] font-bold text-gray-300">
                  <span>Full-Stack Developer</span>
                  <span className="text-gray-400">Nairobi, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: EDITORIAL RICH CONTENT INFRASTRUCTURE */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Section Tag Badge Indicator Block */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-6 bg-[#1E40AF]" />
                <span className="text-xs font-black uppercase tracking-widest text-gray-400">
                  About Me
                </span>
              </div>
              <h2 className="text-4xl font-black font-serif tracking-tight text-[#0B1528] sm:text-5xl">
                Developer.<span className="block text-[#1E40AF]">Problem Solver.</span>
              </h2>
            </div>

            {/* Text Copy Paragraph Blocks Layout */}
            <div className="space-y-4 text-xs font-semibold leading-relaxed text-gray-600 max-w-2xl">
              <p>
                I'm <strong className="text-[#0B1528] font-black">Dennis Keith</strong> — a Full-Stack Web Developer passionate about turning complex problems into elegant digital experiences. Based in Nairobi, I work with startups, SMEs, and agencies across Africa and beyond to deliver production-ready web products.
              </p>
              <p>
                Whether it's a pixel-perfect frontend, a scalable API, or a cloud-deployed SaaS — I bring precision, speed, and clean code to every project. Open to remote roles, freelance projects, and long-term collaborations.
              </p>
            </div>

            {/* 2x2 Grid Meta Metrics Parameter Specifications Deck */}
            <div className="grid gap-4 sm:grid-cols-2 max-w-2xl">
              {metaCards.map((card) => (
                <div 
                  key={card.id}
                  className="flex items-center gap-4 rounded-xl border border-gray-200/60 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-sm border border-gray-100">
                    {card.icon}
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-black uppercase tracking-wider text-gray-400">
                      {card.label}
                    </span>
                    <span className="block text-xs font-bold text-[#0B1528]">
                      {card.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Call To Action Interactivity Module Node */}
            <div className="pt-2">
              <button
                onClick={handleScrollToContact}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#0B1528] px-8 text-xs font-black text-white shadow-md transition-all hover:bg-[#1E293B] active:scale-[0.98] tracking-wide"
              >
                Let's work together &rarr;
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}