import { LuArrowUp } from "react-icons/lu";
import { cardClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/data/dashboard";

export function StatCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ id, label, value, Icon, trend, up, note }, index) => (
        <li key={id}>
          <Reveal delay={350 + index * 100}>
            <div className={`${cardClass} p-5`}>
              <div className="flex items-start justify-between">
                <p className="text-xs text-slate-500">{label}</p>
                <span aria-hidden className="grid size-9 place-items-center rounded-lg bg-brand/10 text-brand">
                  <Icon />
                </span>
              </div>
              <p className="mt-2 text-3xl font-bold tracking-tight text-navy">{value}</p>
              <p className="mt-4 flex items-center gap-2 text-[0.7rem]">
                <span className="flex items-center gap-0.5 font-semibold text-brand">
                  {up && <LuArrowUp aria-hidden />}
                  {trend}
                </span>
                <span className="text-slate-400">{note}</span>
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}