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
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { cardClass } from "@/components/dashboard/styles";
import { SlideText } from "@/components/motion/SlideText";
import { dashboardMeta } from "@/data/dashboard";
import { submissionCategories, submissionCounts, submissions } from "@/data/submissions";
import { SubmissionTabs, type StatusTab } from "./SubmissionTabs";

const ALL_CATEGORIES = "Semua kategori";
const PER_PAGE_OPTIONS = [6, 12, 24];

const categoryOptions = [ALL_CATEGORIES, ...submissionCategories].map((name) => ({
  value: name,
  label: name,
}));
const perPageOptions = PER_PAGE_OPTIONS.map((n) => ({ value: String(n), label: `${n} / halaman` }));

const checkboxClass = "size-4 cursor-pointer rounded border-slate-300 accent-brand";
const toolbarButton =
  "flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs text-navy transition hover:border-slate-300";

export function SubmissionsTable() {
  const [tab, setTab] = useState<StatusTab>("Semua");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [perPage, setPerPage] = useState(6);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [touched, setTouched] = useState(false); // sudah ada interaksi pertama?

  const headerCheckbox = useRef<HTMLInputElement>(null);

  // Saring data: status, kategori, lalu kata kunci (judul atau nomor)
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return submissions.filter(
      (item) =>
        (tab === "Semua" || item.status === tab) &&
        (category === ALL_CATEGORIES || item.category === category) &&
        (keyword === "" ||
          item.title.toLowerCase().includes(keyword) ||
          item.code.toLowerCase().includes(keyword)),
    );
  }, [tab, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const rows = filtered.slice(start, start + perPage);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = start + rows.length;

  const allOnPage = rows.length > 0 && rows.every((row) => selected.has(row.id));
  const someOnPage = rows.some((row) => selected.has(row.id));

  // Checkbox "setengah terpilih" hanya bisa diatur lewat JavaScript, bukan atribut HTML
  useEffect(() => {
    if (headerCheckbox.current) {
      headerCheckbox.current.indeterminate = someOnPage && !allOnPage;
    }
  }, [someOnPage, allOnPage]);

  // Tiap perubahan filter mengembalikan ke halaman 1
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
      rows.forEach((row) => (allOnPage ? next.delete(row.id) : next.add(row.id)));
      return next;
    });

  // Saat halaman pertama dibuka, tunggu kartu di atas selesai muncul dulu
  const baseDelay = touched ? 0 : 850;

  return (
    <section aria-labelledby="submissions-title" className={`${cardClass} overflow-hidden`}>
      <h2 id="submissions-title" className="sr-only">
        Daftar pengajuan
      </h2>

      <SubmissionTabs
        active={tab}
        counts={submissionCounts}
        onChange={(value) => applyFilter(() => setTab(value))}
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:p-6">
        <div className="relative md:w-80">
          <label htmlFor="submission-search" className="sr-only">
            Cari pengajuan
          </label>
          <LuSearch aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="submission-search"
            type="search"
            value={query}
            onChange={(e) => applyFilter(() => setQuery(e.target.value))}
            placeholder="Cari judul atau nomor pengajuan..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </div>

        <FilterSelect
          id="submission-category"
          label="Kategori"
          value={category}
          options={categoryOptions}
          onChange={(value) => applyFilter(() => setCategory(value))}
          className="md:w-44"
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
        <table className="w-full min-w-208 text-left text-xs">
          <caption className="sr-only">Daftar pengajuan inovasi</caption>
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th scope="col" className="w-12 py-3 pl-5 md:pl-6">
                <input
                  ref={headerCheckbox}
                  type="checkbox"
                  checked={allOnPage}
                  disabled={rows.length === 0}
                  onChange={togglePage}
                  aria-label="Pilih semua pengajuan di halaman ini"
                  className={checkboxClass}
                />
              </th>
              <th scope="col" className="px-3 py-3 font-medium">Pengajuan</th>
              <th scope="col" className="px-3 py-3 font-medium">Pengusul</th>
              <th scope="col" className="px-3 py-3 font-medium">Kategori</th>
              <th scope="col" className="px-3 py-3 font-medium">Tanggal masuk</th>
              <th scope="col" className="px-3 py-3 font-medium">Status</th>
              <th scope="col" className="py-3 pl-3 pr-5 text-center font-medium md:pr-6">Aksi</th>
            </tr>
          </thead>

          {/* key berubah → tbody dibuat ulang → teks meluncur lagi.
              Kata kunci pencarian sengaja tidak masuk key, supaya tidak
              berkedip setiap Anda mengetik satu huruf. */}
          <tbody key={`${tab}-${category}-${perPage}-${page}`} className="divide-y divide-slate-100">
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
                      aria-label={`Pilih ${item.title}`}
                      className={checkboxClass}
                    />
                  </td>
                  <td className="px-3 py-4">
                    <SlideText delay={delay} className="font-semibold text-navy">
                      {item.title}
                    </SlideText>
                    <SlideText delay={delay + 60} className="mt-0.5 text-[0.7rem] text-slate-400">
                      {item.code}
                    </SlideText>
                  </td>
                  <td className="px-3 py-4">
                    <SlideText delay={delay + 30} className="font-semibold text-navy">
                      {item.requester}
                    </SlideText>
                    <SlideText delay={delay + 90} className="mt-0.5 text-[0.7rem] text-slate-400">
                      {item.unit}
                    </SlideText>
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    <SlideText delay={delay + 60}>{item.category}</SlideText>
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    <SlideText delay={delay + 90}>{item.date}</SlideText>
                  </td>
                  <td className="px-3 py-4">
                    <StatusBadge status={item.status} delay={delay + 120} />
                  </td>
                  <td className="py-4 pl-3 pr-5 text-center md:pr-6">
                    <button
                      type="button"
                      aria-label={`Aksi untuk ${item.title}`}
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
                  <p className="font-semibold text-navy">Tidak ada pengajuan yang cocok</p>
                  <p className="mt-1 text-slate-500">Coba ubah kata kunci, status, atau kategori.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer: jumlah data + pilihan per halaman + pagination */}
      <div className="flex flex-col gap-4 border-t border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <p aria-live="polite" className="text-xs text-slate-500">
            Menampilkan {from}–{to} dari {filtered.length} pengajuan
          </p>
          <FilterSelect
            id="submission-per-page"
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