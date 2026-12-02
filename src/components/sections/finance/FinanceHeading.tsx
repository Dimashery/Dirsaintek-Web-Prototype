import { LuDownload, LuPlus } from "react-icons/lu";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";

export function FinanceHeading() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <SlideText className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand">
          Keuangan
        </SlideText>
        <SlideText as="h1" delay={100} className="mt-1 text-3xl font-bold tracking-tight text-navy">
          Laporan Keuangan
        </SlideText>
        <SlideText as="p" delay={220} className="mt-1 max-w-md text-sm text-slate-500">
          Pantau anggaran, realisasi, dan transparansi keuangan program inovasi.
        </SlideText>
      </div>

      <Reveal delay={300}>
        <div className="flex gap-3">
          <button
            type="button"
            className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm text-navy shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            <LuDownload aria-hidden className="text-slate-500" />
            Ekspor
          </button>

          {/* Baru tampilan. Nanti dibuka dengan Modal yang sama seperti Buat pengajuan */}
          <button
            type="button"
            className="group relative flex h-11 items-center overflow-hidden rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-transform duration-500 ease-liquid active:scale-[0.98]"
          >
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-brand-dark transition-transform duration-700 ease-liquid group-hover:scale-[8] motion-reduce:transition-none"
            />
            <span className="relative flex items-center gap-2">
              <LuPlus aria-hidden />
              Catat transaksi
            </span>
          </button>
        </div>
      </Reveal>
    </div>
  );
}