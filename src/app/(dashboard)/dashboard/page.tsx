import type { Metadata } from "next";
import { DashboardOverview } from "@/components/sections/dashboard/DashboardOverview";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return <DashboardOverview />;
}