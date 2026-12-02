"use client";

import { useState, type ReactNode } from "react";
import { DashboardFooter } from "./DashboardFooter";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false); // layar besar: kecil/besar
  const [mobileOpen, setMobileOpen] = useState(false); // layar kecil: drawer

  // Satu tombol, dua fungsi, tergantung ukuran layar
  const handleToggle = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setCollapsed((value) => !value);
    } else {
      setMobileOpen((value) => !value);
    }
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-slate-50">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
      />

      {/* Latar gelap di belakang drawer (hanya layar kecil) */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 animate-fade-in bg-navy/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar collapsed={collapsed} onToggle={handleToggle} />
        <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
          <div className="flex-1">{children}</div>
          <DashboardFooter />
        </main>
      </div>
    </div>
  );
}