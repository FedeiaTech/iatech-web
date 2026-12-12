"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, ExternalLink, Cpu, Workflow, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LabBanner from "@/components/sections/LabBanner";

const PROJECTS = [
  {
    id: "ferrematica" as const,
    title: "Ferremática",
    tags: ["automation"],
    icon: Workflow,
    color: "text-[#00f5d4]",
    href: "https://ferrematica.vercel.app",
  },
  {
    id: "conidia" as const,
    title: "Conidia",
    tags: ["ai"],
    icon: Cpu,
    color: "text-sky-400",
    href: "https://github.com/FedeiaTech/conidia",
  },
  {
    id: "spritelab" as const,
    title: "Sprite Lab",
    tags: ["tools"],
    icon: Wrench,
    color: "text-[#00e676]",
    href: "https://github.com/FedeiaTech/SpriteLab",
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
        {/* Closed containment panel with a soft glow behind it */}
        <div className="relative">
          {/* Still, out-of-focus glow around the frame */}
          <div className="lab-glow pointer-events-none absolute inset-0" />

          {/* Inner opaque panel — occludes the fixed particle field */}
          <div className="relative bg-[#080808] border border-[#00f5d4]/20 px-6 py-12 sm:px-10 sm:py-16 overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.6)]">
            {/* HUD corner brackets */}
            <span className="pointer-events-none absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-[#00f5d4]/50 energy-bracket" />
            <span
              className="pointer-events-none absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#00f5d4]/50 energy-bracket"
              style={{ animationDelay: "0.5s" }}
            />
            <span
              className="pointer-events-none absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#00f5d4]/50 energy-bracket"
              style={{ animationDelay: "1s" }}
            />
            <span
              className="pointer-events-none absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-[#00f5d4]/50 energy-bracket"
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
          <div className="flex flex-wrap gap-2 mt-6">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={active === f}
                onClick={() => setActive(f)}
                className={`btn btn-sm px-4 py-2 text-sm cursor-pointer ${
                  active === f
                    ? "btn-primary font-medium"
                    : "btn-line text-gray-300 hover:text-white"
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
                <div className="glass glass-hover h-full flex flex-col overflow-hidden">
                  <div className="relative">
                    <LabBanner id={project.id} />
                    <div
                      className="pointer-events-none absolute top-3 left-3 w-10 h-10 bg-[#080808]/80 backdrop-blur-sm border border-white/[0.08] flex items-center justify-center"
                    >
                      <Icon size={20} className={project.color} />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">

                  <h3 className="text-white font-semibold text-lg mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    {t(project.id)}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge
                          key={t(tag)}
                          variant="outline"
                          className="rounded-none text-xs border-white/[0.1] text-gray-400"
                        >
                          {t(tag)}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-gray-400 hover:text-white transition-colors"
                        aria-label={`${t("view")}: ${project.title}`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        <div className="mt-8 flex justify-center">
          <a
            href="https://github.com/FedeiaTech"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line flex items-center justify-center gap-2 px-7 py-3.5 text-gray-200 font-medium"
          >
            {t("more")}
            <ArrowRight size={16} />
          </a>
        </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
