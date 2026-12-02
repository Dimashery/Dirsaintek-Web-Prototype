import type {
  ProductCategory,
  ProductRecord,
  ProductStatus,
} from "@/types/product";

export const productCategories: ProductCategory[] = [
  "Teknologi",
  "Pertanian",
  "Pendidikan",
  "Lingkungan",
];

/* 6 produk pertama persis seperti di desain */
const featured: ProductRecord[] = [
  { id: "INV-2026-0032", code: "INV-2026-0032", name: "AquaSense — Monitor Kualitas Air", inventor: "Ahmad Fauzi", team: "Tim AquaSense", category: "Teknologi", tkt: 7, status: "Verifikasi", image: "/images/products/aquasense.jpg" },
  { id: "INV-2026-0031", code: "INV-2026-0031", name: "AgroDry — Pengering Pintar", inventor: "Siti Rahma", team: "Tim AgroTech", category: "Pertanian", tkt: 9, status: "Dipublikasikan", image: "/images/products/agrodry.jpg" },
  { id: "INV-2026-0030", code: "INV-2026-0030", name: "SainsLab — Laboratorium Virtual", inventor: "Budi Santoso", team: "Tim Sains Digital", category: "Pendidikan", tkt: 8, status: "Dipublikasikan", image: "/images/products/sainslab.jpg" },
  { id: "INV-2026-0029", code: "INV-2026-0029", name: "IrigasiKu — Sensor Irigasi", inventor: "Dewi Lestari", team: "Tim Smart Farming", category: "Pertanian", tkt: 6, status: "Pengembangan", image: "/images/products/irigasiku.jpg" },
  { id: "INV-2026-0028", code: "INV-2026-0028", name: "BioSea — Bioplastik Ramah Lingkungan", inventor: "Rizky Pratama", team: "Tim BioMaterial", category: "Lingkungan", tkt: 5, status: "Pengembangan", image: "/images/products/biosea.jpg" },
  { id: "INV-2026-0027", code: "INV-2026-0027", name: "FloodGuard — Peringatan Banjir", inventor: "Nadia Putri", team: "Tim Mitigasi Bencana", category: "Teknologi", tkt: 8, status: "Dipublikasikan", image: "/images/products/floodguard.jpg" },
];

/* 26 produk sisanya dibuat otomatis dari bahan di bawah ini (tanpa foto) */
const templates: Pick<ProductRecord, "name" | "category" | "team">[] = [
  { name: "AeroGrow — Hidroponik Otomatis", category: "Pertanian", team: "Tim Smart Farming" },
  { name: "AirWatch — Pemantau Udara", category: "Teknologi", team: "Tim AquaSense" },
  { name: "EduBot — Robot Belajar", category: "Pendidikan", team: "Tim Sains Digital" },
  { name: "SolarClean — Penyaring Air Surya", category: "Lingkungan", team: "Tim Mitigasi Bencana" },
  { name: "TaniTrack — Pelacak Hasil Tani", category: "Pertanian", team: "Tim AgroTech" },
  { name: "WasteLoop — Pengolah Limbah", category: "Lingkungan", team: "Tim BioMaterial" },
  { name: "SkyMap — Drone Pemetaan", category: "Teknologi", team: "Tim Smart Farming" },
  { name: "OpenData — Portal Riset", category: "Pendidikan", team: "Tim Sains Digital" },
  { name: "SoilSense — Sensor Tanah", category: "Pertanian", team: "Tim AgroTech" },
  { name: "PhysSim — Simulator Fisika", category: "Pendidikan", team: "Tim Sains Digital" },
  { name: "HydroPower — Mikrohidro Desa", category: "Teknologi", team: "Tim Mitigasi Bencana" },
  { name: "EcoPack — Kemasan Alami", category: "Lingkungan", team: "Tim BioMaterial" },
];

const inventors = [
  "Rina Maharani", "Eko Prasetyo", "Laila Nurhaliza", "Fajar Nugroho",
  "Maya Anggraini", "Yoga Permana", "Intan Sari", "Hendra Wijaya",
];

const GENERATED = 26;

/* Tanpa Math.random, supaya server dan browser menampilkan data yang sama.
   7 dan 26 tidak punya faktor persekutuan, jadi (i * 7) % 26 memuat tiap
   angka 0-25 tepat satu kali. Hasil pasti: 15 Dipublikasikan, 8 Pengembangan,
   3 Verifikasi. Ditambah 3 + 2 + 1 dari 6 produk pertama = 18, 10, 4. */
function statusFor(index: number): ProductStatus {
  const rank = (index * 7) % GENERATED;
  if (rank < 15) return "Dipublikasikan";
  if (rank < 23) return "Pengembangan";
  return "Verifikasi";
}

// TKT disesuaikan dengan status, supaya masuk akal
function tktFor(status: ProductStatus, index: number) {
  const base: Record<ProductStatus, number> = {
    Dipublikasikan: 7,
    Pengembangan: 4,
    Verifikasi: 6,
  };
  return base[status] + (index % 3);
}

const generated: ProductRecord[] = Array.from({ length: GENERATED }, (_, i) => {
  const code = `INV-2026-${String(GENERATED - i).padStart(4, "0")}`; // 0026 turun sampai 0001
  const status = statusFor(i);
  return {
    id: code,
    code,
    ...templates[i % templates.length],
    inventor: inventors[(i * 3) % inventors.length],
    tkt: tktFor(status, i),
    status,
  };
});

export const products: ProductRecord[] = [...featured, ...generated];

/* Dipakai oleh kartu ringkasan dan label tab, jadi angkanya tidak ditulis manual */
export const productCounts: Record<"total" | ProductStatus, number> = {
  total: products.length,
  Dipublikasikan: products.filter((item) => item.status === "Dipublikasikan").length,
  Pengembangan: products.filter((item) => item.status === "Pengembangan").length,
  Verifikasi: products.filter((item) => item.status === "Verifikasi").length,
};