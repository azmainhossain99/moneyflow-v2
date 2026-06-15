"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { mockCategoryBreakdown } from "@/lib/mock-data";
import { fmt } from "@/lib/utils";

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg px-3 py-2 text-xs"
      style={{ background: "#0f0f1a", border: "1px solid rgba(108,99,255,0.3)", boxShadow: "0 0 12px rgba(108,99,255,0.2)" }}>
      <span style={{ color: payload[0].payload.color }}>{payload[0].name}: </span>
      <span className="font-bold num" style={{ color: "#f0f0ff" }}>{fmt(payload[0].value)}</span>
    </div>
  );
}

export default function CategoryChart() {
  const total = mockCategoryBreakdown.reduce((s, c) => s + c.value, 0);
  return (
    <div className="flex items-center gap-4">
      <div className="flex-shrink-0" style={{ width: 110, height: 110 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={mockCategoryBreakdown} cx="50%" cy="50%" innerRadius={30} outerRadius={50}
              dataKey="value" paddingAngle={3}>
              {mockCategoryBreakdown.map((entry, i) => (
                <Cell key={i} fill={entry.color}
                  style={{ filter: `drop-shadow(0 0 4px ${entry.color}60)`, outline: "none" }} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 flex flex-col gap-1.5">
        {mockCategoryBreakdown.map(c => (
          <div key={c.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color, boxShadow: `0 0 4px ${c.color}` }} />
            <div className="flex-1 text-[11px]" style={{ color: "#a0a0c0" }}>{c.name}</div>
            <div className="text-[11px] font-semibold num" style={{ color: "#f0f0ff" }}>{fmt(c.value)}</div>
            <div className="text-[9px] w-8 text-right" style={{ color: "#5a5a7a" }}>
              {Math.round(c.value / total * 100)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
