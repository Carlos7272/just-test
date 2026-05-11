import React from "react";
import { Linkedin, Mail, Heart } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="footer"
      className="border-t border-[#1f2a1f] py-10"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[#6a7a6a]">
          © {year} {profile.name}. <span className="text-[#39ff14]">Built</span> with{" "}
          <Heart size={11} className="inline text-[#39ff14] -mt-0.5" /> React & Tailwind.
        </p>
        <div className="flex items-center gap-5 text-[#9ab09a]">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-linkedin"
            aria-label="LinkedIn"
            className="hover:text-[#39ff14] transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            data-testid="footer-email"
            aria-label="Email"
            className="hover:text-[#39ff14] transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
