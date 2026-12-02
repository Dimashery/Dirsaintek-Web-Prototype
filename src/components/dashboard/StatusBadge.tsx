import type { SubmissionStatus } from "@/types/dashboard";

const toneClass: Record<SubmissionStatus, string> = {
  Disetujui: "bg-emerald-50 text-emerald-700",
  Ditinjau: "bg-amber-50 text-amber-700",
  Revisi: "bg-rose-50 text-rose-700",
};

export function StatusBadge({
  status,
  delay = 0,
}: {
  status: SubmissionStatus;
  delay?: number;
}) {
  return (
    // Kotak luar memotong badge yang masih di bawah garis, seperti SlideText
    <span className="inline-block overflow-hidden">
      <span
        className={`block animate-slide-up rounded-md px-3 py-1.5 text-[0.7rem] font-medium motion-reduce:animate-none ${toneClass[status]}`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {status}
      </span>
    </span>
  );
}