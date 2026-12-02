import { LuCalendar, LuChevronDown } from "react-icons/lu";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { dashboardMeta } from "@/data/dashboard";

export function DashboardHeading() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Reveal>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand">Overview</p>
        </Reveal>
        <SlideText as="h1" delay={100} className="mt-1 text-3xl font-bold tracking-tight text-navy">
          Dashboard
        </SlideText>
        <Reveal delay={250}>
          <p className="mt-1 text-sm text-slate-500">
            Selamat datang kembali! Berikut ringkasan aktivitas Dirsaintek.
          </p>
        </Reveal>
      </div>

      <Reveal delay={300}>
        <button
          type="button"
          className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-navy shadow-sm transition hover:border-slate-300"
        >
          <LuCalendar aria-hidden className="text-slate-500" />
          {dashboardMeta.period}
          <LuChevronDown aria-hidden className="ml-4 text-slate-400" />
        </button>
      </Reveal>
    </div>
  );
}