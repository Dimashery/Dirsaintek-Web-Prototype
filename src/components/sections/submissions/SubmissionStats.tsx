import { LuCheck, LuClock, LuFileText } from "react-icons/lu";
import { cardClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { submissionCounts } from "@/data/submissions";

const approvedPercent = ((submissionCounts.Disetujui / submissionCounts.total) * 100)
  .toFixed(1)
  .replace(".", ","); // 67,2 (format Indonesia memakai koma)

const items = [
  { id: "total", label: "Total Pengajuan", value: submissionCounts.total, note: "Seluruh pengajuan tercatat", Icon: LuFileText },
  { id: "approved", label: "Disetujui", value: submissionCounts.Disetujui, note: `${approvedPercent}% dari total pengajuan`, Icon: LuCheck },
  { id: "review", label: "Dalam Peninjauan", value: submissionCounts.Ditinjau, note: "Menunggu verifikasi admin", Icon: LuClock },
  { id: "revision", label: "Perlu Revisi", value: submissionCounts.Revisi, note: "Menunggu perbaikan pengusul", Icon: LuFileText },
];

export function SubmissionStats() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ id, label, value, note, Icon }, index) => {
        const delay = 350 + index * 100;
        return (
          <li key={id}>
            <Reveal delay={delay}>
              <div className={`${cardClass} p-5`}>
                <div className="flex items-start justify-between gap-3">
                  <SlideText delay={delay + 150} className="text-xs text-slate-500">
                    {label}
                  </SlideText>
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Icon />
                  </span>
                </div>
                <SlideText as="p" delay={delay + 250} className="mt-2 text-3xl font-bold tracking-tight text-navy">
                  {String(value)}
                </SlideText>
                <SlideText delay={delay + 350} className="mt-3 text-[0.7rem] text-slate-400">
                  {note}
                </SlideText>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}