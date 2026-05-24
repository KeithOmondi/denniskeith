// src/components/Header.tsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavItem {
  label: string;
  href: string;
  isAnchor: boolean;
}

const NAVIGATION_LINKS: NavItem[] = [
  { label: "Projects", href: "#projects", isAnchor: true },
  { label: "Skills", href: "#skills", isAnchor: true },
  { label: "About", href: "#about", isAnchor: true },
  { label: "Contact", href: "#contact", isAnchor: true },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Add subtle border/shadow styling state upon user page scrolling sequences
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Structural routine logic to coordinate section element viewport positioning
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (item.isAnchor && location.pathname === "/") {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      const targetId = item.href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        // Update browser address bar without breaking framework single page state
        window.history.pushState(null, "", item.href);
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-gray-200/60 bg-white/80 backdrop-blur-md shadow-sm"
          : "bg-[#FAFAFA]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 md:px-12 lg:px-24">
        
        {/* LOGO IDENTITY MARKER */}
        <Link
          to="/"
          className="text-xl font-black tracking-tighter text-[#0B1528] transition-opacity hover:opacity-90"
        >
          Dennis<span className="text-[#1E40AF]">Keith</span>
        </Link>

        {/* DESKTOP ROUTER ACTION LINKS */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAVIGATION_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className="text-sm font-semibold text-gray-500 transition-colors hover:text-[#0B1528]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* PREMIUM DESKTOP CTA TRIGGER */}
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, { label: "Contact", href: "#contact", isAnchor: true })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#0B1528] px-5 text-xs font-bold text-white transition-all hover:bg-[#16253F] active:scale-[0.98]"
          >
            Hire me
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* MOBILE INTERACTIVE Hamburger CONTROL DRAWER BUTTON */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-600 transition-colors hover:bg-gray-50 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ── MOBILE SLIDEOUT DRAWER LAYOUT OVERLAY ────────────────────────── */}
      {isMobileMenuOpen && (
        <div className="border-b border-gray-200 bg-white px-6 py-6 shadow-xl animate-fade-in md:hidden">
          <nav className="flex flex-col gap-4">
            {NAVIGATION_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="rounded-lg py-2 text-sm font-bold text-gray-600 transition-colors hover:text-[#0B1528]"
              >
                {item.label}
              </a>
            ))}
            <hr className="my-2 border-gray-100" />
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, { label: "Contact", href: "#contact", isAnchor: true })}
              className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#0B1528] text-sm font-bold text-white shadow-md active:scale-[0.99]"
            >
              Hire me
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}