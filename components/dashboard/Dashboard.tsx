"use client";
import dynamic from "next/dynamic";
import { mockAccounts, mockTransactions, mockBudgets, mockGoals } from "@/lib/mock-data";
import { fmt, fmtDate } from "@/lib/utils";
import KpiCard from "@/components/ui/KpiCard";
import ProgressBar from "@/components/ui/ProgressBar";
import { ArrowUpRight, ArrowDownLeft, ArrowLeftRight, ChevronRight } from "lucide-react";

const CashFlowChart = dynamic(() => import("@/components/charts/CashFlowChart"), { ssr: false });
const CategoryChart = dynamic(() => import("@/components/charts/CategoryChart"), { ssr: false });

const netWorth = mockAccounts.reduce((s, a) => s + a.balance, 0);
const monthIncome = 97000;
const monthExpenses = 35200;
const ccDue = Math.abs(mockAccounts.find(a => a.type === "Credit Card")?.balance || 0);

function TxIcon({ type }: { type: string }) {
  if (type === "income") return (
    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: "rgba(0,245,212,0.1)", color: "#00f5d4" }}>
      <ArrowDownLeft size={14} />
    </div>
  );
  if (type === "transfer") return (
    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: "rgba(108,99,255,0.1)", color: "#a78bfa" }}>
      <ArrowLeftRight size={14} />
    </div>
  );
  return (
    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: "rgba(255,77,109,0.1)", color: "#ff4d6d" }}>
      <ArrowUpRight size={14} />
    </div>
  );
}

function Card({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-xl p-4 ${className}`}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.4)",
        ...style
      }}>
      {children}
    </div>
  );
}

function CardHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-[12px] font-bold tracking-tight" style={{ color: "#f0f0ff" }}>{title}</h3>
      {action && (
        <button onClick={onAction}
          className="flex items-center gap-0.5 text-[10px] font-semibold transition-colors"
          style={{ color: "#6c63ff" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#a78bfa")}
          onMouseLeave={e => (e.currentTarget.style.color = "#6c63ff")}>
          {action} <ChevronRight size={11} />
        </button>
      )}
    </div>
  );
}

export default function Dashboard({ onNav }: { onNav: (page: string) => void }) {
  return (
    <div className="flex flex-col gap-4 fade-in">

      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-3">
        <KpiCard
          label="Net Worth" icon="🌐"
          value={fmt(netWorth)}
          color="#6c63ff" glowColor="#6c63ff"
          trend={{ value: "+12.4%", up: true }}
          sub="across all accounts"
        />
        <KpiCard
          label="Income" icon="💸"
          value={fmt(monthIncome)}
          color="#00f5d4" glowColor="#00f5d4"
          trend={{ value: "+14.1%", up: true }}
          sub="this month"
        />
        <KpiCard
          label="Expenses" icon="🛒"
          value={fmt(monthExpenses)}
          color="#ff4d6d" glowColor="#ff4d6d"
          trend={{ value: "-11.9%", up: false }}
          sub="this month"
        />
        <KpiCard
          label="CC Due" icon="💳"
          value={ccDue > 0 ? fmt(ccDue) : "✓ Clear"}
          color={ccDue > 0 ? "#ff4d6d" : "#00f5d4"} glowColor={ccDue > 0 ? "#ff4d6d" : "#00f5d4"}
          sub={ccDue > 0 ? "City Bank — due in 8 days" : "All cards paid"}
        />
      </div>

      {/* Row 2: Cash flow + Accounts */}
      <div className="grid gap-3" style={{ gridTemplateColumns: "1.5fr 1fr" }}>
        <Card>
          <CardHeader title="Cash Flow — 6 Months" />
          <CashFlowChart />
        </Card>

        <Card>
          <CardHeader title="Accounts" action="Manage" onAction={() => onNav("accounts")} />
          <div className="flex flex-col gap-1">
            {mockAccounts.map(acc => (
              <div key={acc.id}
                className="flex items-center gap-2.5 px-2 py-2 rounded-lg transition-all cursor-pointer"
                style={{ borderRadius: 8 }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                <div className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: acc.color, boxShadow: `0 0 6px ${acc.color}` }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium truncate" style={{ color: "#f0f0ff" }}>{acc.name}</div>
                  <div className="text-[9px]" style={{ color: "#3a3a5a" }}>{acc.type}</div>
                </div>
                <div className={`text-[12px] font-bold num ${acc.balance < 0 ? "text-red-400" : ""}`}
                  style={acc.balance >= 0 ? { color: "#f0f0ff" } : {}}>
                  {acc.balance < 0 ? "-" : ""}{fmt(acc.balance)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 3: Transactions + Budgets + Goals */}
      <div className="grid gap-3" style={{ gridTemplateColumns: "1.5fr 1fr" }}>
        <Card>
          <CardHeader title="Recent Transactions" action="View all" onAction={() => onNav("transactions")} />
          <div className="flex flex-col">
            {mockTransactions.slice(0, 6).map((tx, i) => (
              <div key={tx.id}
                className="flex items-center gap-3 py-2 transition-all cursor-pointer"
                style={{ borderBottom: i < 5 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                <TxIcon type={tx.type} />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-semibold truncate" style={{ color: "#f0f0ff" }}>
                    {tx.categoryIcon} {tx.note}
                  </div>
                  <div className="text-[9px] mt-0.5" style={{ color: "#3a3a5a" }}>
                    {tx.account} · {fmtDate(tx.date)}
                  </div>
                </div>
                <div className={`text-[12px] font-bold num flex-shrink-0`}
                  style={{ color: tx.type === "income" ? "#00f5d4" : tx.type === "transfer" ? "#a78bfa" : "#f0f0ff" }}>
                  {tx.type === "income" ? "+" : tx.type === "expense" ? "-" : ""}
                  {fmt(tx.amount)}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-3">
          {/* Budgets */}
          <Card>
            <CardHeader title="Budgets" action="View all" onAction={() => onNav("budgets")} />
            <div className="flex flex-col gap-2.5">
              {mockBudgets.slice(0, 4).map(b => (
                <div key={b.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-medium" style={{ color: "#a0a0c0" }}>
                      {b.icon} {b.category}
                    </span>
                    <span className="text-[10px] num"
                      style={{ color: b.spent > b.limit ? "#ff4d6d" : "#5a5a7a" }}>
                      {fmt(b.spent)}/{fmt(b.limit)}
                    </span>
                  </div>
                  <ProgressBar value={b.spent} max={b.limit} color={b.color} />
                </div>
              ))}
            </div>
          </Card>

          {/* Goals */}
          <Card>
            <CardHeader title="Goals" action="View all" onAction={() => onNav("goals")} />
            <div className="flex flex-col gap-2.5">
              {mockGoals.map(g => (
                <div key={g.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-medium" style={{ color: "#a0a0c0" }}>
                      {g.icon} {g.name}
                    </span>
                    <span className="text-[10px] num" style={{ color: "#5a5a7a" }}>
                      {Math.round(g.current / g.target * 100)}%
                    </span>
                  </div>
                  <ProgressBar value={g.current} max={g.target} color={g.color} />
                  <div className="text-[9px] mt-0.5 flex justify-between" style={{ color: "#3a3a5a" }}>
                    <span>{fmt(g.current)} saved</span>
                    <span>🗓 {g.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Row 4: Category breakdown */}
      <Card>
        <CardHeader title="Spending by Category — June 2025" action="Full analytics" onAction={() => onNav("analytics")} />
        <CategoryChart />
      </Card>
    </div>
  );
}
