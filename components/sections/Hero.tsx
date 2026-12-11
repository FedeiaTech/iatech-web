"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { MessageSquare, ArrowRight } from "lucide-react";

const FLOW_STEPS = ["flow1", "flow2", "flow3", "flow4"] as const;

function StoreFlow() {
  const t = useTranslations("hero");

  return (
    <div className="glass rounded-xl overflow-hidden">
      <p className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.02] text-gray-400 text-xs font-mono">
        {t("flowTitle")}
      </p>
      <ol className="p-5 sm:p-6 space-y-4">
        {FLOW_STEPS.map((step, i) => (
          <motion.li
            key={step}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.5 }}
            className="flex items-center gap-3 text-gray-200 text-sm sm:text-base"
          >
            <span className="w-7 h-7 shrink-0 rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/10 text-[#00f5d4] font-mono text-xs flex items-center justify-center">
              {i + 1}
            </span>
            {t(step)}
          </motion.li>
        ))}
      </ol>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 2.5 }}
        className="px-5 sm:px-6 pb-6 text-[#00e676] font-medium text-sm"
      >
        {t("flowEnd")}
      </motion.p>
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
                  <MessageSquare size={18} />
                  {t("cta")}
                </button>
                <a
                  href="#projects"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/[0.1] text-gray-300 font-medium hover:bg-white/[0.04] hover:border-white/20 transition-all"
                >
                  {t("ctaSecondary")}
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: store flow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <StoreFlow />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
