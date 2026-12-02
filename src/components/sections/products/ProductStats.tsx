import { LuBox, LuCheck, LuClock } from "react-icons/lu";
import { SummaryCards, type SummaryItem } from "@/components/dashboard/SummaryCards";
import { productCounts } from "@/data/products";

const items: SummaryItem[] = [
  { id: "total", label: "Total Produk", value: String(productCounts.total), note: "Inovasi dari seluruh unit kerja", Icon: LuBox },
  { id: "published", label: "Dipublikasikan", value: String(productCounts.Dipublikasikan), note: "Tersedia di katalog publik", Icon: LuCheck },
  { id: "development", label: "Dalam Pengembangan", value: String(productCounts.Pengembangan), note: "Prototipe dan pengujian produk", Icon: LuBox },
  { id: "verification", label: "Menunggu Publikasi", value: String(productCounts.Verifikasi), note: "Siap ditinjau oleh admin", Icon: LuClock },
];

export function ProductStats() {
  return <SummaryCards items={items} />;
}