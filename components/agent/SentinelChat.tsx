"use client";

import { useRef, useEffect, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { UIMessage, DefaultChatTransport, isTextUIPart, DynamicToolUIPart } from "ai";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, Send, X, Loader2, Shield, AlertCircle } from "lucide-react";
import SkillRouter from "./SkillRouter";

interface SentinelChatProps {
  open: boolean;
  onClose: () => void;
  initialSkill?: string;
}

const SKILL_PROMPTS: Record<string, string> = {
  roi: "Quiero calcular el ROI de automatizar mis procesos manuales.",
  stack: "Necesito recomendación de stack tecnológico según mis prioridades.",
  lead: "Me interesa una consulta técnica con IA Tech.",
  aiLocal: "Quiero saber más sobre implementación de IA local.",
  automation: "Quiero automatizar mis flujos de trabajo con n8n.",
  software: "Necesito desarrollo de software a medida.",
  consulting: "Busco consultoría técnica.",
  security: "Quiero saber cómo IA Tech maneja la seguridad de los datos.",
};

const QUICK_PROMPTS = [
  "Calcular ROI de automatización",
  "Recomendar stack tecnológico",
  "Agendar consulta técnica",
];

function isDynamicTool(part: UIMessage["parts"][number]): part is DynamicToolUIPart {
  return part.type === "dynamic-tool";
}

function MessageBubble({ msg }: { msg: UIMessage }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
          isUser
            ? "bg-white/[0.06]"
            : "bg-[#00f5d4]/10 border border-[#00f5d4]/20"
        }`}
      >
        {isUser ? (
          <User size={14} className="text-gray-400" />
        ) : (
          <Bot size={14} className="text-[#00f5d4]" />
        )}
      </div>
      <div
        className={`max-w-[80%] flex flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}
      >
        {msg.parts.map((part, i) => {
          if (isTextUIPart(part)) {
            return (
              <div
                key={i}
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? "bg-white/[0.07] text-gray-200 rounded-tr-sm"
                    : "bg-[#00f5d4]/5 border border-[#00f5d4]/10 text-gray-300 rounded-tl-sm"
                }`}
              >
                {part.text}
              </div>
            );
          }
          if (isDynamicTool(part) && part.state === "output-available") {
            return (
              <div key={i} className="w-full max-w-sm">
                <SkillRouter
                  toolResult={{
                    toolName: part.toolName,
                    result: part.output,
                  }}
                />
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}

export default function SentinelChat({
  open,
  onClose,
  initialSkill,
}: SentinelChatProps) {
  const t = useTranslations("agent");
  const bottomRef = useRef<HTMLDivElement>(null);
  const [inputVal, setInputVal] = useState("");
  const skillSentRef = useRef(false);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/sentinel" }),
  });

  const isLoading = status === "submitted" || status === "streaming";
  const isRateLimit = error?.message?.includes("429") || error?.message?.includes("rate_limit");
  const isMaintenance = error?.message?.includes("503") || error?.message?.includes("maintenance");

  useEffect(() => {
    if (open && initialSkill && messages.length === 0 && !skillSentRef.current) {
      const prompt = SKILL_PROMPTS[initialSkill];
      if (prompt) {
        skillSentRef.current = true;
        setTimeout(() => sendMessage({ text: prompt }), 400);
      }
    }
    if (!open) skillSentRef.current = false;
  }, [open, initialSkill]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend() {
    const text = inputVal.trim();
    if (!text || isLoading) return;
    setInputVal("");
    sendMessage({ text });
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0d0d0d] border-l border-white/[0.08] z-50 flex flex-col"
            role="dialog"
            aria-label="Iatech Sentinel"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/[0.06]">
              <div className="w-9 h-9 rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/20 flex items-center justify-center">
                <Bot size={18} className="text-[#00f5d4]" />
              </div>
              <div className="flex-1">
                <div className="text-white font-medium text-sm">{t("title")}</div>
                <div className="text-gray-600 text-xs flex items-center gap-1">
                  <Shield size={10} />
                  {t("subtitle")} — Sin logs de conversación
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-600 hover:text-white transition-colors"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" aria-live="polite">
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#00f5d4]/10 border border-[#00f5d4]/20 flex items-center justify-center mx-auto mb-4">
                    <Bot size={24} className="text-[#00f5d4]" />
                  </div>
                  <div className="text-white font-medium mb-2">{t("title")}</div>
                  <p className="text-gray-600 text-sm max-w-xs mx-auto">
                    Experto en automatización, IA local y desarrollo de software. ¿En qué puedo ayudarte?
                  </p>
                  <div className="mt-6 space-y-2">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => sendMessage({ text: prompt })}
                        className="block w-full text-left px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-gray-400 hover:bg-white/[0.06] hover:text-gray-200 transition-all"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}

              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#00f5d4]/10 border border-[#00f5d4]/20 flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-[#00f5d4]" />
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Loader2 size={14} className="animate-spin" />
                    {t("typing")}
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  <AlertCircle size={14} className="shrink-0 mt-0.5" />
                  <span>
                    {isRateLimit
                      ? "Demasiadas consultas. Espera un momento."
                      : isMaintenance
                      ? t("maintenance")
                      : "Ocurrió un error. Intenta de nuevo."}
                  </span>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus-within:border-[#00f5d4]/30 transition-colors">
                <input
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t("placeholder")}
                  className="flex-1 bg-transparent text-sm text-white placeholder-gray-600 outline-none"
                  aria-label="Mensaje para Sentinel"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !inputVal.trim()}
                  className="p-1.5 rounded-lg bg-[#00f5d4] text-black disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#00f5d4]/90 transition-all active:scale-95"
                  aria-label="Enviar"
                >
                  <Send size={14} />
                </button>
              </div>
              <p className="text-center text-xs text-gray-700 mt-2">
                Las conversaciones no se almacenan
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
