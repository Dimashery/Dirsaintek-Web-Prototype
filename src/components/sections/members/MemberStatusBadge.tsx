import type { MemberStatus } from "@/types/member";

const toneClass: Record<MemberStatus, string> = {
  Aktif: "bg-emerald-50 text-emerald-700",
  Nonaktif: "bg-rose-50 text-rose-700",
};

export function MemberStatusBadge({
  status,
  delay = 0,
}: {
  status: MemberStatus;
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