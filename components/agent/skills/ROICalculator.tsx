"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp, Clock, DollarSign } from "lucide-react";

interface ROIData {
  hours_per_week: number;
  hourly_cost: number;
  hours_saved_per_week: number;
  annual_saving: number;
  implementation_cost: number;
  roi_months: number;
  chart_data: { month: number; cost: number; saving: number; net: number }[];
}

export default function ROICalculator({ data }: { data: ROIData }) {
  const breakEvenMonth = data.roi_months;

  const fmt = (n: number) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="rounded-xl border border-[#00f5d4]/20 bg-[#00f5d4]/5 p-4 mt-3 space-y-4">
      <div className="flex items-center gap-2 text-[#00f5d4] text-sm font-medium">
        <TrendingUp size={15} />
        ROI Calculator — Proyección anual
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-black/30 rounded-lg p-3 text-center">
          <Clock size={14} className="text-gray-500 mx-auto mb-1" />
          <div className="text-white font-bold text-lg">
            {data.hours_saved_per_week}h
          </div>
          <div className="text-gray-600 text-xs">ahorradas/sem</div>
        </div>
        <div className="bg-black/30 rounded-lg p-3 text-center">
          <DollarSign size={14} className="text-[#00f5d4] mx-auto mb-1" />
          <div className="text-[#00f5d4] font-bold text-lg">
            {fmt(data.annual_saving)}
          </div>
          <div className="text-gray-600 text-xs">ahorro anual</div>
        </div>
        <div className="bg-black/30 rounded-lg p-3 text-center">
          <TrendingUp size={14} className="text-[#00e676] mx-auto mb-1" />
          <div className="text-[#00e676] font-bold text-lg">
            {data.roi_months}m
          </div>
          <div className="text-gray-600 text-xs">ROI break-even</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-36">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.chart_data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradNet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f5d4" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00f5d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              tick={{ fill: "#4b5563", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `M${v}`}
            />
            <YAxis
              tick={{ fill: "#4b5563", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                background: "#111",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8,
                fontSize: 11,
              }}
              labelStyle={{ color: "#9ca3af" }}
              formatter={(val) => [fmt(Number(val)), ""]}
            />
            <ReferenceLine y={0} stroke="rgba(255,255,255,0.1)" />
            {breakEvenMonth > 0 && (
              <ReferenceLine
                x={Math.round(breakEvenMonth)}
                stroke="#00f5d4"
                strokeDasharray="3 3"
                label={{
                  value: "Break-even",
                  fill: "#00f5d4",
                  fontSize: 10,
                  position: "insideTopRight",
                }}
              />
            )}
            <Area
              type="monotone"
              dataKey="net"
              stroke="#00f5d4"
              strokeWidth={2}
              fill="url(#gradNet)"
              name="Retorno neto"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-gray-600">
        Asume 80% de eficiencia de automatización. Costo de implementación estimado: {fmt(data.implementation_cost)}.
      </p>
    </div>
  );
}
