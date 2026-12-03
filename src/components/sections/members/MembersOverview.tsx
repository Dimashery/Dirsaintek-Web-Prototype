import { Reveal } from "@/components/motion/Reveal";
import { MemberStats } from "./MemberStats";
import { MembersHeading } from "./MembersHeading";
import { MembersTable } from "./MembersTable";

export function MembersOverview() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <MembersHeading />
      <MemberStats />
      <Reveal delay={700}>
        <MembersTable />
      </Reveal>
    </div>
  );
}