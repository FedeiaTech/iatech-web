"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Bot, ArrowRight, ChevronRight } from "lucide-react";

const TERMINAL_LINES = [
  { text: "$ iatech deploy --service automation-engine", delay: 0, type: "cmd" },
  { text: "→ Initializing autonomous pipeline...", delay: 600, type: "info" },
  { text: "→ Loading AI models (local)...", delay: 1200, type: "info" },
  { text: "→ Connecting n8n workflows...", delay: 1800, type: "info" },
  { text: "✓ Workflow automation: ACTIVE", delay: 2400, type: "success" },
  { text: "✓ AI Local inference: READY", delay: 2800, type: "success" },
  { text: "✓ Security headers: A+", delay: 3200, type: "success" },
  { text: "─────────────────────────────────", delay: 3600, type: "divider" },
  { text: "System ready. 0 manual tasks pending.", delay: 4000, type: "final" },
];

function TerminalLine({
  line,
  visible,
}: {
  line: (typeof TERMINAL_LINES)[0];
  visible: boolean;
}) {
  const colors: Record<string, string> = {
    cmd: "text-white",
    info: "text-gray-400",
    success: "text-[#00f5d4]",
    divider: "text-gray-700",
    final: "text-[#00e676] font-medium",
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className={`font-mono text-xs sm:text-sm leading-6 ${colors[line.type]}`}
    >
      {line.text}
    </motion.div>
  );
}

function Terminal() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  useEffect(() => {
    const timers = TERMINAL_LINES.map((line, i) =>
      setTimeout(() => setVisibleLines((prev) => [...prev, i]), line.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="glass rounded-xl overflow-hidden">
      {/* Terminal title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-gray-400 text-xs font-mono ml-2">
          iatech-deploy — bash
        </span>
      </div>
      {/* Terminal body */}
      <div className="p-4 sm:p-6 space-y-1 min-h-[200px]">
        {TERMINAL_LINES.map((line, i) => (
          <TerminalLine
            key={i}
            line={line}
            visible={visibleLines.includes(i)}
          />
        ))}
        {visibleLines.length < TERMINAL_LINES.length && (
          <span className="inline-block w-2 h-4 bg-[#00f5d4] cursor-blink" />
        )}
      </div>
    </div>
  );
}

export default function Hero({
  onOpenAgent,
}: {
  onOpenAgent?: () => void;
}) {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Radial gradient overlay (particle field is now a fixed global background) */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,245,212,0.05),transparent)]" />
      <div className="absolute bottom-0 left-0 right-0 h-48 -z-10 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00f5d4]/20 bg-[#00f5d4]/5 text-[#00f5d4] text-xs font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f5d4] animate-pulse" />
                {t("badge")}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
                <span className="gradient-text-cyan">IA Tech:</span>
                <br />
                {t("title")}
              </h1>

              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
                {t("subtitle")}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onOpenAgent}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00f5d4] text-black font-semibold hover:bg-[#00f5d4]/90 transition-all active:scale-95 shadow-[0_0_20px_rgba(0,245,212,0.3)]"
                >
                  <Bot size={18} />
                  {t("cta")}
                </button>
                <a
                  href="#lab"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/[0.1] text-gray-300 font-medium hover:bg-white/[0.04] hover:border-white/20 transition-all"
                >
                  {t("ctaSecondary")}
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Trust signals */}
              <div className="flex items-center gap-4 mt-8 text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <ChevronRight size={12} className="text-[#00f5d4]" />
                  IA 100% local
                </div>
                <div className="flex items-center gap-1.5">
                  <ChevronRight size={12} className="text-[#00f5d4]" />
                  Sin datos en la nube
                </div>
                <div className="flex items-center gap-1.5">
                  <ChevronRight size={12} className="text-[#00f5d4]" />
                  Headers A+
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
