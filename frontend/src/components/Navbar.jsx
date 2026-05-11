import React, { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const links = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#skills", label: "skills" },
  { href: "#education", label: "education" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[#0a0f0a]/80 border-b border-[#1f2a1f]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#hero"
          data-testid="logo-link"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-[#e6f1e6] hover:text-[#39ff14] transition-colors"
        >
          <Terminal size={18} className="text-[#39ff14]" />
          <span>catacora<span className="text-[#39ff14]">.dev</span></span>
        </a>

        <nav className="hidden md:flex items-center gap-7 font-mono text-sm">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label}`}
              className="link-neon text-[#9ab09a] hover:text-[#39ff14]"
            >
              <span className="text-[#39ff14] mr-1">0{i + 1}.</span>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          data-testid="navbar-cta"
          className="hidden md:inline-flex font-mono text-xs px-4 py-2 border border-[#39ff14]/60 text-[#39ff14] hover:bg-[#39ff14]/10 transition-colors rounded-sm"
        >
          contact_me()
        </a>

        <button
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
          className="md:hidden text-[#e6f1e6] hover:text-[#39ff14] transition-colors"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden border-t border-[#1f2a1f] bg-[#0a0f0a]/95 backdrop-blur-md"
        >
          <nav className="flex flex-col px-6 py-4 gap-4 font-mono text-sm">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-link-${l.label}`}
                className="text-[#9ab09a] hover:text-[#39ff14] transition-colors"
              >
                <span className="text-[#39ff14] mr-2">0{i + 1}.</span>
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              data-testid="mobile-cta"
              className="mt-2 inline-flex w-fit font-mono text-xs px-4 py-2 border border-[#39ff14]/60 text-[#39ff14] rounded-sm"
            >
              contact_me()
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
