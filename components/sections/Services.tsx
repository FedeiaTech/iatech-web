"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Server,
  GitBranch,
  Code2,
  MessageSquare,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const SERVICES = [
  {
    id: "aiLocal",
    icon: Server,
    border: "hover:border-[#00f5d4]/30",
    iconBg: "bg-[#00f5d4]/10",
    iconColor: "text-[#00f5d4]",
  },
  {
    id: "automation",
    icon: GitBranch,
    border: "hover:border-[#00e676]/30",
    iconBg: "bg-[#00e676]/10",
    iconColor: "text-[#00e676]",
  },
  {
    id: "software",
    icon: Code2,
    border: "hover:border-sky-400/30",
    iconBg: "bg-sky-400/10",
    iconColor: "text-sky-400",
  },
  {
    id: "consulting",
    icon: MessageSquare,
    border: "hover:border-[#00f5d4]/30",
    iconBg: "bg-[#00f5d4]/10",
    iconColor: "text-[#00f5d4]",
  },
  {
    id: "security",
    icon: ShieldCheck,
    border: "hover:border-[#00e676]/30",
    iconBg: "bg-[#00e676]/10",
    iconColor: "text-[#00e676]",
  },
  {
    id: "products",
    icon: Rocket,
    border: "hover:border-[#a78bfa]/30",
    iconBg: "bg-[#a78bfa]/10",
    iconColor: "text-[#a78bfa]",
  },
] as const;

export default function Services({
  onOpenAgent,
}: {
  onOpenAgent?: (skill?: string) => void;
}) {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[#00f5d4] text-sm font-mono uppercase tracking-widest">
              {t("title")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              {t("subtitle")}
            </h2>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            const cardClass = `group glass ${svc.border} glass-hover rounded-2xl p-6 h-full transition-all duration-300 cursor-pointer`;

            const inner = (
              <>
                <div className={`w-10 h-10 rounded-xl ${svc.iconBg} flex items-center justify-center mb-4 transition-all`}>
                  <Icon size={20} className={svc.iconColor} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {t(`${svc.id}.title`)}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                  {t(`${svc.id}.desc`)}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-400 group-hover:text-gray-200 transition-colors">
                  <span>{t("cta")}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </>
            );

            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <button
                  type="button"
                  className={`${cardClass} w-full text-left flex flex-col`}
                  onClick={() => onOpenAgent?.(svc.id)}
                >
                  {inner}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
