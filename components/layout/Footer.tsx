import { useTranslations } from "next-intl";
import { CONTACT_EMAIL, mailto } from "@/lib/contact";

export default function Footer() {
  const t = useTranslations("footer");
  const contact = useTranslations("contact");

  return (
    <footer className="border-t border-white/[0.06] bg-black/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row justify-between gap-6">
        <div>
          <p className="font-semibold text-white mb-1">IA Tech</p>
          <p className="text-sm text-gray-400">{t("tagline")}</p>
        </div>
        <div className="sm:text-right text-sm">
          <a
            href={mailto(contact("mailSubject"))}
            className="text-gray-300 hover:text-white transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="text-xs text-gray-400 mt-1">
            © {new Date().getFullYear()} IA Tech. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
