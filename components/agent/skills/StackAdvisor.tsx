"use client";

import { Layers, CheckCircle, XCircle, Zap } from "lucide-react";

interface StackData {
  needs: string[];
  recommendation: {
    stack: string;
    description: string;
    pros: string[];
    cons: string[];
  };
}

export default function StackAdvisor({ data }: { data: StackData }) {
  const { recommendation, needs } = data;

  return (
    <div className="rounded-xl border border-[#00e676]/20 bg-[#00e676]/5 p-4 mt-3 space-y-4">
      <div className="flex items-center gap-2 text-[#00e676] text-sm font-medium">
        <Zap size={15} />
        Stack Advisor — Recomendación personalizada
      </div>

      {/* Selected needs */}
      <div className="flex flex-wrap gap-1.5">
        {needs.map((n) => (
          <span
            key={n}
            className="px-2 py-0.5 rounded-full bg-[#00e676]/10 border border-[#00e676]/20 text-[#00e676] text-xs"
          >
            {n}
          </span>
        ))}
      </div>

      {/* Stack name */}
      <div className="bg-black/40 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#00e676]/10 flex items-center justify-center shrink-0 mt-0.5">
            <Layers size={16} className="text-[#00e676]" />
          </div>
          <div>
            <div className="text-white font-mono text-sm font-medium mb-1">
              {recommendation.stack}
            </div>
            <p className="text-gray-400 text-xs leading-relaxed">
              {recommendation.description}
            </p>
          </div>
        </div>
      </div>

      {/* Pros & cons */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="text-xs font-medium text-gray-500 mb-2">Ventajas</div>
          <ul className="space-y-1.5">
            {recommendation.pros.map((p, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-gray-400">
                <CheckCircle size={12} className="text-[#00e676] mt-0.5 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs font-medium text-gray-500 mb-2">Consideraciones</div>
          <ul className="space-y-1.5">
            {recommendation.cons.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-gray-400">
                <XCircle size={12} className="text-gray-600 mt-0.5 shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
