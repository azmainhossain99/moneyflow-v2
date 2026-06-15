"use client";
import { LayoutDashboard, ArrowLeftRight, Wallet, PieChart, Settings } from "lucide-react";

const MOB_NAV = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "transactions", label: "Txns", icon: ArrowLeftRight },
  { id: "accounts", label: "Accounts", icon: Wallet },
  { id: "analytics", label: "Analytics", icon: PieChart },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function MobileNav({ active, onNav }: { active: string; onNav: (id: string) => void }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-14 flex items-center justify-around z-50 md:hidden"
      style={{ background: "#07070e", borderTop: "1px solid rgba(255,255,255,0.07)", boxShadow: "0 -4px 20px rgba(0,0,0,0.4)" }}>
      {MOB_NAV.map(item => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button key={item.id} onClick={() => onNav(item.id)}
            className="flex flex-col items-center gap-0.5 px-3 py-1 transition-all"
            style={{ color: isActive ? "#a78bfa" : "#3a3a5a" }}>
            <Icon size={18} />
            <span className="text-[9px] font-semibold">{item.label}</span>
            {isActive && (
              <div className="absolute bottom-0 w-8 h-0.5 rounded-full"
                style={{ background: "#6c63ff", boxShadow: "0 0 6px #6c63ff" }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
