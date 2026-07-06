"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Server, Zap, ExternalLink, Check } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "HTTP Headers A+",
    desc: "CSP, HSTS, X-Frame-Options, Permissions-Policy y más. Verificable en securityheaders.com.",
    color: "text-[#00f5d4]",
    bg: "bg-[#00f5d4]/10",
  },
  {
    icon: Lock,
    title: "Sin logs de conversación",
    desc: "Los mensajes del agente Sentinel no se almacenan. Solo metadata anonimizada para detección de abuso.",
    color: "text-[#00e676]",
    bg: "bg-[#00e676]/10",
  },
  {
    icon: Server,
    title: "IA completamente local",
    desc: "Los modelos de lenguaje corren en tu infraestructura. Los datos nunca salen de tu organización.",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
  },
  {
    icon: Zap,
    title: "Rate limiting en tiempo real",
    desc: "Token bucket algorithm para proteger el agente de abuso. Sin dependencias de pago externas.",
    color: "text-[#00f5d4]",
    bg: "bg-[#00f5d4]/10",
  },
];

export default function SecuritySection() {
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
              Seguridad
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              Practicamos lo que predicamos
            </h2>
            <p className="text-gray-300 text-base max-w-xl mx-auto">
              Este sitio es una demostración técnica en sí mismo. Cada capa de
              seguridad es verificable públicamente.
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
                security-audit — live
              </span>
            </div>
            <span className="text-[#00e676] text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#00e676]/10 border border-[#00e676]/25">
              A+
            </span>
          </div>

          {/* Scanning energy line */}
          <div className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00f5d4]/70 to-transparent energy-scan" />

          {/* Audit body */}
          <div className="p-4 sm:p-6 font-mono text-sm space-y-2.5">
            <div className="text-gray-500 text-xs mb-1">
              $ iatech audit --scan security
            </div>

            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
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
                    <div className="text-white text-sm">{feat.title}</div>
                    <div className="text-gray-500 text-xs truncate hidden sm:block">
                      {feat.desc}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#00e676] border border-[#00e676]/25 rounded px-1.5 py-0.5 shrink-0 tracking-wider">
                    SECURE
                  </span>
                </motion.div>
              );
            })}

            {/* Summary line */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + FEATURES.length * 0.15 }}
              className="flex items-center gap-2 pt-2 mt-1 border-t border-white/[0.06] text-xs"
            >
              <span className="text-[#00e676]">
                ✓ {FEATURES.length}/{FEATURES.length} checks passed
              </span>
              <span className="text-gray-600">— grade A+</span>
              <span className="inline-block w-2 h-3.5 bg-[#00f5d4] cursor-blink ml-0.5" />
            </motion.div>
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <a
            href="https://securityheaders.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#00f5d4] transition-colors"
          >
            Verificar headers en securityheaders.com
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}
