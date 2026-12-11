"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  Bot,
  Dumbbell,
  LayoutDashboard,
  Receipt,
  ShoppingCart,
  StickyNote,
  Truck,
} from "lucide-react";
import { mailto } from "@/lib/contact";

const FERREMATICA_PARTS = [
  { id: "pos", icon: Receipt },
  { id: "shop", icon: ShoppingCart },
  { id: "delivery", icon: Truck },
] as const;

const PRODUCTS = [
  { id: "jfx", title: "JFX Business Engine", icon: LayoutDashboard, linkKey: "linkAsk", href: mailto("JFX Business Engine") },
  { id: "conidia", title: "Conidia", icon: Bot, linkKey: "linkCode", href: "https://github.com/FedeiaTech/conidia" },
  { id: "organyzer", title: "Organyzer", icon: StickyNote, linkKey: "linkApp", href: "https://organyzer.web.app" },
  { id: "homegym", title: "Home Gym", icon: Dumbbell, linkKey: "linkDownload", href: "https://github.com/FedeiaTech/home-gym-releases/releases/latest" },
] as const;

function externalProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <span className="text-[#00f5d4] text-sm font-mono uppercase tracking-widest">
          {t("title")}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-12">
          {t("subtitle")}
        </h2>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#080808] border border-[#00f5d4]/20 p-6 sm:p-10"
        >
          <p className="text-xs font-mono text-[#00e676]">{t("featuredLabel")}</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">
            Ferremática
          </h3>
          <p className="text-gray-300 max-w-2xl leading-relaxed">
            {t("featuredDesc")}
          </p>

          <ul className="grid md:grid-cols-3 gap-4 my-8">
            {FERREMATICA_PARTS.map(({ id, icon: Icon }) => (
              <li key={id} className="glass rounded-2xl p-5">
                <Icon size={20} className="text-[#00f5d4] mb-3" aria-hidden="true" />
                <h4 className="text-white font-semibold mb-1">{t(`${id}Title`)}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {t(`${id}Desc`)}
                </p>
              </li>
            ))}
          </ul>

          <a
            href="https://ferrematica.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00f5d4] text-black font-semibold hover:bg-[#00f5d4]/90 transition-colors"
          >
            {t("visitShop")}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </motion.article>

        <h3 className="text-xl font-semibold text-white mt-16 mb-6">
          {t("moreTitle")}
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {PRODUCTS.map(({ id, title, icon: Icon, linkKey, href }) => (
            <article key={id} className="glass glass-hover rounded-2xl p-6 flex flex-col items-start">
              <Icon size={20} className="text-sky-400 mb-3" aria-hidden="true" />
              <h4 className="text-white font-semibold text-lg mb-2">{title}</h4>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{t(id)}</p>
              <a
                href={href}
                {...externalProps(href)}
                className="mt-4 inline-flex items-center gap-1 text-sm text-[#00f5d4] hover:underline"
              >
                {t(linkKey)}
                <span className="sr-only">: {title}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
