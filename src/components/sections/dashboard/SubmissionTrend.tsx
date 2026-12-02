import { cardClass } from "@/components/dashboard/styles";
import { trend } from "@/data/dashboard";

const Y_STEPS = [40, 30, 20, 10, 0];
const Y_MAX = 40;

function Bar({ value, className, delay }: { value: number; className: string; delay: number }) {
  return (
    <div
      className={`w-3.5 origin-bottom animate-bar-grow rounded-t-md motion-reduce:animate-none sm:w-5 ${className}`}
      style={{ height: `${(value / Y_MAX) * 100}%`, animationDelay: `${delay}ms` }}
    />
  );
}

export function SubmissionTrend() {
  const summary = trend
    .map((item) => `${item.month}: ${item.current} pada 2026, ${item.previous} pada 2025`)
    .join("; ");

  return (
    <section aria-labelledby="trend-title" className={`${cardClass} h-full p-5 md:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="trend-title" className="font-semibold text-navy">Tren pengajuan</h2>
          <p className="mt-1 text-xs text-slate-500">Perkembangan pengajuan selama 6 bulan terakhir</p>
        </div>
        <ul className="flex items-center gap-4 text-[0.7rem] text-slate-500">
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-sm bg-brand" /> 2026
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-sm bg-brand/20" /> 2025
          </li>
        </ul>
      </div>

      <div className="mt-6" role="img" aria-label={`Diagram batang pengajuan per bulan. ${summary}`}>
        {/* Area grafik */}
        <div className="relative h-56">
          {/* Garis bantu + angka sumbu Y */}
          {Y_STEPS.map((step) => (
            <div
              key={step}
              aria-hidden
              className="absolute inset-x-0 flex translate-y-1/2 items-center gap-3"
              style={{ bottom: `${(step / Y_MAX) * 100}%` }}
            >
              <span className="w-6 text-right text-[0.65rem] tabular-nums text-slate-400">{step}</span>
              <span className="h-px flex-1 bg-slate-100" />
            </div>
          ))}

          {/* Batang */}
          <div className="absolute inset-y-0 left-9 right-0 grid h-full grid-cols-6">
            {trend.map((item, index) => (
              <div key={item.month} className="flex h-full items-end justify-center gap-1.5">
                <Bar value={item.previous} className="bg-brand/20" delay={800 + index * 90} />
                <Bar value={item.current} className="bg-brand" delay={860 + index * 90} />
              </div>
            ))}
          </div>
        </div>

        {/* Nama bulan */}
        <ul aria-hidden className="mt-2 grid grid-cols-6 pl-9 text-center text-[0.7rem] text-slate-400">
          {trend.map((item) => (
            <li key={item.month}>{item.month}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}