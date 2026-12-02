import { cardClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { statusSlices } from "@/data/dashboard";

const GAP = 1.2; // celah antar potongan (dalam persen keliling)

export function StatusDonut() {
  const total = statusSlices.reduce((sum, slice) => sum + slice.value, 0);

  // Tiap potongan: persentasenya, dan di titik mana ia mulai
  const arcs = statusSlices.map((slice, index) => {
    const before = statusSlices.slice(0, index).reduce((sum, item) => sum + item.value, 0);
    return {
      ...slice,
      percent: (slice.value / total) * 100,
      start: (before / total) * 100,
    };
  });

  return (
    <section aria-labelledby="status-title" className={`${cardClass} h-full p-5 md:p-6`}>
      <h2 id="status-title" className="font-semibold text-navy">Status pengajuan</h2>
      <p className="mt-1 text-xs text-slate-500">Distribusi seluruh pengajuan masuk</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
        <Reveal delay={900} className="size-40 shrink-0">
          <div className="relative size-full">
            <svg viewBox="0 0 100 100" aria-hidden className="size-full -rotate-90">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#eef2f6" strokeWidth="12" />
              {arcs.map((arc) => (
                <circle
                  key={arc.label}
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="12"
                  pathLength={100}
                  strokeDasharray={`${arc.percent - GAP} ${100 - arc.percent + GAP}`}
                  strokeDashoffset={-arc.start}
                />
              ))}
            </svg>
            <div className="absolute inset-0 grid place-content-center text-center">
              <p className="text-3xl font-bold leading-none text-navy">{total}</p>
              <p className="mt-1 text-[0.65rem] text-slate-500">Pengajuan</p>
            </div>
          </div>
        </Reveal>

        <ul className="space-y-4">
          {arcs.map((arc) => (
            <li key={arc.label} className="flex min-w-36 items-start gap-3">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full" style={{ backgroundColor: arc.color }} />
              <div>
                <p className="text-xs text-slate-700">{arc.label}</p>
                <p className="text-[0.65rem] text-slate-400">{Math.round(arc.percent)}%</p>
              </div>
              <p className="ml-auto text-sm font-semibold tabular-nums text-navy">{arc.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}