"use client";
import { Bell, Plus } from "lucide-react";

const PAGE_META: Record<string, { title: string; sub: string }> = {
  dashboard: { title: "Dashboard", sub: "June 2025 — your financial snapshot" },
  transactions: { title: "Transactions", sub: "All your money moves" },
  accounts: { title: "Accounts", sub: "Manage your wallets & cards" },
  analytics: { title: "Analytics", sub: "Understand your spending" },
  budgets: { title: "Budgets", sub: "Stay on track" },
  goals: { title: "Goals", sub: "Save toward what matters" },
  loans: { title: "Loans", sub: "Track what you owe and lent" },
  groups: { title: "Groups", sub: "Split expenses with friends" },
  settings: { title: "Settings", sub: "Account preferences" },
};

interface TopbarProps {
  page: string;
  onAddTx: () => void;
}

export default function Topbar({ page, onAddTx }: TopbarProps) {
  const meta = PAGE_META[page] || { title: page, sub: "" };
  return (
    <header className="h-14 flex items-center justify-between px-6 flex-shrink-0"
      style={{ background: "rgba(7,7,14,0.9)", borderBottom: "1px solid rgba(255,255,255,0.05)", backdropFilter: "blur(12px)" }}>
      <div>
        <h1 className="text-[15px] font-bold tracking-tight" style={{ color: "#f0f0ff" }}>{meta.title}</h1>
        <p className="text-[10px]" style={{ color: "#3a3a5a" }}>{meta.sub}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "#f59e0b" }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(245,158,11,0.4)")}
          onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}>
          <Bell size={14} />
        </button>
        <button
          onClick={onAddTx}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all"
          style={{ background: "linear-gradient(135deg,#6c63ff,#a78bfa)", boxShadow: "0 0 14px rgba(108,99,255,0.35)" }}
          onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-1px)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "")}>
          <Plus size={13} />
          Add Transaction
        </button>
      </div>
    </header>
  );
}
