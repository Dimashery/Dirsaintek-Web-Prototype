import { Reveal } from "@/components/motion/Reveal";
import { FinanceHeading } from "./FinanceHeading";
import { FinanceStats } from "./FinanceStats";
import { FinanceTable } from "./FinanceTable";

export function FinanceOverview() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <FinanceHeading />
      <FinanceStats />
      <Reveal delay={700}>
        <FinanceTable />
      </Reveal>
    </div>
  );
}