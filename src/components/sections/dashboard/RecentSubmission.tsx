import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { cardClass } from "@/components/dashboard/styles";
import { recentSubmissions } from "@/data/dashboard";
import type { SubmissionStatus } from "@/types/dashboard";

const statusClass: Record<SubmissionStatus, string> = {
  Disetujui: "bg-emerald-50 text-emerald-700",
  Ditinjau: "bg-amber-50 text-amber-700",
  Revisi: "bg-rose-50 text-rose-700",
};

export function RecentSubmissions() {
  return (
    <section aria-labelledby="recent-title" className={`${cardClass} h-full`}>
      <div className="flex items-center justify-between px-5 pb-4 pt-5 md:px-6">
        <h2 id="recent-title" className="font-semibold text-navy">Pengajuan terbaru</h2>
        <Link
          href="/laporan-pengajuan"
          className="flex items-center gap-1 text-xs font-semibold text-brand transition hover:text-brand-dark"
        >
          Lihat semua <LuArrowRight aria-hidden />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-136 text-left text-xs">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium md:px-6">Nama pengajuan</th>
              <th scope="col" className="px-3 py-3 font-medium">Pengusul</th>
              <th scope="col" className="px-3 py-3 font-medium">Tanggal</th>
              <th scope="col" className="px-3 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recentSubmissions.map((item) => (
              <tr key={item.id} className="transition-colors hover:bg-slate-50/70">
                <td className="px-5 py-4 font-medium text-navy md:px-6">{item.name}</td>
                <td className="px-3 py-4 text-slate-500">{item.requester}</td>
                <td className="px-3 py-4 text-slate-500">{item.date}</td>
                <td className="px-3 py-4">
                  <span className={`inline-block rounded-md px-3 py-1.5 text-[0.7rem] font-medium ${statusClass[item.status]}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}