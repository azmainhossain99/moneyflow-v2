"use client";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  color?: string;
  glowColor?: string;
  icon?: string;
  trend?: { value: string; up: boolean };
}

export default function KpiCard({ label, value, sub, color = "#6c63ff", glowColor, icon, trend }: KpiCardProps) {
  return (
    <div className="rounded-xl p-4 relative overflow-hidden transition-all duration-200 group"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.4)"
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${glowColor || color}25`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.4)";
      }}>
      
      {/* Background orb */}
      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-10 pointer-events-none"
        style={{ background: color }} />

      <div className="flex items-start justify-between mb-2">
        <div className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
          style={{ color: "#5a5a7a" }}>
          {icon && <span>{icon}</span>}
          {label}
        </div>
        {trend && (
          <div className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-md",
            trend.up ? "text-emerald-400" : "text-red-400")}
            style={{ background: trend.up ? "rgba(52,211,153,0.1)" : "rgba(255,77,109,0.1)" }}>
            {trend.up ? "▲" : "▼"} {trend.value}
          </div>
        )}
      </div>

      <div className="text-2xl font-black tracking-tight num" style={{ color, letterSpacing: "-0.05em" }}>
        {value}
      </div>

      {sub && (
        <div className="text-[10px] mt-1.5" style={{ color: "#5a5a7a" }}>{sub}</div>
      )}
    </div>
  );
}
