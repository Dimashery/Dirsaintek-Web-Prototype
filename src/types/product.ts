export type ProductStatus = "Dipublikasikan" | "Pengembangan" | "Verifikasi";

export type ProductCategory = "Teknologi" | "Pertanian" | "Pendidikan" | "Lingkungan";

export type ProductRecord = {
  id: string;
  code: string; // contoh: INV-2026-0032
  name: string;
  inventor: string;
  team: string;
  category: ProductCategory;
  tkt: number; // Tingkat Kesiapan Teknologi, 1 sampai 9
  status: ProductStatus;
  image?: string; // tanda ? = boleh tidak ada, nanti tampil gradien
};