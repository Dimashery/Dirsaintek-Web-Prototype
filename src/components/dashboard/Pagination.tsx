import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

/* Hasil untuk 22 halaman:
   halaman 1  → 1 2 3 … 22
   halaman 10 → 1 … 9 10 11 … 22
   halaman 22 → 1 … 20 21 22 */
function getPageItems(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
  }
  if (current >= total - 2) {
    pages.add(total - 1);
    pages.add(total - 2);
  }

  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const items: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push("gap"); // ada loncatan = titik-titik
    items.push(p);
  });
  return items;
}

const baseButton =
  "grid size-9 place-items-center rounded-lg border text-xs transition disabled:cursor-not-allowed disabled:opacity-40";

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  return (
    <nav aria-label="Navigasi halaman">
      <ul className="flex items-center gap-1.5">
        <li>
          <button
            type="button"
            aria-label="Halaman sebelumnya"
            disabled={page === 1}
            onClick={() => onChange(page - 1)}
            className={`${baseButton} border-slate-200 text-slate-600 hover:border-brand hover:text-brand`}
          >
            <LuChevronLeft aria-hidden />
          </button>
        </li>

        {getPageItems(page, totalPages).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} aria-hidden className="grid size-9 place-items-center text-xs text-slate-400">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                aria-label={`Halaman ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onChange(item)}
                className={`${baseButton} ${
                  item === page
                    ? "border-brand bg-brand font-semibold text-white"
                    : "border-slate-200 text-slate-600 hover:border-brand hover:text-brand"
                }`}
              >
                {item}
              </button>
            </li>
          ),
        )}

        <li>
          <button
            type="button"
            aria-label="Halaman berikutnya"
            disabled={page === totalPages}
            onClick={() => onChange(page + 1)}
            className={`${baseButton} border-slate-200 text-slate-600 hover:border-brand hover:text-brand`}
          >
            <LuChevronRight aria-hidden />
          </button>
        </li>
      </ul>
    </nav>
  );
}