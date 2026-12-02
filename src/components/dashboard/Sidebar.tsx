"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LuArrowUpRight, LuLogOut } from "react-icons/lu";
import { navGroups } from "@/data/dashboard-navigation";

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onNavigate: () => void;
};

/* Teks yang menyusut pelan (lebar ke 0, memudar, bergeser ke kiri).
   Aturan "collapsed" memakai awalan lg: karena di layar kecil sidebar
   berupa drawer yang selalu tampil lengkap. */
function CollapseText({
  collapsed,
  className = "",
  children,
}: {
  collapsed: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`grid transition-[grid-template-columns,opacity] duration-700 ease-liquid motion-reduce:transition-none ${
        collapsed
          ? "grid-cols-[1fr] opacity-100 lg:grid-cols-[0fr] lg:opacity-0"
          : "grid-cols-[1fr] opacity-100"
      } ${className}`}
    >
      <span
        className={`overflow-hidden whitespace-nowrap transition-transform duration-700 ease-liquid motion-reduce:transition-none ${
          collapsed ? "lg:-translate-x-3" : ""
        }`}
      >
        {children}
      </span>
    </span>
  );
}

export function Sidebar({ collapsed, mobileOpen, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-hidden bg-navy text-white transition-[width,transform] duration-700 ease-liquid motion-reduce:transition-none lg:static ${
        collapsed ? "lg:w-20" : "lg:w-64"
      } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      {/* Logo */}
      <div className="flex h-20 shrink-0 items-center px-4">
        <span
          aria-hidden
          className="ml-1 grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-xl font-bold text-navy"
        >
          D
        </span>
        <CollapseText collapsed={collapsed}>
          <span className="block pl-3 leading-none">
            <span className="block text-xl font-bold">Dirsaintek</span>
            <span className="mt-1 block text-[0.55rem] uppercase tracking-wider text-white/50">
              Admin Workspace
            </span>
          </span>
        </CollapseText>
      </div>

      {/* Menu */}
      <nav
        aria-label="Menu utama"
        className="flex-1 space-y-7 overflow-y-auto overflow-x-hidden px-4 py-4"
      >
        {navGroups.map((group) => (
          <div key={group.title}>
            <p
              className={`mb-2 h-4 overflow-hidden whitespace-nowrap px-3.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white/40 transition-opacity duration-500 ${
                collapsed ? "lg:opacity-0" : ""
              }`}
            >
              {group.title}
            </p>

            <ul className="space-y-1">
              {group.items.map(({ label, href, Icon }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? label : undefined}
                      className={`group relative flex h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors duration-500 ${
                        active ? "text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {/* Latar hijau: membesar dan muncul saat aktif */}
                      <span
                        aria-hidden
                        className={`absolute inset-0 rounded-xl bg-brand transition-[opacity,transform] duration-700 ease-liquid motion-reduce:transition-none ${
                          active
                            ? "scale-100 opacity-100"
                            : "scale-90 opacity-0 group-hover:scale-100 group-hover:bg-white/5 group-hover:opacity-100"
                        }`}
                      />
                      {/* Garis hijau terang di tepi kiri */}
                      <span
                        aria-hidden
                        className={`absolute -left-4 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-mint transition-transform duration-700 ease-liquid motion-reduce:transition-none ${
                          active ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      <Icon aria-hidden className="relative size-5 shrink-0" />
                      <CollapseText collapsed={collapsed} className="relative">
                        <span className="block pl-3">{label}</span>
                      </CollapseText>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Kartu bantuan: tinggi menyusut ke 0 saat sidebar dikecilkan */}
      <div
        className={`grid grid-rows-[1fr] px-4 opacity-100 transition-[grid-template-rows,opacity] duration-700 ease-liquid motion-reduce:transition-none ${
          collapsed ? "lg:grid-rows-[0fr] lg:opacity-0" : ""
        }`}
      >
        <div className="overflow-hidden">
          <div className="mb-4 rounded-2xl bg-white/5 p-4">
            <p className="text-sm font-semibold">Butuh bantuan?</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/60">
              Tim kami siap membantu pekerjaan Anda.
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-mint transition hover:text-white"
            >
              Hubungi dukungan <LuArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
      </div>

      {/* Pengguna + keluar */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center justify-between">
          <CollapseText collapsed={collapsed}>
            <span className="block pl-1">
              <span className="block text-sm font-semibold">Administrator</span>
              <span className="block text-xs text-white/50">admin@dirsaintek.id</span>
            </span>
          </CollapseText>
          <Link
            href="/login"
            aria-label="Keluar"
            title="Keluar"
            className="grid h-11 w-12 shrink-0 place-items-center rounded-xl text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <LuLogOut aria-hidden className="size-5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}