"use client";

import { useMemo, useState } from "react";
import {
  LuCalendar,
  LuChevronDown,
  LuSearch,
  LuSlidersHorizontal,
} from "react-icons/lu";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { Pagination } from "@/components/dashboard/Pagination";
import { UnderlineTabs } from "@/components/dashboard/UnderlineTabs";
import { Reveal } from "@/components/motion/Reveal";
import { dashboardMeta } from "@/data/dashboard";
import { productCategories, productCounts, products } from "@/data/products";
import type { ProductStatus } from "@/types/product";
import { ProductCard } from "./ProductCard";

type ProductTab = "Semua" | ProductStatus;

const tabs: { key: ProductTab; label: string }[] = [
  { key: "Semua", label: "Semua produk" },
  { key: "Dipublikasikan", label: `Dipublikasikan (${productCounts.Dipublikasikan})` },
  { key: "Pengembangan", label: `Pengembangan (${productCounts.Pengembangan})` },
  { key: "Verifikasi", label: `Verifikasi (${productCounts.Verifikasi})` },
];

const ALL_CATEGORIES = "Semua kategori";
const PER_PAGE_OPTIONS = [6, 12, 24]; // kelipatan 3, sesuai grid 3 kolom

const categoryOptions = [ALL_CATEGORIES, ...productCategories].map((name) => ({
  value: name,
  label: name,
}));
const perPageOptions = PER_PAGE_OPTIONS.map((n) => ({ value: String(n), label: `${n} / halaman` }));

const toolbarButton =
  "flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs text-navy transition hover:border-slate-300";

export function ProductsCatalog() {
  const [tab, setTab] = useState<ProductTab>("Semua");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [perPage, setPerPage] = useState(6);
  const [page, setPage] = useState(1);
  const [touched, setTouched] = useState(false);

  // Saring data: status, kategori, lalu kata kunci (nama atau kode)
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return products.filter(
      (item) =>
        (tab === "Semua" || item.status === tab) &&
        (category === ALL_CATEGORIES || item.category === category) &&
        (keyword === "" ||
          item.name.toLowerCase().includes(keyword) ||
          item.code.toLowerCase().includes(keyword)),
    );
  }, [tab, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const rows = filtered.slice(start, start + perPage);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = start + rows.length;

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

  // Saat halaman pertama dibuka, tunggu bagian atas selesai muncul dulu
  const baseDelay = touched ? 0 : 750;

  return (
    <section aria-labelledby="products-title">
      <h2 id="products-title" className="sr-only">
        Katalog produk inovasi
      </h2>

      <UnderlineTabs
        tabs={tabs}
        active={tab}
        ariaLabel="Filter status produk"
        onChange={(value) => applyFilter(() => setTab(value))}
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 py-5 md:flex-row md:items-center">
        <div className="relative md:w-80">
          <label htmlFor="product-search" className="sr-only">
            Cari produk
          </label>
          <LuSearch aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => applyFilter(() => setQuery(e.target.value))}
            placeholder="Cari nama atau kode produk..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </div>

        <FilterSelect
          id="product-category"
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

      {/* Grid kartu. key berubah → daftar dibuat ulang → animasi berulang.
          Kata kunci pencarian sengaja tidak masuk key, agar tidak berkedip tiap huruf. */}
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-semibold text-navy">Tidak ada produk yang cocok</p>
          <p className="mt-1 text-sm text-slate-500">Coba ubah kata kunci, status, atau kategori.</p>
        </div>
      ) : (
        <ul
          key={`${tab}-${category}-${perPage}-${page}`}
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {rows.map((product, index) => (
            <li key={product.id}>
              <Reveal delay={baseDelay + index * 90} className="h-full">
                <ProductCard product={product} delay={baseDelay + index * 90} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      {/* Footer: jumlah data + pilihan per halaman + pagination */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <p aria-live="polite" className="text-xs text-slate-500">
            Menampilkan {from}–{to} dari {filtered.length} produk
          </p>
          <FilterSelect
            id="product-per-page"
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