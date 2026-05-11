import React from "react";
import SectionHeading from "./SectionHeading";
import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      data-testid="education-section"
      className="py-24 lg:py-32 bg-[#0c130c]/40"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          index="04"
          title="Education"
          subtitle="Formación académica continua en paralelo a la trayectoria profesional."
          testId="education-heading"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((ed, i) => (
            <article
              key={ed.institution}
              data-testid={`education-item-${i}`}
              className="tech-card rounded-md p-6"
            >
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-sm flex items-center justify-center bg-[#39ff14]/10 border border-[#39ff14]/30 shrink-0">
                  <GraduationCap size={20} className="text-[#39ff14]" />
                </span>
                <div className="flex-1">
                  <h3 className="font-mono text-base font-semibold text-[#e6f1e6]">
                    {ed.degree}
                  </h3>
                  <p className="text-sm text-[#39ff14] font-mono mt-1">
                    {ed.institution}
                  </p>
                  <p className="text-xs font-mono text-[#6a7a6a] mt-1 mb-3">
                    {ed.period}
                  </p>
                  <p className="text-sm text-[#9ab09a] leading-relaxed">
                    {ed.detail}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
