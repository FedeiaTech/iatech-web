"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Store, Code2, Workflow, MessageSquare } from "lucide-react";

const SERVICES = [
  { id: "retail", icon: Store, color: "text-[#00f5d4]", bg: "bg-[#00f5d4]/10", border: "hover:border-[#00f5d4]/30" },
  { id: "software", icon: Code2, color: "text-sky-400", bg: "bg-sky-400/10", border: "hover:border-sky-400/30" },
  { id: "automation", icon: Workflow, color: "text-[#00e676]", bg: "bg-[#00e676]/10", border: "hover:border-[#00e676]/30" },
  { id: "consulting", icon: MessageSquare, color: "text-[#a78bfa]", bg: "bg-[#a78bfa]/10", border: "hover:border-[#a78bfa]/30" },
] as const;

export default function Services({
  onOpenAgent,
}: {
  onOpenAgent?: (skill?: string) => void;
}) {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-[#00f5d4] text-sm font-mono uppercase tracking-widest">
            {t("title")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            {t("subtitle")}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.article
                key={svc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`glass ${svc.border} glass-hover rounded-2xl p-6 flex flex-col items-start`}
              >
                <div className={`w-10 h-10 rounded-xl ${svc.bg} flex items-center justify-center mb-4`}>
                  <Icon size={20} className={svc.color} aria-hidden="true" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {t(`${svc.id}.title`)}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                  {t(`${svc.id}.desc`)}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenAgent?.(svc.id)}
                  className="mt-4 text-sm text-[#00f5d4] hover:underline cursor-pointer"
                >
                  {t("cta")}
                  <span className="sr-only">: {t(`${svc.id}.title`)}</span>
                  <span aria-hidden="true"> →</span>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
