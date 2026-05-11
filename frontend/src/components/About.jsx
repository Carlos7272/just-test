import React from "react";
import SectionHeading from "./SectionHeading";
import { Code2, Layers, Server, Cpu } from "lucide-react";

const highlights = [
  {
    icon: Server,
    title: "Java & Spring Ecosystem",
    description:
      "Dominio de Java desde la versión 5 hasta 21, Spring Boot, Spring Batch y diseño de microservicios para entornos bancarios y financieros.",
  },
  {
    icon: Layers,
    title: "Full Stack Mindset",
    description:
      "Backend sólido con APIs REST y frontend moderno con React 18, Node.js, NestJS. Integraciones end-to-end y atención a la calidad de UX.",
  },
  {
    icon: Cpu,
    title: "Microservicios & DevOps",
    description:
      "Arquitecturas distribuidas con Docker, Openshift, Kafka y pipelines CI/CD. Migraciones de stack y reingeniería de legacy.",
  },
  {
    icon: Code2,
    title: "Quality First",
    description:
      "TDD, cobertura sobre 80% con JUnit y Karate, mentoring técnico y revisión de código como referente de proyecto.",
  },
];

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          index="01"
          title="About"
          subtitle="Más de una década construyendo software de misión crítica para bancos, fintechs y empresas líderes."
          testId="about-heading"
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3 space-y-5 text-[#9ab09a] text-base leading-relaxed">
            <p data-testid="about-paragraph-1">
              Soy <span className="text-[#e6f1e6] font-medium">Carlos Catacora</span>,
              desarrollador <span className="text-[#39ff14]">Java Full Stack</span> con
              base en La Plata, Argentina. Mi carrera ha estado enfocada en construir
              soluciones backend resilientes y experiencias frontend modernas dentro del
              ecosistema Java/Spring.
            </p>
            <p data-testid="about-paragraph-2">
              He liderado proyectos críticos como{" "}
              <span className="text-[#e6f1e6]">Administrador de Excesos</span> en{" "}
              <span className="text-[#39ff14]">IBM</span> para Banco Galicia, donde
              actué como referente técnico definiendo arquitectura y mentoreando al
              equipo. Antes, trabajé en{" "}
              <span className="text-[#39ff14]">Prisma Medios de Pago</span> en sistemas
              de biometría dactilar para autorización de transacciones.
            </p>
            <p data-testid="about-paragraph-3">
              Me apasiona la calidad del software: TDD, alta cobertura de tests,
              migraciones tecnológicas limpias y compartir conocimiento. Disfruto
              acompañar a equipos a evolucionar sistemas legacy hacia arquitecturas
              modernas basadas en microservicios.
            </p>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  data-testid={`about-highlight-${i}`}
                  className="tech-card rounded-md p-5"
                >
                  <Icon size={20} className="text-[#39ff14] mb-3" />
                  <h3 className="font-mono text-sm font-semibold text-[#e6f1e6] mb-2">
                    {h.title}
                  </h3>
                  <p className="text-xs text-[#9ab09a] leading-relaxed">
                    {h.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
