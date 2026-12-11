"use client";

import { useTranslations } from "next-intl";
import { HardDrive, KeyRound, ShieldCheck } from "lucide-react";

const FEATURES = [
  { id: "permissions", icon: KeyRound },
  { id: "offline", icon: HardDrive },
  { id: "privacy", icon: ShieldCheck },
] as const;

export default function SecuritySection() {
  const t = useTranslations("security");

  return (
    <section id="security" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <span className="text-[#00f5d4] text-sm font-mono uppercase tracking-widest">
          {t("title")}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-12">
          {t("subtitle")}
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {FEATURES.map(({ id, icon: Icon }) => (
            <article key={id} className="glass rounded-2xl p-6">
              <Icon size={20} className="text-[#00e676] mb-4" aria-hidden="true" />
              <h3 className="text-white font-semibold text-lg mb-2">
                {t(`${id}Title`)}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {t(`${id}Desc`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
