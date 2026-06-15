"use client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { mockCashFlow } from "@/lib/mock-data";
import { fmt } from "@/lib/utils";

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg px-3 py-2 text-xs"
      style={{ background: "#0f0f1a", border: "1px solid rgba(108,99,255,0.3)", boxShadow: "0 0 12px rgba(108,99,255,0.2)" }}>
      <div className="font-semibold mb-1" style={{ color: "#a0a0c0" }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span style={{ color: p.fill }}>{p.name}: </span>
          <span className="font-semibold num" style={{ color: "#f0f0ff" }}>{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function CashFlowChart() {
  return (
    <ResponsiveContainer width="100%" height={150}>
      <BarChart data={mockCashFlow} margin={{ left: -15, top: 4 }} barCategoryGap="30%">
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5a5a7a" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 9, fill: "#5a5a7a" }} axisLine={false} tickLine={false}
          tickFormatter={v => `৳${(v / 1000).toFixed(0)}k`} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(108,99,255,0.05)" }} />
        <Bar dataKey="income" name="Income" fill="#00f5d4" radius={[3, 3, 0, 0]}
          style={{ filter: "drop-shadow(0 0 4px rgba(0,245,212,0.4))" }} />
        <Bar dataKey="expenses" name="Expenses" fill="#ff4d6d" radius={[3, 3, 0, 0]} opacity={0.85}
          style={{ filter: "drop-shadow(0 0 4px rgba(255,77,109,0.4))" }} />
      </BarChart>
    </ResponsiveContainer>
  );
}
