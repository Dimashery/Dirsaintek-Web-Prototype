import type { Metadata } from "next";
import { FinanceOverview } from "@/components/sections/finance/FinanceOverview";

export const metadata: Metadata = {
  title: "Laporan Keuangan",
};

export default function FinanceReportPage() {
  return <FinanceOverview />;
}