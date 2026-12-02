import { LuConstruction } from "react-icons/lu";
import { cardClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";

export function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="p-4 sm:p-6 lg:p-8">
      <Reveal>
        <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand">Halaman</p>
      </Reveal>
      <SlideText as="h1" delay={100} className="mt-1 text-3xl font-bold tracking-tight text-navy">
        {title}
      </SlideText>

      <Reveal delay={300} className="mt-8">
        <div className={`${cardClass} grid place-items-center gap-3 px-6 py-20 text-center`}>
          <span aria-hidden className="grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand">
            <LuConstruction className="size-6" />
          </span>
          <p className="font-semibold text-navy">Halaman ini sedang disiapkan</p>
          <p className="max-w-xs text-sm text-slate-500">
            Isi halaman {title} akan dibuat pada tahap berikutnya.
          </p>
        </div>
      </Reveal>
    </section>
  );
}