"use client";
import {
  LayoutDashboard, ArrowLeftRight, Wallet, PieChart,
  Target, TrendingUp, Users, Settings, Landmark, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

const NAV = [
  { section: "Overview" },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "accounts", label: "Accounts", icon: Wallet },
  { section: "Planning" },
  { id: "analytics", label: "Analytics", icon: PieChart },
  { id: "budgets", label: "Budgets", icon: TrendingUp },
  { id: "goals", label: "Goals", icon: Target },
  { section: "More" },
  { id: "loans", label: "Loans", icon: Landmark },
  { id: "groups", label: "Groups", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  active: string;
  onNav: (id: string) => void;
}

export default function Sidebar({ active, onNav }: SidebarProps) {
  const { profile, user, signOut } = useAuth();
  const initials = profile?.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase() ?? "??";
  const displayName = profile?.name ?? user?.email ?? "User";
  const displayEmail = user?.email ?? "";

  return (
    <aside className="w-[220px] min-w-[220px] h-screen flex flex-col"
      style={{ background: "#07070e", borderRight: "1px solid rgba(255,255,255,0.05)" }}>

      {/* Logo */}
      <div className="px-4 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm"
            style={{ background: "linear-gradient(135deg,#6c63ff,#a78bfa)", boxShadow: "0 0 16px rgba(108,99,255,0.5)" }}>
            M
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-tight">MoneyFlow</div>
            <div className="text-[10px]" style={{ color: "#5a5a7a" }}>v2 — Finance OS</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-3">
        {NAV.map((item, i) => {
          if ("section" in item && !item.id) {
            return (
              <div key={i} className="text-[9px] font-bold uppercase tracking-widest px-2 pt-4 pb-1"
                style={{ color: "#3a3a5a" }}>
                {item.section}
              </div>
            );
          }
          const Icon = item.icon!;
          const isActive = active === item.id;
          return (
            <button key={item.id}
              onClick={() => onNav(item.id!)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium mb-0.5 transition-all duration-150 text-left",
                isActive ? "text-white" : "hover:text-white"
              )}
              style={isActive ? {
                background: "rgba(108,99,255,0.15)",
                color: "#a78bfa",
                boxShadow: "inset 3px 0 0 #6c63ff",
              } : { color: "#5a5a7a" }}>
              <Icon size={14} style={{ opacity: isActive ? 1 : 0.7 }} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div className="px-3 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg"
          style={{ color: "#5a5a7a" }}>
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt={displayName}
              className="w-7 h-7 rounded-full flex-shrink-0 object-cover" />
          ) : (
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#6c63ff,#a78bfa)" }}>
              {initials}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-white truncate">{displayName}</div>
            <div className="text-[10px] truncate" style={{ color: "#3a3a5a" }}>{displayEmail}</div>
          </div>
          <button onClick={signOut} title="Sign out"
            className="flex-shrink-0 p-1 rounded transition-colors"
            style={{ color: "#3a3a5a" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#ff4d6d")}
            onMouseLeave={e => (e.currentTarget.style.color = "#3a3a5a")}>
            <LogOut size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
