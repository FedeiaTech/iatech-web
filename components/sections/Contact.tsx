"use client";

import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL, mailto } from "@/lib/contact";

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050505]">
      <div className="max-w-2xl mx-auto text-center">
        <span className="text-[#00f5d4] text-sm font-mono uppercase tracking-widest">
          {t("title")}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
          {t("subtitle")}
        </h2>
        <p className="text-gray-300 leading-relaxed mb-8">{t("desc")}</p>
        <a
          href={mailto(t("mailSubject"))}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00f5d4] text-black font-semibold hover:bg-[#00f5d4]/90 transition-colors"
        >
          <Mail size={18} aria-hidden="true" />
          {t("button")}
        </a>
        <p className="mt-4 text-gray-400 text-sm select-all">{CONTACT_EMAIL}</p>
      </div>
    </section>
  );
}
