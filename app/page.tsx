"use client";
import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import MobileNav from "@/components/layout/MobileNav";
import Dashboard from "@/components/dashboard/Dashboard";
import Placeholder from "@/components/dashboard/Placeholder";

export default function Home() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#09090f" }}>
      {/* Sidebar — desktop only */}
      <div className="hidden md:block">
        <Sidebar active={page} onNav={setPage} />
      </div>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar page={page} onAddTx={() => {}} />
        <main className="flex-1 overflow-y-auto p-5 pb-16 md:pb-5"
          style={{ background: "#09090f" }}>
          {page === "dashboard"
            ? <Dashboard onNav={setPage} />
            : <Placeholder page={page} />
          }
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav active={page} onNav={setPage} />
    </div>
  );
}
