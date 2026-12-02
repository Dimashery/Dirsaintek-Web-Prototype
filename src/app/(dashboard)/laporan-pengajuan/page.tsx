import type { Metadata } from "next";
import { SubmissionsOverview } from "@/components/sections/submissions/SubmissionsOverview";

export const metadata: Metadata = {
  title: "Laporan Pengajuan",
};

export default function SubmissionReportPage() {
  return <SubmissionsOverview />;
}