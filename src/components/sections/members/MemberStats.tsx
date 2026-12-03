import { LuBox, LuCheck, LuUsers } from "react-icons/lu";
import { SummaryCards, type SummaryItem } from "@/components/dashboard/SummaryCards";
import { memberCounts } from "@/data/members";

// Koma ala Indonesia: 85,7
const activePercent = ((memberCounts.Aktif / memberCounts.total) * 100)
  .toFixed(1)
  .replace(".", ",");

const items: SummaryItem[] = [
  { id: "total", label: "Total Anggota", value: String(memberCounts.total), note: "Terdaftar di Dirsaintek", Icon: LuUsers },
  { id: "active", label: "Anggota Aktif", value: String(memberCounts.Aktif), note: `${activePercent}% dari total anggota`, Icon: LuCheck },
  { id: "inactive", label: "Anggota Nonaktif", value: String(memberCounts.Nonaktif), note: "Tidak memiliki akses aktif", Icon: LuUsers },
  { id: "units", label: "Unit Kerja", value: String(memberCounts.units), note: "Unit riset dan pengembangan", Icon: LuBox },
];

export function MemberStats() {
  return <SummaryCards items={items} />;
}