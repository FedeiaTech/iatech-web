"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ExternalLink, Cpu, Workflow, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const PROJECTS = [
  {
    id: "sprite-lab",
    title: "Sprite Lab",
    description:
      "Herramienta de automatización de assets gráficos para videojuegos. Genera sprite sheets, convierte formatos y optimiza tamaños batch.",
    tags: ["tools", "automation"],
    icon: Wrench,
    color: "text-[#00e676]",
    bg: "bg-[#00e676]/10",
    status: "Producción",
    statusColor: "text-[#00e676]",
    links: { github: "#" },
  },
  {
    id: "automation-flows",
    title: "Automation Flows",
    description:
      "Colección de flujos n8n reutilizables para casos de uso comunes: sincronización de CRM, notificaciones inteligentes y scraping estructurado.",
    tags: ["automation"],
    icon: Workflow,
    color: "text-[#00f5d4]",
    bg: "bg-[#00f5d4]/10",
    status: "Open Source",
    statusColor: "text-[#00f5d4]",
    links: { github: "#" },
  },
  {
    id: "local-ai-demo",
    title: "Local AI Demo",
    description:
      "Demostración de inferencia local con Ollama + LangChain. Modelo de lenguaje corriendo en hardware propio, sin API externa.",
    tags: ["ai"],
    icon: Cpu,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    status: "Demo",
    statusColor: "text-sky-400",
    links: { github: "#" },
  },
];

const FILTERS = ["all", "ai", "automation", "tools"] as const;

export default function Lab() {
  const t = useTranslations("lab");
  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(active as "ai" | "automation" | "tools"));

  return (
    <section
      id="lab"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050505]"
    >
      {/* Enclosed inner glow, painted over the opaque section background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(0,245,212,0.06),transparent)]" />

      <div className="relative max-w-6xl mx-auto">
        {/* Closed containment panel with a rotating energy aura */}
        <div className="relative">
          {/* Energy orbs traveling around the frame perimeter */}
          <div className="pointer-events-none absolute -inset-3 rounded-3xl">
            <span className="orbit-orb orbit-orb-a" />
            <span className="orbit-orb orbit-orb-b" />
          </div>

          {/* Inner opaque panel — occludes the fixed particle field */}
          <div className="relative rounded-3xl bg-[#080808] border border-[#00f5d4]/20 px-6 py-12 sm:px-10 sm:py-16 overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.6)]">
            {/* HUD corner brackets */}
            <span className="pointer-events-none absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-[#00f5d4]/50 rounded-tl-lg energy-bracket" />
            <span
              className="pointer-events-none absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#00f5d4]/50 rounded-tr-lg energy-bracket"
              style={{ animationDelay: "0.5s" }}
            />
            <span
              className="pointer-events-none absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#00f5d4]/50 rounded-bl-lg energy-bracket"
              style={{ animationDelay: "1s" }}
            />
            <span
              className="pointer-events-none absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-[#00f5d4]/50 rounded-br-lg energy-bracket"
              style={{ animationDelay: "1.5s" }}
            />

            <div className="relative">
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#00f5d4] text-sm font-mono uppercase tracking-widest">
              {t("title")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              {t("subtitle")}
            </h2>
          </motion.div>

          {/* Filter chips */}
          <div className="flex gap-2 mt-6">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                  active === f
                    ? "bg-[#00f5d4] text-black font-medium"
                    : "bg-white/[0.04] text-gray-300 hover:text-white border border-white/[0.06]"
                }`}
              >
                {t(f)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${project.bg} flex items-center justify-center`}>
                      <Icon size={20} className={project.color} />
                    </div>
                    <span className={`text-xs font-mono ${project.statusColor}`}>
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-white font-semibold text-lg mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-xs border-white/[0.1] text-gray-400"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.links.github}
                        className="p-1.5 text-gray-400 hover:text-white transition-colors"
                        aria-label="Ver proyecto"
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
