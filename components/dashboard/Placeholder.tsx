"use client";

const PAGE_ICONS: Record<string, string> = {
  transactions: "⇄",
  accounts: "◉",
  analytics: "◔",
  budgets: "▦",
  goals: "◎",
  loans: "⌫",
  groups: "◈",
  settings: "⚙",
};

export default function Placeholder({ page }: { page: string }) {
  const label = page.charAt(0).toUpperCase() + page.slice(1);
  return (
    <div className="flex flex-col items-center justify-center h-full fade-in" style={{ minHeight: 400 }}>
      <div className="text-5xl mb-4 opacity-20">{PAGE_ICONS[page] || "◻"}</div>
      <div className="text-[13px] font-semibold mb-1" style={{ color: "#a0a0c0" }}>{label}</div>
      <div className="text-[11px]" style={{ color: "#3a3a5a" }}>Coming soon in this build</div>
    </div>
  );
}
