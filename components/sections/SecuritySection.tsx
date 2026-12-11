"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Shield, Lock, Server, Zap, Check } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    id: "headers",
    color: "text-[#00f5d4]",
    bg: "bg-[#00f5d4]/10",
  },
  {
    icon: Lock,
    id: "data",
    color: "text-[#00e676]",
    bg: "bg-[#00e676]/10",
  },
  {
    icon: Server,
    id: "local",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
  },
  {
    icon: Zap,
    id: "rate",
    color: "text-[#00f5d4]",
    bg: "bg-[#00f5d4]/10",
  },
];

export default function SecuritySection() {
  const t = useTranslations("security");

  return (
    <section id="security" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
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
            <p className="text-gray-300 text-base max-w-xl mx-auto">
              {t("intro")}
            </p>
          </motion.div>
        </div>

        {/* Live security audit console */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-xl overflow-hidden relative"
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e676] animate-pulse" />
              <span className="text-gray-400 text-xs font-mono">
                iatech security
              </span>
            </div>
            <span className="text-[#00e676] text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#00e676]/10 border border-[#00e676]/25">
              OK
            </span>
          </div>

          {/* Scanning energy line */}
          <div className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00f5d4]/70 to-transparent energy-scan" />

          {/* Audit body */}
          <div className="p-4 sm:p-6 font-mono text-sm space-y-2.5">
            <div className="text-gray-500 text-xs mb-1">
              $ iatech security --list
            </div>

            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.id}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.15 }}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 bg-white/[0.02] border border-white/[0.04] hover:border-[#00e676]/25 transition-colors"
                >
                  <Check size={16} className="text-[#00e676] shrink-0" />
                  <div
                    className={`w-7 h-7 rounded-lg ${feat.bg} flex items-center justify-center shrink-0`}
                  >
                    <Icon size={14} className={feat.color} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-white text-sm">{t(`${feat.id}Title`)}</div>
                    <div className="text-gray-400 text-xs mt-0.5">
                      {t(`${feat.id}Desc`)}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#00e676] border border-[#00e676]/25 rounded px-1.5 py-0.5 shrink-0 tracking-wider">
                    OK
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
