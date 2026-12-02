import { LuDownload } from "react-icons/lu";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { CreateSubmissionButton } from "./CreateSubmissionButton";

export function SubmissionsHeading() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <SlideText className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand">
          Pengajuan
        </SlideText>
        <SlideText as="h1" delay={100} className="mt-1 text-3xl font-bold tracking-tight text-navy">
          Laporan Pengajuan
        </SlideText>
        <SlideText as="p" delay={220} className="mt-1 max-w-md text-sm text-slate-500">
          Kelola, tinjau, dan pantau seluruh pengajuan inovasi dalam satu tempat.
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

          <CreateSubmissionButton />
        </div>
      </Reveal>
    </div>
  );
}