import type { Metadata } from "next";
import { MembersOverview } from "@/components/sections/members/MembersOverview";

export const metadata: Metadata = {
  title: "Nama Anggota",
};

export default function MembersPage() {
  return <MembersOverview />;
}