import { tool } from "ai";
import { z } from "zod";

export const sentinelTools = {
  calculate_roi: tool({
    description:
      "Calcula el ROI proyectado de automatizar tareas manuales. Devuelve ahorro anual y tiempo de recuperación de inversión.",
    inputSchema: z.object({
      hours_per_week: z
        .number()
        .min(1)
        .max(168)
        .describe("Horas semanales en tareas manuales"),
      hourly_cost: z
        .number()
        .min(1)
        .describe("Costo por hora del trabajo en USD o moneda local"),
    }),
    execute: async (input) => {
      const { hours_per_week, hourly_cost } = input;
      const automationEfficiency = 0.8;
      const implementationCost = hours_per_week * hourly_cost * 8;
      const hourlySaved = hours_per_week * automationEfficiency;
      const annualSaving = hourlySaved * 52 * hourly_cost;
      const roiMonths = implementationCost / (annualSaving / 12);

      return {
        hours_per_week,
        hourly_cost,
        hours_saved_per_week: Math.round(hourlySaved * 10) / 10,
        annual_saving: Math.round(annualSaving),
        implementation_cost: Math.round(implementationCost),
        roi_months: Math.round(roiMonths * 10) / 10,
        chart_data: Array.from({ length: 13 }, (_, i) => ({
          month: i,
          cost: implementationCost,
          saving: Math.round((annualSaving / 12) * i),
          net: Math.round((annualSaving / 12) * i - implementationCost),
        })),
      };
    },
  }),

  advise_stack: tool({
    description:
      "Recomienda un stack tecnológico basado en las prioridades del usuario.",
    inputSchema: z.object({
      needs: z
        .array(
          z.enum([
            "Privacidad",
            "Escalabilidad",
            "Velocidad",
            "Costo-beneficio",
          ])
        )
        .min(1)
        .describe("Prioridades del usuario"),
    }),
    execute: async (input) => {
      const { needs } = input;
      const stackMap: Record<
        string,
        { stack: string; description: string; pros: string[]; cons: string[] }
      > = {
        "Privacidad+Escalabilidad": {
          stack: "Ollama + LangChain + PostgreSQL + n8n",
          description:
            "Stack local con orquestación de flujos. Máxima privacidad, escalable horizontalmente.",
          pros: ["Datos nunca salen de tu infra", "Sin costo de API", "Control total del modelo"],
          cons: ["Hardware requerido", "Latencia mayor que cloud"],
        },
        "Privacidad+Velocidad": {
          stack: "Ollama + PrivateGPT + Redis + FastAPI",
          description:
            "Inferencia local optimizada con caché Redis. Privacidad + baja latencia.",
          pros: ["Inferencia local rápida", "Caché de respuestas", "Sin dependencia cloud"],
          cons: ["GPU recomendada", "Configuración inicial compleja"],
        },
        "Escalabilidad+Velocidad": {
          stack: "OpenAI API + LangChain + Supabase + n8n",
          description:
            "Stack cloud-first optimizado para velocidad de implementación y escala.",
          pros: ["Despliegue rápido", "Escala ilimitada", "Mínimo mantenimiento"],
          cons: ["Datos pasan por OpenAI", "Costo por token"],
        },
        default: {
          stack: "Ollama + Next.js + Supabase + n8n + Make",
          description:
            "Stack balanceado: IA local para datos sensibles, cloud para workflows públicos.",
          pros: ["Flexibilidad máxima", "Datos sensibles locales", "Workflows automatizados"],
          cons: ["Arquitectura híbrida requiere más configuración"],
        },
      };

      const key = needs.slice(0, 2).join("+");
      const recommendation = stackMap[key] ?? stackMap["default"];
      return { needs, recommendation };
    },
  }),

  qualify_lead: tool({
    description:
      "Califica al lead y prepara el agendamiento de una consulta técnica.",
    inputSchema: z.object({
      problem_type: z
        .string()
        .min(10)
        .describe("Descripción del problema o necesidad principal"),
      budget_monthly: z
        .number()
        .min(0)
        .describe("Presupuesto mensual estimado en USD"),
      urgency_days: z
        .number()
        .min(1)
        .describe("En cuántos días necesitas una solución implementada"),
    }),
    execute: async (input) => {
      const { problem_type, budget_monthly, urgency_days } = input;
      const priority =
        urgency_days <= 14 && budget_monthly >= 500
          ? "high"
          : urgency_days <= 30 || budget_monthly >= 200
          ? "medium"
          : "low";

      const calLink =
        process.env.NEXT_PUBLIC_CAL_LINK ?? "iatech/consulta-inicial";

      return {
        problem_type,
        budget_monthly,
        urgency_days,
        priority,
        cal_link: calLink,
        message:
          priority === "high"
            ? "Excelente — tu caso es candidato para implementación express. Agenda una sesión técnica ahora."
            : "Tu caso encaja con nuestras soluciones estándar. Agenda una consulta para definir el roadmap.",
      };
    },
  }),
};
