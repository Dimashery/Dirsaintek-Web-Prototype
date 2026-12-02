import { Reveal } from "@/components/motion/Reveal";
import { SubmissionStats } from "./SubmissionStats";
import { SubmissionsHeading } from "./SubmissionsHeading";
import { SubmissionsTable } from "./SubmissionsTable";

export function SubmissionsOverview() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <SubmissionsHeading />
      <SubmissionStats />
      <Reveal delay={700}>
        <SubmissionsTable />
      </Reveal>
    </div>
  );
}