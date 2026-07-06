"use client";

import { Calendar, Zap, Clock } from "lucide-react";

interface LeadData {
  problem_type: string;
  budget_monthly: number;
  urgency_days: number;
  priority: "high" | "medium" | "low";
  cal_link: string;
  message: string;
}

const PRIORITY_CONFIG = {
  high: {
    label: "Prioridad alta",
    color: "text-[#00f5d4]",
    border: "border-[#00f5d4]/30",
    bg: "bg-[#00f5d4]/5",
    icon: <Zap size={14} className="text-[#00f5d4]" />,
  },
  medium: {
    label: "Prioridad media",
    color: "text-[#00e676]",
    border: "border-[#00e676]/30",
    bg: "bg-[#00e676]/5",
    icon: <Clock size={14} className="text-[#00e676]" />,
  },
  low: {
    label: "Consulta estándar",
    color: "text-sky-400",
    border: "border-sky-400/30",
    bg: "bg-sky-400/5",
    icon: <Calendar size={14} className="text-sky-400" />,
  },
};

export default function LeadQualifier({ data }: { data: LeadData }) {
  const config = PRIORITY_CONFIG[data.priority];

  return (
    <div
      className={`rounded-xl border ${config.border} ${config.bg} p-4 mt-3 space-y-4`}
    >
      <div className={`flex items-center gap-2 ${config.color} text-sm font-medium`}>
        {config.icon}
        Lead Qualifier — {config.label}
      </div>

      <p className="text-gray-300 text-sm">{data.message}</p>

      {/* Summary */}
      <div className="bg-black/30 rounded-xl p-3 space-y-2 text-xs text-gray-400">
        <div className="flex justify-between">
          <span>Tipo de problema:</span>
          <span className="text-gray-300 max-w-[60%] text-right">{data.problem_type}</span>
        </div>
        <div className="flex justify-between">
          <span>Presupuesto mensual:</span>
          <span className="text-gray-300">${data.budget_monthly} USD</span>
        </div>
        <div className="flex justify-between">
          <span>Urgencia:</span>
          <span className="text-gray-300">{data.urgency_days} días</span>
        </div>
      </div>

      {/* Cal.com CTA */}
      <div className="pt-1">
        <p className="text-xs text-gray-500 mb-3">
          Agenda una sesión técnica de 30 min — sin compromiso.
        </p>
        <a
          href={`https://cal.com/${data.cal_link}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#00f5d4] text-black font-semibold text-sm hover:bg-[#00f5d4]/90 transition-all active:scale-95"
        >
          <Calendar size={15} />
          Agendar consulta técnica
        </a>
        <div className="mt-2 rounded-xl overflow-hidden border border-white/[0.06]">
          <iframe
            src={`https://cal.com/${data.cal_link}?embed=true`}
            className="w-full h-[400px]"
            frameBorder="0"
            title="Agendar consulta"
          />
        </div>
      </div>
    </div>
  );
}
