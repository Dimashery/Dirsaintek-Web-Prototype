import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { cardClass } from "@/components/dashboard/styles";
import { actionItems } from "@/data/dashboard";
import type { ActionItem } from "@/types/dashboard";

const toneClass: Record<ActionItem["tone"], string> = {
  green: "bg-emerald-50 text-brand",
  amber: "bg-amber-50 text-amber-700",
  blue: "bg-indigo-50 text-indigo-700",
};

export function ActionList() {
  return (
    <section aria-labelledby="action-title" className={`${cardClass} h-full p-5 md:p-6`}>
      <div className="flex items-center justify-between">
        <h2 id="action-title" className="font-semibold text-navy">Perlu ditindaklanjuti</h2>
        <span className="rounded-md bg-amber-50 px-2.5 py-1 text-[0.7rem] font-medium text-amber-700">28 baru</span>
      </div>

      <ul className="mt-2 divide-y divide-slate-100">
        {actionItems.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-4">
            <span
              aria-hidden
              className={`grid size-11 shrink-0 place-items-center rounded-xl text-sm font-semibold ${toneClass[item.tone]}`}
            >
              {item.count}
            </span>
            <div>
              <p className="text-xs font-medium text-navy">
                <span className="sr-only">{item.count}: </span>
                {item.title}
              </p>
              <Link
                href={item.href}
                className="mt-1.5 inline-flex items-center gap-1 text-[0.7rem] font-semibold text-brand transition hover:text-brand-dark"
              >
                {item.linkLabel} <LuArrowRight aria-hidden />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}