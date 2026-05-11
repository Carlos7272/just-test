import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { Briefcase, ChevronDown, ChevronUp } from "lucide-react";
import { experience } from "../data/portfolio";

export default function Experience() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? experience : experience.slice(0, 5);

  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="py-24 lg:py-32 bg-[#0c130c]/40"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          index="02"
          title="Experience"
          subtitle="14+ años desarrollando software para banca, pagos y empresas de tecnología."
          testId="experience-heading"
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Timeline line */}
          <div className="absolute left-1.5 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#39ff14]/50 via-[#2a3a2a] to-transparent" />

          {visible.map((job, i) => (
            <article
              key={`${job.company}-${i}`}
              data-testid={`experience-item-${i}`}
              className="relative mb-10 last:mb-0"
            >
              {/* Dot */}
              <span className="absolute -left-[26px] sm:-left-[40px] top-1.5 w-3 h-3 rounded-full bg-[#39ff14] ring-4 ring-[#0a0f0a] pulse-dot" />

              <div className="tech-card rounded-md p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3
                    data-testid={`experience-role-${i}`}
                    className="font-mono text-base sm:text-lg font-semibold text-[#e6f1e6]"
                  >
                    {job.role}{" "}
                    <span className="text-[#39ff14]">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-[#9ab09a] whitespace-nowrap">
                    {job.period}
                  </span>
                </div>

                {job.client && (
                  <p className="font-mono text-xs text-[#6a7a6a] mb-3 flex items-center gap-2">
                    <Briefcase size={12} />
                    {job.client}
                  </p>
                )}

                <p className="text-sm text-[#9ab09a] leading-relaxed mb-4">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-sm bg-[#39ff14]/8 border border-[#39ff14]/25 text-[#39ff14]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {experience.length > 5 && (
          <div className="text-center mt-6">
            <button
              data-testid="experience-toggle"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 font-mono text-sm px-5 py-2.5 border border-[#2a3a2a] text-[#e6f1e6] hover:border-[#39ff14] hover:text-[#39ff14] rounded-sm transition-colors"
            >
              {showAll ? "show_less()" : `show_all(${experience.length})`}
              {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
