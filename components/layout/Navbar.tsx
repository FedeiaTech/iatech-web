"use client";

import { useState, useEffect, useCallback } from "react";
import { useLocale, useTranslations } from "next-intl";
import { SENTINEL_ENABLED } from "@/lib/contact";
import { motion, AnimatePresence } from "framer-motion";
import {
  Command,
  Bot,
  FolderKanban,
  MessageSquare,
  Shield,
  Mail,
  Menu,
  X,
  Zap,
  Calculator,
  Layers,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const ALL_COMMANDS = [
  { id: "services", icon: <Layers size={16} />, section: "paletteNavigate" },
  { id: "projects", icon: <FolderKanban size={16} />, section: "paletteNavigate" },
  { id: "security", icon: <Shield size={16} />, section: "paletteNavigate" },
  { id: "contact", icon: <Mail size={16} />, section: "paletteNavigate" },
  { id: "roi", icon: <Calculator size={16} />, section: "paletteAgent" },
  { id: "stack", icon: <Zap size={16} />, section: "paletteAgent" },
  { id: "lead", icon: <Bot size={16} />, section: "paletteAgent" },
];

const PALETTE_COMMANDS = SENTINEL_ENABLED
  ? ALL_COMMANDS
  : ALL_COMMANDS.filter((cmd) => cmd.section !== "paletteAgent");

export default function Navbar({
  onOpenAgent,
}: {
  onOpenAgent?: (skill?: string) => void;
}) {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const otherLocale = locale === "es" ? "en" : "es";
  const [isOpen, setIsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = useCallback(() => {
    setPaletteOpen(true);
    setQuery("");
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        openPalette();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openPalette]);

  const navItems: NavItem[] = [
    { label: t("services"), href: "#services", icon: <Layers size={14} /> },
    { label: t("projects"), href: "#projects", icon: <FolderKanban size={14} /> },
    { label: t("security"), href: "#security", icon: <Shield size={14} /> },
    { label: t("contact"), href: "#contact", icon: <Mail size={14} /> },
  ];

  const filtered = PALETTE_COMMANDS.filter((cmd) =>
    t(cmd.id).toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filtered.reduce<Record<string, typeof ALL_COMMANDS>>(
    (acc, cmd) => {
      if (!acc[cmd.section]) acc[cmd.section] = [];
      acc[cmd.section].push(cmd);
      return acc;
    },
    {}
  );

  function handlePaletteSelect(cmd: (typeof ALL_COMMANDS)[0]) {
    setPaletteOpen(false);
    if (cmd.section === "paletteAgent") {
      onOpenAgent?.(cmd.id);
    } else {
      const el = document.getElementById(cmd.id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href={`/${locale}`} className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-md bg-[#00f5d4]/10 border border-[#00f5d4]/20 flex items-center justify-center group-hover:bg-[#00f5d4]/20 transition-colors">
              <span className="text-[#00f5d4] font-mono text-xs font-bold">IA</span>
            </div>
            <span className="font-semibold text-white tracking-tight">
              Tech
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Command palette trigger */}
            <button
              onClick={openPalette}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-gray-400 text-xs hover:bg-white/[0.07] hover:text-white transition-all"
              aria-label={t("palette")}
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href={`/${otherLocale}`}
              hrefLang={otherLocale}
              lang={otherLocale}
              aria-label={tCommon("switchLanguageLabel")}
              className="px-2 py-2 text-xs font-mono text-gray-300 hover:text-white transition-colors"
            >
              {tCommon("switchLanguage")}
            </a>

            {/* CTA */}
            <button
              onClick={() => onOpenAgent?.()} aria-label={t("openAgent")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00f5d4] text-black text-sm font-semibold hover:bg-[#00f5d4]/90 transition-all active:scale-95"
            >
              <MessageSquare size={14} />
              <span className="hidden sm:inline">{t("openAgent")}</span>
            </button>

            {/* Mobile menu */}
            <button
              className="md:hidden p-2 text-gray-400 hover:text-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={tCommon("openMenu")}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/[0.06] px-4 pb-4"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 py-3 text-gray-300 border-b border-white/[0.04] last:border-0"
                >
                  {item.icon}
                  {item.label}
                </a>
              ))}
              <button
                onClick={openPalette}
                className="flex items-center gap-2 py-3 text-gray-400 text-sm"
              >
                <Command size={14} />
                {t("palette")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Command Palette */}
      <Dialog open={paletteOpen} onOpenChange={setPaletteOpen}>
        <DialogContent className="max-w-lg p-0 bg-[#111] border border-white/[0.1] shadow-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07]">
            <Command size={16} className="text-[#00f5d4]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("palette")}
              className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm outline-none"
            />
            <kbd className="text-xs text-gray-600 border border-white/[0.06] rounded px-1.5 py-0.5">
              ESC
            </kbd>
          </div>
          <div className="max-h-80 overflow-y-auto py-2">
            {Object.entries(grouped).map(([section, cmds]) => (
              <div key={section}>
                <div className="px-3 py-1.5 text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                  {t(section)}
                </div>
                {cmds.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={() => handlePaletteSelect(cmd)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:bg-white/[0.05] hover:text-white transition-colors text-left"
                  >
                    <span className="text-[#00f5d4]">{cmd.icon}</span>
                    <span>{t(cmd.id)}</span>
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="px-4 py-8 text-center text-gray-400 text-sm">
                {t("paletteEmpty")}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
