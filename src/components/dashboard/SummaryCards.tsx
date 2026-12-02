import type { IconType } from "react-icons";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { cardClass } from "./styles";

export type SummaryItem = {
  id: string;
  label: string;
  value: string;
  note: string;
  Icon: IconType;
};

export function SummaryCards({ items }: { items: SummaryItem[] }) {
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
                  {value}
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