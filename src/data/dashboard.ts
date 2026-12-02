import { LuBox, LuFileText, LuUsers, LuWallet } from "react-icons/lu";
import type {
  ActionItem,
  StatCardData,
  StatusSlice,
  Submission,
  TrendMonth,
} from "@/types/dashboard";

export const dashboardMeta = {
  period: "Jul – Des 2026",
  updatedAt: "Data ilustrasi • Terakhir diperbarui 01 Des 2026, 09.30 WIB",
};

export const stats: StatCardData[] = [
  { id: "submissions", label: "Total Pengajuan", value: "128", Icon: LuFileText, trend: "12,3%", up: true, note: "dari periode sebelumnya" },
  { id: "budget", label: "Realisasi Anggaran", value: "Rp1,28 M", Icon: LuWallet, trend: "71,1%", up: false, note: "dari anggaran Rp1,8 M" },
  { id: "products", label: "Produk Inovasi", value: "32", Icon: LuBox, trend: "6 produk", up: true, note: "dari periode sebelumnya" },
  { id: "members", label: "Anggota Terdaftar", value: "84", Icon: LuUsers, trend: "72 aktif", up: false, note: "dari 8 unit kerja" },
];

export const trend: TrendMonth[] = [
  { month: "Jul", previous: 9, current: 12 },
  { month: "Agu", previous: 12, current: 18 },
  { month: "Sep", previous: 13, current: 16 },
  { month: "Okt", previous: 17, current: 24 },
  { month: "Nov", previous: 18, current: 26 },
  { month: "Des", previous: 23, current: 32 },
];

export const statusSlices: StatusSlice[] = [
  { label: "Disetujui", value: 86, color: "#1b6b57" },
  { label: "Ditinjau", value: 28, color: "#e0a24a" },
  { label: "Revisi", value: 14, color: "#8a94ad" },
];

export const recentSubmissions: Submission[] = [
  { id: "s1", name: "Sistem Monitoring Kualitas Air", requester: "Ahmad Fauzi", date: "01 Des 2026", status: "Ditinjau" },
  { id: "s2", name: "Pengering Hasil Panen Pintar", requester: "Siti Rahma", date: "30 Nov 2026", status: "Disetujui" },
  { id: "s3", name: "Platform Edukasi Sains", requester: "Budi Santoso", date: "28 Nov 2026", status: "Revisi" },
  { id: "s4", name: "Sensor Irigasi Otomatis", requester: "Dewi Lestari", date: "27 Nov 2026", status: "Disetujui" },
];

export const actionItems: ActionItem[] = [
  { id: "a1", count: "28", title: "Pengajuan menunggu tinjauan", linkLabel: "Tinjau pengajuan", href: "/laporan-pengajuan", tone: "green" },
  { id: "a2", count: "06", title: "Laporan keuangan belum lengkap", linkLabel: "Periksa laporan", href: "/laporan-keuangan", tone: "amber" },
  { id: "a3", count: "04", title: "Produk menunggu publikasi", linkLabel: "Kelola produk", href: "/produk-inovasi", tone: "blue" },
];