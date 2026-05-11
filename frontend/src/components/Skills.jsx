import React from "react";
import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolio";
import { Server, Layout, Wrench, TestTube, Database, Users } from "lucide-react";

const groups = [
  { key: "backend", title: "Backend", icon: Server },
  { key: "frontend", title: "Frontend", icon: Layout },
  { key: "devops", title: "DevOps & Tools", icon: Wrench },
  { key: "testing", title: "Testing", icon: TestTube },
  { key: "databases", title: "Databases", icon: Database },
  { key: "soft", title: "Soft Skills", icon: Users },
];

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          index="03"
          title="Skills"
          subtitle="Stack técnico construido sobre años de proyectos reales en producción."
          testId="skills-heading"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g, gi) => {
            const Icon = g.icon;
            return (
              <div
                key={g.key}
                data-testid={`skill-group-${g.key}`}
                className="tech-card rounded-md p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-9 h-9 rounded-sm flex items-center justify-center bg-[#39ff14]/10 border border-[#39ff14]/30">
                    <Icon size={16} className="text-[#39ff14]" />
                  </span>
                  <h3 className="font-mono text-sm font-semibold text-[#e6f1e6]">
                    <span className="text-[#39ff14]">$</span> {g.title.toLowerCase().replace(/\s/g, "_")}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {skills[g.key].map((s, i) => (
                    <li
                      key={s}
                      data-testid={`skill-${g.key}-${i}`}
                      className="font-mono text-sm text-[#9ab09a] flex items-center gap-2"
                    >
                      <span className="text-[#39ff14] text-xs">▸</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
