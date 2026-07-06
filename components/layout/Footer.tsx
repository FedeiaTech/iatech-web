import { useTranslations } from "next-intl";
import { Shield, ExternalLink } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-white/[0.06] bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-[#00f5d4]/10 border border-[#00f5d4]/20 flex items-center justify-center">
                <span className="text-[#00f5d4] font-mono text-xs font-bold">IA</span>
              </div>
              <span className="font-semibold text-white">Tech</span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs">
              Automatización con propósito. IA local, workflows inteligentes y
              software que escala.
            </p>
          </div>

          {/* Security badge */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-end gap-4">
            <a
              href="#security"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#00f5d4]/20 text-[#00f5d4] text-sm hover:bg-[#00f5d4]/5 transition-colors"
            >
              <Shield size={14} />
              HTTP Headers A+
            </a>
            <a
              href="https://securityheaders.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              Verificar en securityheaders.com
              <ExternalLink size={10} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} IA Tech. {t("rights")}
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#security"
              className="text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <Shield size={10} />
              {t("security")}
            </a>
            <span className="text-gray-400 text-xs font-mono">
              Sin logs de conversación
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
