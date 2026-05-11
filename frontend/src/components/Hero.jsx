import React, { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";

const codeLines = [
  { k: "name", v: `"${profile.name}"` },
  { k: "role", v: `"${profile.role}"` },
  { k: "location", v: `"Berisso · Argentina"` },
  { k: "experience", v: `"${profile.yearsExperience} years"` },
  { k: "open_to_work", v: "true" },
];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const fullText = profile.role;

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(t);
      }
    }, 55);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute -top-40 -right-32 w-[480px] h-[480px] rounded-full bg-[#39ff14]/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left side */}
        <div className="lg:col-span-7 fade-up">
          <p
            data-testid="hero-greeting"
            className="font-mono text-sm text-[#39ff14] mb-6 flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#39ff14] pulse-dot" />
            $ whoami
          </p>

          <h1
            data-testid="hero-name"
            className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold text-[#e6f1e6] leading-[1.05] tracking-tight"
          >
            Carlos Alberto
            <br />
            <span className="text-[#39ff14] neon-glow">Catacora</span>
            <span className="text-[#39ff14]">_</span>
          </h1>

          <h2
            data-testid="hero-role"
            className="font-mono mt-6 text-lg sm:text-xl text-[#9ab09a] min-h-[1.6em]"
          >
            <span className="text-[#39ff14]">&gt;</span> {typed}
            <span className="cursor-blink" />
          </h2>

          <p
            data-testid="hero-summary"
            className="mt-8 max-w-2xl text-base text-[#9ab09a] leading-relaxed"
          >
            {profile.summary}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              data-testid="hero-cta-contact"
              className="group inline-flex items-center gap-2 font-mono text-sm px-6 py-3 bg-[#39ff14] text-black font-semibold rounded-sm hover:bg-[#2cd60f] transition-all neon-border-glow"
            >
              get_in_touch()
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#experience"
              data-testid="hero-cta-experience"
              className="inline-flex items-center gap-2 font-mono text-sm px-6 py-3 border border-[#2a3a2a] text-[#e6f1e6] rounded-sm hover:border-[#39ff14] hover:text-[#39ff14] transition-colors"
            >
              view_experience()
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-[#9ab09a]">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-linkedin"
              aria-label="LinkedIn"
              className="hover:text-[#39ff14] transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              data-testid="hero-email"
              aria-label="Email"
              className="hover:text-[#39ff14] transition-colors"
            >
              <Mail size={20} />
            </a>
            <span className="hidden sm:flex items-center gap-2 text-xs font-mono">
              <MapPin size={14} /> {profile.location}
            </span>
          </div>
        </div>

        {/* Right: terminal card */}
        <div className="lg:col-span-5 fade-up" style={{ animationDelay: "0.2s" }}>
          <div
            data-testid="hero-terminal"
            className="rounded-lg border border-[#1f2a1f] bg-[#0f1610]/90 backdrop-blur-md shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f2a1f] bg-[#0a0f0a]/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#39ff14]" />
              </div>
              <span className="font-mono text-xs text-[#6a7a6a]">~/profile.json</span>
              <span className="w-12" />
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed">
              <div className="text-[#6a7a6a]">{`{`}</div>
              {codeLines.map((line, idx) => (
                <div key={line.k} className="pl-5 flex flex-wrap">
                  <span className="text-[#39ff14]">"{line.k}"</span>
                  <span className="text-[#9ab09a]">:&nbsp;</span>
                  <span className={line.v === "true" ? "text-[#ffbd2e]" : "text-[#e6f1e6]"}>
                    {line.v}
                  </span>
                  {idx < codeLines.length - 1 && <span className="text-[#9ab09a]">,</span>}
                </div>
              ))}
              <div className="text-[#6a7a6a]">{`}`}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
