import React from "react";
import SectionHeading from "./SectionHeading";
import { Mail, Phone, Linkedin, MapPin, Send, Copy, Check } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Contact() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      console.error(e);
    }
  };

  const items = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      testId: "contact-email",
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      testId: "contact-phone",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "carlos-alberto-catacora",
      href: profile.linkedin,
      testId: "contact-linkedin",
      external: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      testId: "contact-location",
    },
  ];

  return (
    <section id="contact" data-testid="contact-section" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          index="05"
          title="Contact"
          subtitle="¿Tienes un proyecto interesante o una oportunidad? Me encantaría conversar."
          testId="contact-heading"
        />

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: terminal-style call */}
          <div
            data-testid="contact-terminal"
            className="lg:col-span-3 rounded-lg border border-[#1f2a1f] bg-[#0f1610]/90 overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1f2a1f] bg-[#0a0f0a]/80">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#39ff14]" />
              <span className="ml-2 font-mono text-xs text-[#6a7a6a]">~/contact.sh</span>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed">
              <p className="text-[#6a7a6a]"># Send a message</p>
              <p className="mt-3">
                <span className="text-[#39ff14]">$ echo</span>{" "}
                <span className="text-[#e6f1e6]">
                  "Hola Carlos, me gustaría conectarme contigo"
                </span>
              </p>
              <p className="mt-2">
                <span className="text-[#39ff14]">$ mail</span>{" "}
                <span className="text-[#9ab09a]">-s</span>{" "}
                <span className="text-[#e6f1e6]">"Oportunidad"</span>{" "}
                <span className="text-[#39ff14]">{profile.email}</span>
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  data-testid="contact-cta-email"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#39ff14] text-black font-semibold text-xs rounded-sm hover:bg-[#2cd60f] transition-colors neon-border-glow"
                >
                  <Send size={14} />
                  send_email()
                </a>
                <button
                  onClick={copyEmail}
                  data-testid="contact-copy-email"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#2a3a2a] text-[#e6f1e6] text-xs rounded-sm hover:border-[#39ff14] hover:text-[#39ff14] transition-colors"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "copied!" : "copy_email()"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: list */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((it) => {
              const Icon = it.icon;
              const content = (
                <div className="flex items-center gap-4 p-4 tech-card rounded-md group">
                  <span className="w-10 h-10 rounded-sm flex items-center justify-center bg-[#39ff14]/10 border border-[#39ff14]/30 shrink-0">
                    <Icon size={16} className="text-[#39ff14]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#6a7a6a] uppercase tracking-wide">
                      {it.label}
                    </p>
                    <p className="font-mono text-sm text-[#e6f1e6] truncate group-hover:text-[#39ff14] transition-colors">
                      {it.value}
                    </p>
                  </div>
                </div>
              );
              return it.href ? (
                <a
                  key={it.label}
                  href={it.href}
                  target={it.external ? "_blank" : undefined}
                  rel={it.external ? "noopener noreferrer" : undefined}
                  data-testid={it.testId}
                >
                  {content}
                </a>
              ) : (
                <div key={it.label} data-testid={it.testId}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
