"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  LuCalendar,
  LuChevronDown,
  LuEllipsis,
  LuSearch,
  LuSlidersHorizontal,
} from "react-icons/lu";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { Pagination } from "@/components/dashboard/Pagination";
import { UnderlineTabs } from "@/components/dashboard/UnderlineTabs";
import { cardClass } from "@/components/dashboard/styles";
import { SlideText } from "@/components/motion/SlideText";
import { dashboardMeta } from "@/data/dashboard";
import { memberCounts, members, memberUnits } from "@/data/members";
import type { MemberStatus } from "@/types/member";
import { MemberStatusBadge } from "./MemberStatusBadge";

type MemberTab = "Semua" | MemberStatus;

const tabs: { key: MemberTab; label: string }[] = [
  { key: "Semua", label: "Semua anggota" },
  { key: "Aktif", label: `Aktif (${memberCounts.Aktif})` },
  { key: "Nonaktif", label: `Nonaktif (${memberCounts.Nonaktif})` },
];

const ALL_UNITS = "Semua unit kerja";
const PER_PAGE_OPTIONS = [6, 12, 24];

const unitOptions = [ALL_UNITS, ...memberUnits].map((name) => ({ value: name, label: name }));
const perPageOptions = PER_PAGE_OPTIONS.map((n) => ({ value: String(n), label: `${n} / halaman` }));

const checkboxClass = "size-4 cursor-pointer rounded border-slate-300 accent-brand";
const toolbarButton =
  "flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs text-navy transition hover:border-slate-300";

export function MembersTable() {
  const [tab, setTab] = useState<MemberTab>("Semua");
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState(ALL_UNITS);
  const [perPage, setPerPage] = useState(6);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [touched, setTouched] = useState(false);

  const headerCheckbox = useRef<HTMLInputElement>(null);

  // Saring data: status, unit kerja, lalu kata kunci (nama, email, atau ID)
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return members.filter(
      (item) =>
        (tab === "Semua" || item.status === tab) &&
        (unit === ALL_UNITS || item.unit === unit) &&
        (keyword === "" ||
          item.name.toLowerCase().includes(keyword) ||
          item.email.toLowerCase().includes(keyword) ||
          item.code.toLowerCase().includes(keyword)),
    );
  }, [tab, unit, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const rows = filtered.slice(start, start + perPage);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = start + rows.length;

  const allOnPage = rows.length > 0 && rows.every((row) => selected.has(row.id));
  const someOnPage = rows.some((row) => selected.has(row.id));

  useEffect(() => {
    if (headerCheckbox.current) {
      headerCheckbox.current.indeterminate = someOnPage && !allOnPage;
    }
  }, [someOnPage, allOnPage]);

  const applyFilter = (update: () => void) => {
    update();
    setPage(1);
    setTouched(true);
  };

  const goToPage = (next: number) => {
    setPage(next);
    setTouched(true);
  };

  const toggleRow = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const togglePage = () =>
    setSelected((current) => {
      const next = new Set(current);
      rows.forEach((row) => {
        if (allOnPage) next.delete(row.id);
        else next.add(row.id);
      });
      return next;
    });

  // Saat halaman pertama dibuka, tunggu kartu di atas selesai muncul dulu
  const baseDelay = touched ? 0 : 850;

  return (
    <section aria-labelledby="members-title" className={`${cardClass} overflow-hidden`}>
      <h2 id="members-title" className="sr-only">
        Daftar anggota
      </h2>

      <UnderlineTabs
        tabs={tabs}
        active={tab}
        ariaLabel="Filter status anggota"
        onChange={(value) => applyFilter(() => setTab(value))}
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:p-6">
        <div className="relative md:w-80">
          <label htmlFor="member-search" className="sr-only">
            Cari anggota
          </label>
          <LuSearch aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="member-search"
            type="search"
            value={query}
            onChange={(e) => applyFilter(() => setQuery(e.target.value))}
            placeholder="Cari nama, email, atau ID anggota..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </div>

        <FilterSelect
          id="member-unit"
          label="Unit kerja"
          value={unit}
          options={unitOptions}
          onChange={(value) => applyFilter(() => setUnit(value))}
          className="md:w-48"
        />

        {/* Dua tombol di bawah baru tampilan */}
        <button type="button" className={`${toolbarButton} justify-between md:w-40`}>
          <span className="flex items-center gap-2">
            <LuCalendar aria-hidden className="text-slate-500" />
            {dashboardMeta.period}
          </span>
          <LuChevronDown aria-hidden className="text-slate-400" />
        </button>

        <button type="button" className={`${toolbarButton} md:ml-auto`}>
          <LuSlidersHorizontal aria-hidden className="text-slate-500" />
          Filter
        </button>
      </div>

      {/* Tabel */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[52rem] text-left text-xs">
          <caption className="sr-only">Daftar anggota Dirsaintek</caption>
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th scope="col" className="w-12 py-3 pl-5 md:pl-6">
                <input
                  ref={headerCheckbox}
                  type="checkbox"
                  checked={allOnPage}
                  disabled={rows.length === 0}
                  onChange={togglePage}
                  aria-label="Pilih semua anggota di halaman ini"
                  className={checkboxClass}
                />
              </th>
              <th scope="col" className="px-3 py-3 font-medium">Nama anggota</th>
              <th scope="col" className="px-3 py-3 font-medium">Unit kerja</th>
              <th scope="col" className="px-3 py-3 font-medium">Peran</th>
              <th scope="col" className="px-3 py-3 font-medium">Bergabung</th>
              <th scope="col" className="px-3 py-3 font-medium">Status</th>
              <th scope="col" className="py-3 pl-3 pr-5 text-center font-medium md:pr-6">Aksi</th>
            </tr>
          </thead>

          {/* key berubah → tbody dibuat ulang → teks meluncur lagi.
              Kata kunci pencarian sengaja tidak masuk key agar tidak berkedip. */}
          <tbody key={`${tab}-${unit}-${perPage}-${page}`} className="divide-y divide-slate-100">
            {rows.map((item, index) => {
              const delay = baseDelay + index * 70;
              return (
                <tr
                  key={item.id}
                  className={`transition-colors hover:bg-slate-50/70 ${
                    selected.has(item.id) ? "bg-brand/5" : ""
                  }`}
                >
                  <td className="w-12 py-4 pl-5 md:pl-6">
                    <input
                      type="checkbox"
                      checked={selected.has(item.id)}
                      onChange={() => toggleRow(item.id)}
                      aria-label={`Pilih ${item.name}`}
                      className={checkboxClass}
                    />
                  </td>
                  <td className="px-3 py-4">
                    <SlideText delay={delay} className="font-semibold text-navy">
                      {item.name}
                    </SlideText>
                    <SlideText delay={delay + 60} className="mt-0.5 text-[0.7rem] text-slate-400">
                      {item.email}
                    </SlideText>
                  </td>
                  <td className="px-3 py-4">
                    <SlideText delay={delay + 30} className="font-semibold text-navy">
                      {item.unit}
                    </SlideText>
                    <SlideText delay={delay + 90} className="mt-0.5 text-[0.7rem] text-slate-400">
                      {item.code}
                    </SlideText>
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    <SlideText delay={delay + 60}>{item.role}</SlideText>
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    <SlideText delay={delay + 90}>{item.joined}</SlideText>
                  </td>
                  <td className="px-3 py-4">
                    <MemberStatusBadge status={item.status} delay={delay + 120} />
                  </td>
                  <td className="py-4 pl-3 pr-5 text-center md:pr-6">
                    <button
                      type="button"
                      aria-label={`Aksi untuk ${item.name}`}
                      className="mx-auto grid size-8 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-navy"
                    >
                      <LuEllipsis aria-hidden />
                    </button>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center">
                  <p className="font-semibold text-navy">Tidak ada anggota yang cocok</p>
                  <p className="mt-1 text-slate-500">Coba ubah kata kunci, status, atau unit kerja.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-4 border-t border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <p aria-live="polite" className="text-xs text-slate-500">
            Menampilkan {from}–{to} dari {filtered.length} anggota
          </p>
          <FilterSelect
            id="member-per-page"
            label="Jumlah data per halaman"
            value={String(perPage)}
            options={perPageOptions}
            onChange={(value) => applyFilter(() => setPerPage(Number(value)))}
            className="w-36"
          />
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
      </div>
    </section>
  );
}