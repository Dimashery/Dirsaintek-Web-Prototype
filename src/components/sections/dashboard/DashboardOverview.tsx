import { Reveal } from "@/components/motion/Reveal";
import { ActionList } from "./ActionList";
import { DashboardHeading } from "./DashboardHeading";
import { RecentSubmissions } from "./RecentSubmission";
import { StatCards } from "./StatCards";
import { StatusDonut } from "./StatusDonut";
import { SubmissionTrend } from "./SubmissionTrend";

export function DashboardOverview() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <DashboardHeading />
      <StatCards />

      <div className="grid gap-6 xl:grid-cols-3">
        <Reveal delay={700} className="xl:col-span-2">
          <SubmissionTrend />
        </Reveal>
        <Reveal delay={800}>
          <StatusDonut />
        </Reveal>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Reveal delay={900} className="xl:col-span-2">
          <RecentSubmissions />
        </Reveal>
        <Reveal delay={1000}>
          <ActionList />
        </Reveal>
      </div>
    </div>
  );
}