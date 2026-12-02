import { LuArrowRight } from "react-icons/lu";
import { cardClass } from "@/components/dashboard/styles";
import { SlideText } from "@/components/motion/SlideText";
import type { ProductRecord } from "@/types/product";
import { ProductImage } from "./ProductImage";
import { ProductStatusBadge } from "./ProductStatusBadge";

type ProductCardProps = {
  product: ProductRecord;
  delay: number; // jeda dasar untuk semua animasi di dalam kartu ini
};

export function ProductCard({ product, delay }: ProductCardProps) {
  return (
    <article className={`${cardClass} group flex h-full flex-col overflow-hidden`}>
      {/* Foto: kotak luar memotong, kotak dalam menjalankan animasi "tirai" */}
      <div className="relative aspect-video shrink-0 overflow-hidden bg-slate-100">
        <div
          className="absolute inset-0 animate-image-in motion-reduce:animate-none"
          style={{ animationDelay: `${delay + 100}ms` }}
        >
          <ProductImage src={product.image} alt={product.name} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <SlideText delay={delay + 300} className="text-[0.7rem] text-slate-500">
            {product.code}
          </SlideText>
          <ProductStatusBadge status={product.status} delay={delay + 360} />
        </div>

        <SlideText as="h3" delay={delay + 420} className="mt-4 text-base font-semibold leading-snug text-navy">
          {product.name}
        </SlideText>

        <div className="mt-5 grid grid-cols-[4.5rem_1fr] items-start text-xs">
          <SlideText delay={delay + 480} className="text-slate-400">
            Inventor
          </SlideText>
          <div>
            <SlideText delay={delay + 500} className="font-semibold text-navy">
              {product.inventor}
            </SlideText>
            <SlideText delay={delay + 560} className="mt-0.5 text-[0.7rem] text-slate-400">
              {product.team}
            </SlideText>
          </div>
        </div>

        {/* mt-auto mendorong footer ke dasar kartu, jadi sejajar antar kartu */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <SlideText delay={delay + 600} className="text-xs text-slate-500">
              {product.category}
            </SlideText>

            <span className="inline-block rounded-md bg-slate-100 px-3 py-1.5">
              <SlideText delay={delay + 640} className="text-[0.7rem] font-medium text-slate-700">
                {`TKT ${product.tkt}`}
              </SlideText>
            </span>

            {/* Baru tampilan. Halaman detail dibuat di tahap berikutnya */}
            <button
              type="button"
              aria-label={`Lihat detail ${product.name}`}
              className="flex items-center gap-1 text-xs font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              Lihat detail
              <LuArrowRight
                aria-hidden
                className="transition-transform duration-500 ease-liquid group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}