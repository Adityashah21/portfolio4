import React, { useState, useEffect } from "react";
import { Menu, X, FileDown } from "lucide-react";
import { PROFILE } from "../data/portfolioContent";

interface NavbarProps {
  resumeUrl?: string;
}

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ resumeUrl = "/resume.pdf" }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      // Update active section based on scroll position
      const sectionIds = NAV_ITEMS.map((item) => item.id);
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id;
          }
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = "contact";
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isMenuOpen
          ? "border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Subtle scroll progress hairline */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-px bg-gradient-to-r from-blue-500/70 via-blue-400 to-blue-500/70 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-16 items-center justify-between"
      >
        {/* Minimal brand wordmark */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-xs font-medium text-blue-400 transition-colors group-hover:border-blue-500/40 group-hover:bg-blue-500/10">
            {PROFILE.shortName}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative rounded-md px-3 py-1.5 text-sm transition-colors duration-200 ${
                    isActive
                      ? "text-white font-medium"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 -bottom-[1px] h-px bg-blue-400"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href={resumeUrl}
            download="Aditya_Shah_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white sm:inline-flex"
          >
            <FileDown className="size-3.5 text-blue-400" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
          >
            {isMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation dropdown */}
      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.08] bg-[#09090b]/95 backdrop-blur-xl md:hidden"
        >
          <ul className="container-shell flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-blue-500/10 text-blue-400 font-medium"
                        : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    )}
                  </a>
                </li>
              );
            })}
            <li className="pt-2 mt-1 border-t border-white/[0.06]">
              <a
                href={resumeUrl}
                download="Aditya_Shah_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-zinc-100 hover:border-blue-500/40 hover:bg-blue-500/10"
              >
                <FileDown className="size-4 text-blue-400" />
                <span>Download Resume</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
