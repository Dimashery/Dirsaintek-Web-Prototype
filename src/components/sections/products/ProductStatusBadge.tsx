import type { ProductStatus } from "@/types/product";

const toneClass: Record<ProductStatus, string> = {
  Dipublikasikan: "bg-emerald-50 text-emerald-700",
  Pengembangan: "bg-amber-50 text-amber-700",
  Verifikasi: "bg-orange-50 text-orange-700",
};

export function ProductStatusBadge({
  status,
  delay = 0,
}: {
  status: ProductStatus;
  delay?: number;
}) {
  return (
    // Kotak luar memotong badge yang masih di bawah garis, seperti SlideText
    <span className="inline-block shrink-0 overflow-hidden">
      <span
        className={`block animate-slide-up rounded-md px-3 py-1.5 text-[0.7rem] font-medium motion-reduce:animate-none ${toneClass[status]}`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {status}
      </span>
    </span>
  );
}