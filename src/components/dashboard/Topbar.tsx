"use client";

import { usePathname } from "next/navigation";
import {
  LuBell,
  LuChevronDown,
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuSearch,
} from "react-icons/lu";
import { findNavItem } from "@/data/dashboard-navigation";

type TopbarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function Topbar({ collapsed, onToggle }: TopbarProps) {
  const pathname = usePathname();
  const current = findNavItem(pathname)?.label ?? "Halaman";

  return (
    <header className="z-20 flex h-20 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={onToggle}
        aria-label={collapsed ? "Perluas sidebar" : "Kecilkan sidebar"}
        className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
      >
        {collapsed ? (
          <LuPanelLeftOpen aria-hidden className="size-5" />
        ) : (
          <LuPanelLeftClose aria-hidden className="size-5" />
        )}
      </button>

      {/* Breadcrumb: nama halaman meluncur saat berganti */}
      <nav aria-label="Breadcrumb" className="hidden text-sm sm:block">
        <span className="text-slate-400">Workspace</span>
        <span aria-hidden className="mx-2 text-slate-300">/</span>
        <span className="inline-block overflow-hidden pb-0.5 align-bottom">
          <span
            key={current}
            className="inline-block animate-slide-up font-medium text-navy motion-reduce:animate-none"
          >
            {current}
          </span>
        </span>
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden w-72 md:block">
          <label htmlFor="global-search" className="sr-only">
            Cari di Dirsaintek
          </label>
          <LuSearch aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="global-search"
            type="search"
            placeholder="Cari di Dirsaintek..."
            className="h-11 w-full rounded-xl bg-slate-50 pl-10 pr-14 text-sm outline-none ring-1 ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:ring-brand"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 px-1.5 py-0.5 text-[0.6rem] text-slate-400">
            ⌘ K
          </kbd>
        </div>

        <button
          type="button"
          aria-label="Notifikasi, ada yang baru"
          className="relative grid size-10 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <LuBell aria-hidden className="size-5" />
          <span aria-hidden className="absolute right-2.5 top-2.5 size-2 rounded-full bg-amber-500 ring-2 ring-white" />
        </button>

        <button
          type="button"
          className="flex items-center gap-3 border-l border-slate-200 pl-4 text-left"
        >
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full bg-brand/10 text-xs font-semibold text-brand sm:hidden"
          >
            AD
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-xs font-semibold text-navy">Admin Dirsaintek</span>
            <span className="block text-[0.65rem] text-slate-500">Super Admin</span>
          </span>
          <LuChevronDown aria-hidden className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}